// Evaluated in the isolated player. Only the two drawing surfaces enter the film.
async ({id, index, frames, fps, theme, width, height, sampleRate}) => {
  const api = window.__plates;
  api.setTheme(theme);
  const state = api.selectPlate(index, true);
  if (state.id !== id || state.theme !== theme || state.playing || state.soundOn ||
      state.audioState !== 'none' || state.readingMode || document.hidden) {
    throw Error('Expected a visible, stopped, silent player for ' + id);
  }
  const silk = document.getElementById('gl'), ink = document.getElementById('cv');
  const gl = silk.getContext('webgl2');
  const canvas = new OffscreenCanvas(width, height);
  const ctx = canvas.getContext('2d', {alpha: false});
  const {plucks, chamber} = api.beginTake();
  const segment = {
    plateIdx: index, startFilmSec: 0, durSec: frames / fps,
    fadeIn: .008, fadeOut: .16, plucks
  };
  // Give the private scan the same recorded rule on screen and on the stereo bus.
  if (id === 'dynamic_dictionaries') segment.slopes = [8];
  const control = segment.slopes ?? null;

  // Constrained Baseline 5.1 keeps the UHD Annex B transport in display
  // order. Chromium builds without AVC use an equal-size VP8 intermediate.
  const config = {
    codec: 'avc1.42E033', avc: {format: 'annexb'}, width, height,
    framerate: fps, bitrate: 72000000, latencyMode: 'quality'
  };
  const avc = (await VideoEncoder.isConfigSupported(config)).supported;
  const parts = [];
  let buffered = 0;
  if (!avc) {
    delete config.avc;
    config.codec = 'vp8';
    const ivf = new DataView(new ArrayBuffer(32));
    ivf.setUint32(0, 0x444b4946); // DKIF
    ivf.setUint16(6, 32, true);
    ivf.setUint32(8, 0x56503830); // VP80
    ivf.setUint16(12, width, true);
    ivf.setUint16(14, height, true);
    ivf.setUint32(16, fps, true);
    ivf.setUint32(20, 1, true);
    ivf.setUint32(24, frames, true);
    parts.push(ivf);
    buffered = ivf.byteLength;
  }

  // Drain in order, awaiting the file writer before submitting more frames.
  // Only one bounded message crosses the browser bridge at a time.
  const batch = 2 << 20;
  async function drain() {
    const data = new Blob(parts);
    parts.length = 0;
    buffered = 0;
    for (let start = 0; start < data.size; start += batch) {
      const encoded = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.slice(reader.result.indexOf(',') + 1));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(data.slice(start, start + batch));
      });
      if (!await window.writeVideo(encoded)) return false;
    }
    return true;
  }

  const top = chamber ? 384 : 0;
  const backingHeight = chamber ? 3168 : height;
  function checkSurfaces() {
    if (silk.width !== width || silk.height !== backingHeight ||
        ink.width !== width || ink.height !== backingHeight ||
        gl.drawingBufferWidth !== width || gl.drawingBufferHeight !== backingHeight ||
        gl.isContextLost() || ctx.isContextLost()) {
      throw Error(`Expected native ${width}x${backingHeight} for ${id}; ` +
                  `GL ${gl.drawingBufferWidth}x${gl.drawingBufferHeight}, ` +
                  `silk ${silk.width}x${silk.height}, ink ${ink.width}x${ink.height}`);
    }
  }

  let written = 0, failure, wake;
  const timestamp = i => Math.round(i * 1e6 / fps);
  const encoder = new VideoEncoder({
    error(e) { failure = e; wake?.(); },
    output(chunk) {
      if (chunk.timestamp !== timestamp(written)) {
        failure = Error('Missing or reordered frame at ' + written);
        return;
      }
      const offset = avc ? 0 : 12;
      const bytes = new Uint8Array(offset + chunk.byteLength);
      if (!avc) {
        const header = new DataView(bytes.buffer);
        header.setUint32(0, chunk.byteLength, true);
        header.setUint32(4, written, true);
      }
      chunk.copyTo(bytes.subarray(offset));
      parts.push(bytes);
      buffered += bytes.byteLength;
      written++;
    }
  });
  encoder.ondequeue = () => wake?.();
  try {
    encoder.configure(config);
    // Populate strike candidates before the downbeat, with no trail deposit.
    api.captureStep(0, 0, 1, true, false, control);
    checkSurfaces();
    for (let i = 0; i < frames; i++) {
      while (!failure && encoder.encodeQueueSize >= 3) {
        await new Promise(resolve => { wake = resolve; });
        wake = null;
      }
      if (failure) throw failure;
      if ((buffered >= batch || (i && i % fps === 0)) && !await drain()) return null;
      api.captureStep(i / fps, 1 / fps, 1, false, true, control);
      checkSurfaces();
      // A translation only: never resample the two drawing surfaces.
      ctx.drawImage(silk, 0, -top);
      ctx.drawImage(ink, 0, -top);
      const frame = new VideoFrame(canvas, {
        timestamp: timestamp(i), duration: timestamp(i + 1) - timestamp(i)
      });
      try {
        encoder.encode(frame, {keyFrame: i % (2 * fps) === 0});
      } finally {
        frame.close();
      }
    }
    await encoder.flush();
    if (failure) throw failure;
    checkSurfaces();
    if (written !== frames) {
      throw Error('Incomplete film for ' + id + ': ' + written + '/' + frames);
    }
    if (!await drain()) return null;
  } finally {
    if (encoder.state !== 'closed') encoder.close();
  }

  // Render after the picture: the offline bank seeks through the whole study.
  const score = await api.renderLiveSuiteOffline([segment], {sr: sampleRate, wantWavB64: true});
  if (!score.ok || !(score.peak > 0) || score.sr !== sampleRate ||
      score.samples < frames * sampleRate / fps) {
    throw Error(score.error || 'Missing or incomplete score for ' + id);
  }
  return {format: avc ? 'h264' : 'ivf', wav: score.wavB64, rms: score.rmsDb, peak: score.peakDb};
}
