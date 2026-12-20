#!/usr/bin/env python3
"""After building dist, run python3 tools/check_motion.py (Playwright + Chromium).

Check the four-bar, 80 BPM studies for visible history, not just a nonzero
trail time. No server, reference images, or changes to the player are needed.
"""
from contextlib import closing
from pathlib import Path

from playwright.sync_api import sync_playwright


INDEX = Path(__file__).resolve().parents[1] / 'dist' / 'index.html'
ORIGIN = 'https://motion.invalid/'

# Compare three paths to the same pose. The still exposure excludes diffusion
# around stationary lines; the cleared exposure excludes drawn-in "trails".
MEASURE = """async ([id, theme, end, reduced]) => {
  const api = window.__plates, gl = document.querySelector('#gl').getContext('webgl2');
  if (api.getState().id !== id) api.selectPlate(id, true);
  if (api.getTheme() !== theme) api.setTheme(theme);
  await new Promise(resolve => requestAnimationFrame(resolve));
  if (api.getState().id !== id || api.getTheme() !== theme ||
      matchMedia('(prefers-reduced-motion: reduce)').matches !== reduced)
    throw Error('Wrong study or display mode: ' + id + ' ' + theme);
  const w = 1280, h = 720, dt = 1/30;
  function exposure(moving, frames) {
    for (let i = frames-1; i >= 0; --i)
      api.captureStep(end - (moving ? i*dt : 0), dt, 1, i === frames-1);
    if (api.getAudioState()[id]?.time !== end || gl.drawingBufferWidth !== w ||
        gl.drawingBufferHeight !== 1056) throw Error('Wrong pose or native field size: ' + id);
    // CSS y=64..424 maps to native y=128..848. WebGL reads bottom up.
    const pixels = new Uint8Array(w*h*4);
    gl.readPixels(0, 1056-848, w, h, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
    if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) throw Error('GL read failed');
    return pixels;
  }
  const warm = exposure(true, 7), clear = exposure(false, 1);
  const still = reduced ? null : exposure(false, 7);
  function distance(a, i, b, j) {
    return Math.max(Math.abs(a[i]-b[j]), Math.abs(a[i+1]-b[j+1]), Math.abs(a[i+2]-b[j+2]));
  }
  // The empty corner measures this theme's actual ground. Weight line
  // contrast by ink mass, so neither blank margins nor single hot pins set it.
  let ink = 0, squared = 0, delta = 0, wake = 0, count = 0;
  for (let i = 0; i < clear.length; i += 4) {
    const c = distance(clear, i, clear, 0);
    ink += c;
    squared += c*c;
    delta += distance(warm, i, clear, i);
  }
  if (!ink) throw Error('Empty field: ' + id);
  const scale = squared/ink, floor = Math.max(2, scale*(theme === 'dark' ? .05 : .03));
  if (!reduced) for (let i = 0; i < clear.length; i += 4) {
    const c = distance(clear, i, clear, 0);
    if (c >= .1*scale) continue;
    const gain = distance(warm, i, clear, 0) - Math.max(c, distance(still, i, clear, 0));
    if (gain > floor) { wake += gain; ++count; }
  }
  const state = api.getState();
  if (state.soundOn || state.playing || state.audioState !== 'none') throw Error('Player not isolated');
  return {wake: wake/ink, area: count/(w*h), delta: delta/ink, tau: api.getDebugMetrics().trailTau};
}"""


def check(page):
    page.goto(ORIGIN + '#untwist')
    page.wait_for_function('() => !!window.__plates?.getManifest')
    ids = page.evaluate('''() => __plates.getManifest()
        .filter(p => p.synth === p.id && p.barSec === 3 && p.duration === 4*p.barSec)
        .map(p => p.id)''')
    if not ids:
        raise SystemExit('No four-bar, 80 BPM studies in the build')
    page.locator('#fsBtn').click()
    page.wait_for_function("() => document.fullscreenElement === document.querySelector('#stage')")
    page.evaluate('() => document.fonts.ready.then(() => true)')
    print('640x528 CSS; measuring the native 1280x720 silk crop of 1280x1056')
    failures = []
    for reduced in (False, True):
        if reduced:
            page.emulate_media(reduced_motion='reduce')
            page.wait_for_function("() => matchMedia('(prefers-reduced-motion: reduce)').matches")
            page.evaluate('() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))')
        for slug in ids:
            # A faint halo can cover many pixels; a lone hot streak can have
            # high contrast. Require both distributed coverage and enough ink.
            for theme, min_wake, min_area in [('dark', .07, .015), ('light', .016, .01)]:
                # Try both a first-bar sweep and a third-bar handoff. A rest
                # at one pose is fine; reduced motion must be clean at both.
                label = f'{slug} {theme}' + (' reduced' if reduced else '')
                passed = reduced
                for t in (2.4, 238/30):
                    m = page.evaluate(MEASURE, [slug, theme, t, reduced])
                    print(f'{label} {t:.2f}s tau={m["tau"]} wake={m["wake"]:.2%} '
                          f'area={m["area"]:.3%} delta={m["delta"]:.3%}')
                    if reduced:
                        passed = passed and m['delta'] <= .002
                    elif m['wake'] >= min_wake and m['area'] >= min_area:
                        passed = True
                        break
                if not passed:
                    failures.append(label + (': lingering history' if reduced else ': no visible wake'))
    if failures:
        raise SystemExit('\n'.join(failures))


def main():
    html = INDEX.read_bytes()

    def local(route):
        if route.request.is_navigation_request() and route.request.url == ORIGIN:
            route.fulfill(body=html, content_type='text/html; charset=utf-8')
        else:
            route.abort()

    with sync_playwright() as pw, closing(pw.chromium.launch(headless=True, args=[
        '--mute-audio', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
        '--disable-sync', '--disable-background-networking', '--disable-component-update',
        '--host-resolver-rules=MAP * ~NOTFOUND',
    ])) as browser, closing(browser.new_context(
        offline=True, service_workers='block', accept_downloads=False, reduced_motion='no-preference',
        viewport={'width': 640, 'height': 528}, device_scale_factor=1,
    )) as context:
        context.route('**/*', local)
        check(context.new_page())


if __name__ == '__main__':
    main()
