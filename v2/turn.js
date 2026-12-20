function createUniverseTurn(button, frame, g, centers, strike, openPlate) {
  // Manual rotation for the three spheres. Pointer drags and key nudges turn the pose;
  // a fast release keeps spinning like a flywheel and the final pose is kept as the new
  // resting offset. frame.rotation is owned by this module: null until the first real
  // rotation, then 3 row-major 3x3 matrices acting on [X right, Y up, Z toward viewer].

  const DEG = Math.PI / 180;
  const TURN_PER_R = 55 * DEG;      // one radius of travel
  const TAP_SLOP = 4;               // px before a press counts as a drag
  const STRIKE_TRAVEL = 0.45;       // radii between drag plucks
  const STRIKE_GAP = 375;           // ms between drag plucks
  const KEY_STEP = 22 * DEG;
  const RANK_WEIGHT = [1, 0.8, 0.6];

  const WINDOW = 80;                // ms of recent motion that sets the release velocity
  const STILL = 90;                 // ms held still before release means no carry
  const SPIN_MIN = 5 * DEG;         // rad/s below which a release just stops
  const SPIN_MAX = 600 * DEG;       // rad/s cap
  const SPIN_SLOW = 30 * DEG, SPIN_FAST = 360 * DEG;
  const SPIN_T0 = 0.35, SPIN_T1 = 4; // s of coast at SPIN_SLOW / SPIN_FAST

  const SAMPLES = 16;

  const mats = new Float64Array(27);
  const q = new Float64Array(12);    // pose, one quaternion (w,x,y,z) per sphere
  const w = new Float64Array(3);     // follow weight per sphere
  const ring = new Float64Array(SAMPLES * 3); // recent pointer samples: time ms, x px, y px
  let count = 0, head = 0;

  // phase: 0 idle, 1 held (pointer down), 2 spinning
  let phase = 0, t = 0;
  let id = null, dragging = false, opening = false;
  let cx = 0, cy = 0;                // button center in CSS px, cached at pointerdown
  let downX = 0, downY = 0, lastX = 0, lastY = 0, lastStrike = 0, travel = 0;
  let spinX = 0, spinY = 0, spinRate = 0, spinT = 1; // unit direction, radii/s, duration s

  function writeMats() {
    for (let i = 0; i < 3; i++) {
      const o = i * 4, m = i * 9;
      const a = q[o], b = q[o + 1], c = q[o + 2], d = q[o + 3];
      mats[m] = 1 - 2 * (c * c + d * d);
      mats[m + 1] = 2 * (b * c - a * d);
      mats[m + 2] = 2 * (b * d + a * c);
      mats[m + 3] = 2 * (b * c + a * d);
      mats[m + 4] = 1 - 2 * (b * b + d * d);
      mats[m + 5] = 2 * (c * d - a * b);
      mats[m + 6] = 2 * (b * d - a * c);
      mats[m + 7] = 2 * (c * d + a * b);
      mats[m + 8] = 1 - 2 * (b * b + c * c);
    }
  }

  function ensure() {
    if (frame.rotation !== null) return;
    for (let i = 0; i < 3; i++) {
      q[i * 4] = 1; q[i * 4 + 1] = q[i * 4 + 2] = q[i * 4 + 3] = 0;
    }
    frame.rotation = mats;
  }

  // Closest sphere to (x, y) in radii follows fully, then 80%, then 60%.
  function weigh(x, y) {
    for (let i = 0; i < 3; i++) {
      const di = Math.hypot(x - centers[i * 2], y - centers[i * 2 + 1]);
      let rank = 0;
      for (let j = 0; j < 3; j++) {
        if (j === i) continue;
        const dj = Math.hypot(x - centers[j * 2], y - centers[j * 2 + 1]);
        if (dj < di || (dj === di && j < i)) rank++;
      }
      w[i] = RANK_WEIGHT[rank];
    }
  }

  // Compound a screen-space turn (dx right, dy down, in radii) onto every sphere.
  function turn(dx, dy) {
    const len = Math.hypot(dx, dy);
    if (len === 0) return;
    const ax = dy / len, ay = dx / len;       // right -> about +Y, down -> about +X
    for (let i = 0; i < 3; i++) {
      const o = i * 4, h = len * TURN_PER_R * w[i] / 2, s = Math.sin(h);
      const a = Math.cos(h), b = ax * s, c = ay * s;
      const qw = q[o], qx = q[o + 1], qy = q[o + 2], qz = q[o + 3];
      const nw = a * qw - b * qx - c * qy;
      const nx = a * qx + b * qw + c * qz;
      const ny = a * qy - b * qz + c * qw;
      const nz = a * qz + b * qy - c * qx;
      const n = 1 / Math.hypot(nw, nx, ny, nz);
      q[o] = nw * n; q[o + 1] = nx * n; q[o + 2] = ny * n; q[o + 3] = nz * n;
    }
    writeMats();
  }

  function sample(time, x, y) {
    ring[head * 3] = time; ring[head * 3 + 1] = x; ring[head * 3 + 2] = y;
    head = (head + 1) % SAMPLES;
    if (count < SAMPLES) count++;
  }

  // Release velocity: displacement over elapsed time of the segments in the last WINDOW ms
  // before the newest real move, each weighted toward the newest. Pauses of under STILL ms
  // fade the result out smoothly instead of cutting it.
  function startSpin(releaseTime) {
    if (!frame.motion || frame.rotation === null || count < 2) return;
    const newest = (head + SAMPLES - 1) % SAMPLES;
    const newestT = ring[newest * 3];
    const hold = releaseTime - newestT;
    if (hold >= STILL) return;
    let sx = 0, sy = 0, st = 0, k = newest;
    for (let n = 1; n < count; n++) {
      const p = (k + SAMPLES - 1) % SAMPLES;
      const age = newestT - ring[k * 3];
      if (age > WINDOW) break;
      const wt = 0.25 + 0.75 * (1 - age / WINDOW);
      sx += wt * (ring[k * 3 + 1] - ring[p * 3 + 1]);
      sy += wt * (ring[k * 3 + 2] - ring[p * 3 + 2]);
      st += wt * Math.max(ring[k * 3] - ring[p * 3], 1) / 1000;
      k = p;
    }
    const fade = 1 - (hold / STILL) ** 2;
    const speed = Math.hypot(sx, sy) / st / g.r;            // radii/s
    const omega = Math.min(speed * TURN_PER_R * fade, SPIN_MAX);
    if (omega < SPIN_MIN) return;
    const x = Math.min(Math.max((omega - SPIN_SLOW) / (SPIN_FAST - SPIN_SLOW), 0), 1);
    spinT = SPIN_T0 + (SPIN_T1 - SPIN_T0) * x * x * (3 - 2 * x);
    spinRate = omega / TURN_PER_R;
    spinX = sx / (speed * g.r * st); spinY = sy / (speed * g.r * st);
    phase = 2; t = 0;
  }

  // Stop following the pointer. A flick only carries on a normal release.
  function end(flick, releaseTime) {
    if (id === null) return;
    const pid = id;
    id = null;
    if (button.hasPointerCapture(pid)) button.releasePointerCapture(pid);
    phase = 0;
    if (flick && dragging) startSpin(releaseTime);
    dragging = false;
  }

  function lose(e) {
    if (e.pointerId === id) end(false, 0);
  }

  let openOnClick = false;
  button.addEventListener("pointerdown", (e) => {
    openOnClick = false;
    if (id !== null || !e.isPrimary || e.button !== 0) return;
    try {
      button.setPointerCapture(e.pointerId);
    } catch (err) {
      if (err.name !== "NotFoundError") throw err;
      return;                                  // pointer vanished before capture: no press
    }
    const r = button.getBoundingClientRect();
    cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    const x = (e.clientX - cx) / g.r, y = (e.clientY - cy) / g.r;
    id = e.pointerId;
    dragging = false;
    downX = lastX = e.clientX; downY = lastY = e.clientY;
    lastStrike = e.timeStamp;
    travel = 0;
    count = head = 0;
    sample(e.timeStamp, e.clientX, e.clientY);
    phase = 1;                                  // catches any spin at the current pose
    weigh(x, y);
    opening = frame.spotlight >= 0;
    if (!opening) strike(x, y);
  });

  button.addEventListener("pointermove", (e) => {
    if (e.pointerId !== id) return;
    if (!dragging) {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < TAP_SLOP) return;
      dragging = true;
      if (opening) strike((downX - cx) / g.r, (downY - cy) / g.r);
    }
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    if (dx === 0 && dy === 0) return;           // stationary: not fresh motion
    lastX = e.clientX; lastY = e.clientY;
    sample(e.timeStamp, e.clientX, e.clientY);
    if (frame.motion) {
      ensure();
      turn(dx / g.r, dy / g.r);
    }
    travel += Math.hypot(dx, dy) / g.r;
    if (travel >= STRIKE_TRAVEL && e.timeStamp - lastStrike >= STRIKE_GAP) {
      travel = 0;
      lastStrike = e.timeStamp;
      strike((e.clientX - cx) / g.r, (e.clientY - cy) / g.r);
    }
  });

  button.addEventListener("pointerup", (e) => {
    if (e.pointerId !== id) return;
    openOnClick = opening && !dragging;
    end(true, e.timeStamp);
  });
  button.addEventListener("pointercancel", lose);
  button.addEventListener("lostpointercapture", lose);
  button.addEventListener("pointerleave", (e) => { if (!button.hasPointerCapture(e.pointerId)) lose(e); });
  button.addEventListener("contextmenu", (e) => e.preventDefault());

  // A press already plucked; only keyboard and assistive clicks (no pointer) pluck here.
  button.addEventListener("click", (e) => {
    if (e.detail || e.pointerType) {
      if (openOnClick) openPlate();
      openOnClick = false;
      return;
    }
    if (frame.spotlight >= 0) openPlate();
    else strike(0, 0);
  });

  button.addEventListener("keydown", (e) => {
    if (phase === 2) phase = 0;                 // any key stops the coast
    const dir = e.key === "ArrowRight" ? [1, 0] : e.key === "ArrowLeft" ? [-1, 0]
      : e.key === "ArrowDown" ? [0, 1] : e.key === "ArrowUp" ? [0, -1] : null;
    if (!dir || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    if (e.repeat || id !== null) return;
    if (frame.motion) {
      ensure();
      weigh(0, 0);
      turn(dir[0] * KEY_STEP / TURN_PER_R, dir[1] * KEY_STEP / TURN_PER_R);
    }
    strike(0, 0);
  });

  // Integrates the cubic fall-off w(t) = w0 (1 - t/T)^3 exactly over the elapsed dt.
  function advance(dt) {
    if (phase !== 2 || !frame.motion) return;
    const t2 = Math.min(t + dt, spinT);
    const dist = spinRate * spinT / 4 * ((1 - t / spinT) ** 4 - (1 - t2 / spinT) ** 4);
    turn(spinX * dist, spinY * dist);
    t = t2;
    if (t >= spinT) phase = 0;
  }

  // Stops all interaction but keeps the current pose.
  function clear() {
    if (id !== null && button.hasPointerCapture(id)) button.releasePointerCapture(id);
    id = null; dragging = false; phase = 0;
  }

  return {
    advance,
    clear,
    get active() { return frame.motion && (phase === 2 || (phase === 1 && dragging)); },
  };
}
