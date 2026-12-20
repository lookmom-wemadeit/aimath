#!/usr/bin/env python3
"""Render UHD and 1080p films from one silent, native UHD performance.

python3 tools/render_clips.py --site dist --out clips [--theme dark] [--ids untwist]
Requires Playwright Chromium and FFmpeg. Valid finished films are never replaced.
"""

import argparse
import base64
from contextlib import closing, contextmanager
import hashlib
import json
import os
from pathlib import Path
import re
import struct
import subprocess
import sys
from tempfile import TemporaryDirectory
import time
import wave

from playwright.sync_api import sync_playwright

from clip_format import HD, UHD, validate_clip


ORIGIN = 'http://127.0.0.1/'
FPS = 30
RATE = 48000
AAC_KBPS = 192
MAX_BYTES = 24 << 20


def film_player(site):
    """Fit the player's own cameras to the gate, not a crop of the page.

    The built page is self-contained. Adapt only its in-memory copy and fail
    on shell drift rather than silently filming the scope or a second clock.
    """
    html = (site / 'index.html').read_bytes()

    def replace(marker, replacement):
        nonlocal html
        if html.count(marker) != 1:
            raise SystemExit(f'Incompatible player at {marker!r}')
        html = html.replace(marker, replacement, 1)

    # Keep the page at normal density. The largest multisampled HDR stage
    # needs 3840 * 3168 * 84.5 bytes under the player's allocation model.
    replace(b'const VRAM_BUDGET = 5.2e8;', b'const VRAM_BUDGET = 2 ** 30;')
    replace(b'dpr < 2 ? 2 : Math.min(dpr, 3)', b'G.captureScale ?? 2')
    replace(b'    return { tex, fbo, w, h };', b'''
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
      throw Error(`Incomplete ${w}x${h} render target`);
    return { tex, fbo, w, h };''')
    # The scanner has a separate WebGL surface underneath its 2D layer.
    scanner = b'  function draw(state, width, height, scale, light, still) {'
    replace(scanner + b'\n    if (gl.isContextLost()) return;', scanner + b'''
    if (gl.isContextLost()) throw Error('Scanner lost its drawing surface');''')
    replace(b'      canvas.height = height;\n    }\n    lastTime = time;', b'''
      canvas.height = height;
      if (gl.drawingBufferWidth !== width || gl.drawingBufferHeight !== height)
        throw Error('Scanner cannot render at native resolution');
    }
    lastTime = time;''')

    # Four-bar instruments have a native 640x360 CSS aperture in fullscreen
    # (check_motion.py). The other cameras fit their own drawing and leaders
    # to a wide stage; don't crop the 2D scanner or the legacy diagrams.
    replace(b'  P.boot();', b'''
  const floorY = P.WALL_Y;
  const filmPlucks = [];
  window.__plates.beginTake = () => {
    const chamber = !!plate().instrument?.part;
    P.WALL_Y = chamber ? floorY : 1;
    P.WALL_Y_NDC = 1 - 2 * P.WALL_Y;
    stageEl.style.width = chamber ? '640px' : '768px';
    stageEl.style.height = chamber ? '528px' : '432px';
    G.captureScale = chamber ? 6 : 5;
    G.resize();
    arpPlucks = arpSlot = arpClock = 0;
    filmPlucks.length = 0;
    return {plucks: filmPlucks, chamber};
  };
  P.boot();''')
    replace(b'  function isFullscreen() {', b'''  function isFullscreen() {
    if (ui.captureMode && plate().instrument?.part) return true;''')
    replace(b'themeLive = true;\n    requestAnimationFrame(frame);', b'themeLive = true;')
    # The offline bank accepts the actual particle attacks including their
    # projected pan, instead of reconstructing them from the motif alone.
    replace(b'arpPlucks++;', b'''
        if (ui.captureMode) filmPlucks.push({t: scoreFt + lead, hz, pan, amp, seq});
        arpPlucks++;''')

    # Keep instrument.render, drawOverlayExtra, paper crosses and every
    # sketch's own geometry (including the numbered pegs in Colours).
    for signature in (b'G.drawTetherNDC = function (dstX, dstY, rgb, alpha) {',
                      b'label(str,x,y,color,alpha=1,end=false,width=Infinity) {'):
        replace(signature, signature + b'\n      if (ui.captureMode) return;')
    start = b'    ctx2d.save();\n    // Floor datum:'
    end = b'    if (ui.dissolve && pl.drawOverlayExtra) {'
    seed = b'    if (light) { drawLightSeedMark(ctx2d, cx, ySeed, dpr); return; }'
    replace(start, b'    if (!ui.captureMode) {\n' + start)
    replace(end, b'    }\n' + end)
    replace(seed, b'    if (ui.captureMode) return;\n' + seed)
    return html


def power_guard(verify_only):
    last = None

    def check():
        nonlocal last
        now = time.monotonic()
        if sys.platform != 'darwin' or (last is not None and now - last < 5):
            return
        last = now
        status = subprocess.check_output(['pmset', '-g', 'batt'], text=True)
        if 'AC Power' in status:
            return
        if verify_only and 'Battery Power' in status:
            if min(map(int, re.findall(r'(\d+)%', status)), default=0) > 20:
                return
        raise InterruptedError('Connect power and rerun to resume. Completed films are preserved.')

    return check


def remove_user_data(path):
    """Some muxers emit an empty udta/meta even with bitexact enabled.

    Keep the fast-start chunk offsets intact by padding its box in place.
    These small, non-fragmented films use 32-bit box lengths.
    """
    with path.open('r+b') as f:
        def boxes(start, end):
            pos = start
            while pos < end:
                f.seek(pos)
                size, kind = struct.unpack('>I4s', f.read(8))
                if size < 8 or pos + size > end:
                    raise ValueError('Invalid MP4 box')
                if kind in (b'moov', b'trak'):
                    boxes(pos + 8, pos + size)
                elif kind in (b'udta', b'meta'):
                    f.seek(pos + 4)
                    f.write(b'free' + bytes(size - 8))
                pos += size

        boxes(0, path.stat().st_size)


def master(args, work, source, take, outputs, check_power):
    wav = work / 'score.wav'
    wav.write_bytes(base64.b64decode(take['wav'], validate=True))
    # The offline score spans exactly the recorded frame count (rounded up
    # to a whole sample). This also recovers timing for existing cached takes.
    with wave.open(str(wav), 'rb') as score:
        frames = round(score.getnframes() * FPS / RATE)
    samples = frames * RATE // FPS
    # Web Audio's DynamicsCompressor delays the bus 6 ms. Compensate in
    # samples, independently of the MP4 edit list for AAC encoder priming.
    ceiling_db = -1.8
    gain = min(-17 - take['rms'], ceiling_db - take['peak'])
    delay = RATE * 6 // 1000
    release = RATE // 100
    # A biased wavefolder can shift the mean even when silence maps to zero.
    # Block DC below the 45 Hz sub voice in floating point. The WAV peak
    # precedes the filter, so guard any new peaks without makeup gain or lag.
    audio = (f'atrim=start_sample={delay}:end_sample={samples},'
             'asetpts=PTS-STARTPTS,highpass=f=16:p=2:t=q:w=0.70710678:r=f64,'
             f'volume={gain:.2f}dB:precision=double,'
             f'alimiter=limit={10 ** (ceiling_db / 20):.8f}:level=0:latency=1,'
             f'afade=t=out:ss={samples - delay - release}:ns={release},'
             f'apad=whole_len={samples},atrim=end_sample={samples}')
    # Reserve space for AAC, the mux and one full second of VBV excursion.
    # CRF still lets the encoder spend less on quiet holds.
    seconds = frames / FPS
    budget = int(((MAX_BYTES - 256 * 1024) * 8 / 1000 - AAC_KBPS * seconds) / (seconds + 1))
    audio_pads = ''.join(f'[a{i}]' for i in range(len(outputs)))
    command = [
        args.ffmpeg, '-nostdin', '-hide_banner', '-loglevel', 'error', '-n',
        '-f', take['format'], '-r', str(FPS), '-i', source, '-i', wav,
        '-filter_complex', f'[1:a:0]{audio},asplit={len(outputs)}{audio_pads}',
    ]
    for i, (dest, size) in enumerate(outputs.items()):
        command.extend(['-map', '0:v:0', '-map', f'[a{i}]'])
        if size == HD:
            command.extend(['-vf', f'scale={HD[0]}:{HD[1]}:flags=lanczos'])
        cap = f'{min(budget, 10000) if size == HD else budget}k'
        command.extend([
            '-c:v', 'libx264', '-preset', args.preset, '-profile:v', 'high',
            '-level:v', '4.1' if size == HD else '5.1', '-refs', '4',
            '-pix_fmt', 'yuv420p', '-crf', '15', '-maxrate', cap, '-bufsize', cap,
            '-g', str(2 * FPS), '-flags:v', '+bitexact', '-bsf:v', 'filter_units=remove_types=6',
            '-video_track_timescale', str(RATE),
            '-ac', '2', '-ar', str(RATE),
            '-c:a', 'aac', '-profile:a', 'aac_low', '-b:a', f'{AAC_KBPS}k',
            '-flags:a', '+bitexact', '-fflags', '+bitexact',
            '-map_metadata', '-1', '-map_metadata:s', '-1', '-map_chapters', '-1',
            '-metadata:s:v:0', 'encoder=', '-metadata:s:a:0', 'encoder=',
            '-empty_hdlr_name', '1', '-use_editlist', '1', '-movflags', '+faststart',
            work / dest.name,
        ])
    with subprocess.Popen(command) as proc:
        while True:
            try:
                result = proc.wait(timeout=5)
                break
            except subprocess.TimeoutExpired:
                try:
                    check_power()
                except InterruptedError:
                    proc.terminate()
                    raise
        if result:
            raise subprocess.CalledProcessError(result, command)

    for dest, size in outputs.items():
        movie = work / dest.name
        if movie.stat().st_size > MAX_BYTES:
            raise ValueError(f'{dest.name} exceeds 24 MiB')
        remove_user_data(movie)
        validate_clip(movie, size)
    for dest in outputs:
        # Same filesystem, atomic and no clobber even across concurrent runs.
        movie = work / dest.name
        os.link(movie, dest)
        print(f'{dest.name}: {movie.stat().st_size / 1e6:.2f} MB', flush=True)


@contextmanager
def player(html):
    def local(route):
        if route.request.is_navigation_request() and route.request.url == ORIGIN:
            route.fulfill(body=html, content_type='text/html; charset=utf-8')
        else:
            route.abort()

    flags = ['--mute-audio', '--disable-background-networking', '--disable-component-update',
             '--disable-sync', '--host-resolver-rules=MAP * ~NOTFOUND']
    if sys.platform == 'darwin':
        flags.extend(['--enable-gpu', '--use-angle=metal'])
    with sync_playwright() as pw, closing(pw.chromium.launch(
        channel='chromium', headless=True, args=flags,
        executable_path=os.environ.get('CHROMIUM_EXECUTABLE_PATH'),
    )) as browser, closing(browser.new_context(
        offline=True, service_workers='block', accept_downloads=False,
        reduced_motion='no-preference', viewport={'width': 1280, 'height': 720},
        device_scale_factor=1,
    )) as context:
        context.route('**/*', local)
        yield context.new_page()


def record(page, capture, slug, missing, check_power):
    def write_video(chunk):
        try:
            check_power()
        except InterruptedError:
            return False
        video.write(base64.b64decode(chunk, validate=True))
        return True

    page.expose_function('writeVideo', write_video)
    page.goto(ORIGIN + '#' + slug)
    study = page.evaluate('''async id => {
        await document.fonts.ready;
        const api = window.__plates;
        if (!api?.getManifest) throw Error(api?.error || 'Player did not load');
        const {index, duration} = api.getManifest().find(p => p.id === id);
        return {index, duration};
    }''', slug)
    frames = round(study['duration'] * FPS)
    for theme, source in missing.items():
        check_power()
        print(f'{slug}-{theme}: {frames} UHD frames', flush=True)
        # Each complete take is resumable even if the next theme is interrupted.
        with TemporaryDirectory(dir=source.parent) as staging:
            temp = Path(staging)
            with (temp / 'capture.bin').open('wb') as video:
                take = page.evaluate(capture, {
                    'id': slug, 'index': study['index'], 'theme': theme,
                    'frames': frames, 'fps': FPS, 'width': UHD[0], 'height': UHD[1],
                    'sampleRate': RATE,
                })
            if take is None:
                raise InterruptedError('Capture stopped. Connect power and rerun to resume.')
            (temp / 'score.json').write_text(json.dumps(take), encoding='utf-8')
            temp.rename(source)


def render(args, check_power, html):
    capture = Path(__file__).with_suffix('.js').read_text(encoding='utf-8')
    if args.takes:
        # Presets and output paths can change without changing the performance.
        version = hashlib.sha256(html)
        version.update(capture.encode())
        version.update(f'{UHD}:{FPS}:{RATE}'.encode())
        takes = args.takes / version.hexdigest()
        takes.mkdir(parents=True, exist_ok=True)

    # The player builds its manifest in the order of this inline JSON array.
    # Plan from the same index.html even when no browser needs to start.
    catalog = re.search(rb'^  const V2 = (\[.*\]);$', html, re.MULTILINE)
    if not catalog:
        raise SystemExit('Missing player catalog')
    studies = [p['id'] for p in json.loads(catalog[1])]
    ids = dict.fromkeys(args.ids or studies)
    if unknown := ids.keys() - studies:
        raise SystemExit('Unknown studies: ' + ', '.join(sorted(unknown)))
    themes = [args.theme] if args.theme else ['dark', 'light']
    args.out.mkdir(parents=True, exist_ok=True)
    for slug in ids:
        if not re.fullmatch(r'[a-zA-Z0-9_-]+', slug):
            raise ValueError(f'Invalid study id: {slug!r}')
        pending = {}
        for theme in themes:
            stem = f'{slug}-{theme}'
            outputs = {}
            for suffix, size in (('', UHD), ('-1080p', HD)):
                dest = args.out / f'{stem}{suffix}.mp4'
                if dest.exists():
                    try:
                        if dest.stat().st_size > MAX_BYTES:
                            raise ValueError('exceeds 24 MiB')
                        validate_clip(dest, size)
                    except ValueError as error:
                        raise SystemExit(f'Cannot resume {dest.name}: {error}. Use a fresh --out.') from error
                else:
                    outputs[dest] = size
            if outputs:
                pending[theme] = outputs
        if not pending:
            continue

        with TemporaryDirectory(dir=args.out) as folder:
            work = Path(folder)
            root = takes if args.takes else work
            sources = {theme: root / f'{slug}-{theme}' for theme in pending}
            missing = {theme: src for theme, src in sources.items() if not src.exists()}
            if missing:
                check_power()
                with player(html) as page:
                    record(page, capture, slug, missing, check_power)

            # Chromium and its UHD surfaces must be gone before x264 starts.
            for theme, source in sources.items():
                check_power()
                take = json.loads((source / 'score.json').read_text(encoding='utf-8'))
                master(args, work, source / 'capture.bin', take, pending[theme], check_power)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--site', type=Path, required=True)
    parser.add_argument('--out', type=Path, required=True)
    parser.add_argument('--theme', choices=('dark', 'light'), help='default: both')
    parser.add_argument('--ids', nargs='+', help='default: all studies in player order')
    parser.add_argument('--ffmpeg', default=os.environ.get('FFMPEG', 'ffmpeg'))
    parser.add_argument('--preset', choices=('fast', 'medium', 'slow', 'slower'), default='fast',
                        help='libx264 compression preset (default: fast)')
    parser.add_argument('--verify-only', action='store_true',
                        help='allow a named --ids selection on battery above 20%%')
    parser.add_argument('--takes', type=Path, metavar='DIR',
                        help='save and reuse native video and score for named --ids outside --out')
    args = parser.parse_args()
    if (args.verify_only or args.takes) and not args.ids:
        parser.error('--verify-only and --takes require --ids')
    if args.takes and args.takes.resolve().is_relative_to(args.out.resolve()):
        parser.error('--takes must be outside --out')
    check_power = power_guard(args.verify_only)
    check_power()
    render(args, check_power, film_player(args.site))


if __name__ == '__main__':
    try:
        main()
    except InterruptedError as error:
        raise SystemExit(str(error)) from error
