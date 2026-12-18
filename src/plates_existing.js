{
// Roll the edge of a silk grid in its own tangent frame. The source row is
// the measured curve, not a second approximation of the underlying path.
const facets = 12;
const rimCos = Float64Array.from({length:facets+1}, (_,i)=>Math.cos(TAU*i/facets));
const rimSin = Float64Array.from({length:facets+1}, (_,i)=>Math.sin(TAU*i/facets));
function rolledEdge(n, idx) {
  const verts = new Float32Array((n+1)*(facets+1)*13);
  let source, start, stride, width, row, x, y, z, nx, ny, nz, bx, by, bz;
  function edge(u,v,o) {
    const j = Math.round(v*facets);
    if (!j) {
      row = 13*(start+Math.round(u*n)*stride);
      x=source[row]; y=source[row+1]; z=source[row+2];
      const a=row+(stride===1 ? 6 : 3), b=row+(stride===1 ? 3 : 6);
      const tx=source[a], ty=source[a+1], tz=source[a+2];
      nx=ty*source[b+2]-tz*source[b+1];
      ny=tz*source[b]-tx*source[b+2];
      nz=tx*source[b+1]-ty*source[b];
      const w=typeof width==='number' ? width : width(source,row,u);
      const r=w/Math.sqrt(Math.max(1e-12,nx*nx+ny*ny+nz*nz));
      nx*=r; ny*=r; nz*=r;
      const f=1/Math.sqrt(Math.max(1e-12,tx*tx+ty*ty+tz*tz));
      bx=(ty*nz-tz*ny)*f; by=(tz*nx-tx*nz)*f; bz=(tx*ny-ty*nx)*f;
    }
    const c=rimCos[j], s=rimSin[j];
    o.x=x+c*nx+s*bx; o.y=y+c*ny+s*by; o.z=z+c*nz+s*bz;
    o.role=source[row+12]; o.alpha=source[row+11];
  }
  return {
    fill(grid,first,step,radius,loop=false) {
      source=grid; start=first; stride=step; width=radius;
      G.fillGridVerts(n,facets,edge,verts,loop,true);
    },
    draw(view) { G.drawSilkMesh(verts,idx,idx.length,view); }
  };
}
function hairline(L,grid,first,step,n,col,light) {
  const d=step*13;
  for(let i=0,a=first*13;i<n;i++,a+=d) {
    const b=a+d;
    L.seg(grid[a],grid[a+1],grid[a+2],grid[b],grid[b+1],grid[b+2],col,
          light*.5*(grid[a+11]+grid[b+11]));
  }
}
const fract = x=>x-Math.floor(x);
const jewelScale = ()=>Math.min(1,G.cssW/540);

/* ───────── Plate 01 · Two Kinds of Zero (Family 384) ───────── */
{
  const colors = [P.COLORS.ice,P.COLORS.sky,P.COLORS.pink];
  const ribs = new LineBuf(18000), sparks = new LineBuf(1400), dust = new PtBuf(3100);
  const cores = [], hems = [], cuffs=[];
  let cuffIdx;
  const bore = 32;
  let boreIdx;
  const hemWidth = (v,i)=>Math.min(.008,.095*Math.hypot(v[i],v[i+2]));
  const TWO_PI = 2 * Math.PI;
  const COEF = [1 / 12, -1 / 720, 1 / 30240, -1 / 1209600];
  const LN3 = Math.log(3);
  const T_MIN = 7, T_MAX = 22, T0 = 13.4;
  const NU = 224, NV = 64, NF = NU + 1;
  const heights = new Float64Array(NF);
  const sections = [new Float32Array((NV+1)*7), new Float32Array((NV+1)*7)];
  const widths = [.42, .28, .28];
  const HALF_D = 0.85 * Math.PI, HALF_ZL = 0.36 * Math.PI;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  /* ---- Hurwitz zeta, Euler–Maclaurin with N = 14 and four Bernoulli terms ---- */
  const LNC = new Map();
  function lnTab(a) {
    let r = LNC.get(a);
    if (!r) { r = new Float64Array(15); for (let n = 0; n <= 14; n++) r[n] = Math.log(n + a); LNC.set(a, r); }
    return r;
  }
  function hurwitzInto(sigma, t, a, out) {
    const tab = lnTab(a);
    let re = 0, im = 0;
    for (let n = 0; n < 14; n++) {
      const l = tab[n], m = Math.exp(-sigma * l), ph = t * l;
      re += m * Math.cos(ph); im -= m * Math.sin(ph);
    }
    const X = 14 + a, lX = tab[14], mX = Math.exp(-sigma * lX), pX = t * lX;
    const nr = mX * Math.cos(pX), ni = -mX * Math.sin(pX); // X^{-s}
    re += 0.5 * nr; im += 0.5 * ni;
    const dr = sigma - 1, di = t, dd = dr * dr + di * di;  // X^{1-s}/(s-1)
    const qr = X * nr, qi = X * ni;
    re += (qr * dr + qi * di) / dd;
    im += (qi * dr - qr * di) / dd;
    let pr = sigma, pi = t, pw = 1 / X;
    for (let k = 1; k <= 4; k++) {
      if (k > 1) {
        const a1 = sigma + 2 * k - 3, a2 = sigma + 2 * k - 2;
        const r1 = pr * a1 - pi * t, i1 = pr * t + pi * a1;
        pr = r1 * a2 - i1 * t; pi = r1 * t + i1 * a2;
        pw /= X * X;
      }
      const c = COEF[k - 1] * pw;
      re += c * (pr * nr - pi * ni);
      im += c * (pr * ni + pi * nr);
    }
    out.re = re; out.im = im;
    return out;
  }
  const hA = { re: 0, im: 0 }, hB = { re: 0, im: 0 };
  function zetaInto(sigma, t, out) { return hurwitzInto(sigma, t, 1, out); }
  function lInto(sigma, t, out) {
    hurwitzInto(sigma, t, 1 / 3, hA); hurwitzInto(sigma, t, 2 / 3, hB);
    const dr = hA.re - hB.re, di = hA.im - hB.im;
    const m = Math.exp(-sigma * LN3), c = m * Math.cos(t * LN3), s = -m * Math.sin(t * LN3);
    out.re = dr * c - di * s; out.im = dr * s + di * c;
    return out;
  }
  function evalZ(sigma, t) { return zetaInto(sigma, t, { re: 0, im: 0 }); }
  function evalL(sigma, t) { return lInto(sigma, t, { re: 0, im: 0 }); }
  function evalD(sigma, t) {
    const z = evalZ(sigma, t), l = evalL(sigma, t);
    return { re: z.re * l.re - z.im * l.im, im: z.re * l.im + z.im * l.re };
  }
  const mag2 = (F) => F.re * F.re + F.im * F.im;

  /* ---- zero refinement: golden-section on |F(1/2+it)|^2 ---- */
  function refine(evalF, t0) {
    const g = (Math.sqrt(5) - 1) / 2;
    let a = t0 - 0.05, b = t0 + 0.05;
    let c = b - g * (b - a), d = a + g * (b - a);
    let fc = mag2(evalF(0.5, c)), fd = mag2(evalF(0.5, d));
    for (let i = 0; i < 80 && b - a > 1e-9; i++) {
      if (fc < fd) { b = d; d = c; fd = fc; c = b - g * (b - a); fc = mag2(evalF(0.5, c)); }
      else { a = c; c = d; fc = fd; d = a + g * (b - a); fd = mag2(evalF(0.5, d)); }
    }
    return 0.5 * (a + b);
  }
  const L_SEEDS = [8.0397, 11.2492, 15.7046, 18.2620, 20.4558];
  const Z_SEEDS = [14.1347, 21.0220];
  const ZEROS_L = L_SEEDS.map((s) => refine(evalL, s));
  const ZEROS_Z = Z_SEEDS.map((s) => refine(evalZ, s));
  const ZEROS_L0 = ZEROS_L[0], ZEROS_Z0 = ZEROS_Z[0];
  const ZEROS = ZEROS_L.map((t) => ({ t, kind: 'L' })).concat(ZEROS_Z.map((t) => ({ t, kind: 'ζ' })))
    .sort((p, q) => p.t - q.t);
  // Extra pins can enter the expanded height window beyond the scrub range.
  const windowZeros = ZEROS.concat({t:refine(evalL,24.06),kind:'L'},
    {t:refine(evalZ,25.01),kind:'ζ'}, {t:refine(evalL,26.58),kind:'L'});
  for(const z of windowZeros) {
    z.short='≈'+z.t.toFixed(3)+' '+z.kind;
    z.label=z.short+'≈0';
  }
  function nearestZero(t) {
    let bi = 0, bd = 1e9;
    for (let i = 0; i < ZEROS.length; i++) { const d = Math.abs(t - ZEROS[i].t); if (d < bd) { bd = d; bi = i; } }
    return ZEROS[bi];
  }

  const S = {
    P: null, t: T0, sigma: 0.5, sigRaw: 0.5, drag: false, userYaw: 0, userPitch: 0,
    win: 4, cacheW: NaN, cacheT: NaN, cacheS: NaN, specT: NaN, specS: NaN,
    verts: null, idx: null, R: null, A: null, fil: null, axis: null, pts: null, bead: null, spec: null
  };
  const zc = { re: 0, im: 0 }, lc = { re: 0, im: 0 }, dc = { re: 0, im: 0 };
  const voices = [dc, zc, lc];
  const prevA = new Float64Array(3);

  const film = makeFilm(S, 13.5, 3.2, 9.2,
    ['I · OFF-LINE', 'II · TWO ZEROS', 'III · PRODUCT'], ['t', 'sigma'],
    -63, 2, .15, 4.5, [[.25,1.85],[2.48,2.2],[4.25,2.411],[7.2,2.55],[9.84,1.9],[11.45,1.389],[12.9,1.2]], t => {
      const open = rush(t,.75,.75), lock = rush(t,2.48,.62);
      const first = rush(t,4.25,.93), second = rush(t,7.2,.84);
      const rise = rush(t,9.84,.83), back = rush(t,12.66,.84);
      const left = rush(t,9.99,.79)-rush(t,11.55,.5);
      S.sigma = .5 + .28*(open-lock) - .22*left;
      S.win = 4 - 1.8*(rush(t,3.84,1.6)-rise) + 1.4*(rise-back)
              + 1.22*bank(t,6.34,1.35) + .65*bank(t,8.84,.83);
      // Land on the refined ordinates, not their three-decimal labels.
      S.t = t < 3.2 ? mix(T0,ZEROS_L[0],rush(t,1.36,1.36))
          : t < 6.3 ? mix(ZEROS_L[0],ZEROS_L[1],first)
          : t < 9.2 ? mix(ZEROS_L[1],ZEROS_Z[0],second)
          : t < 10.32 ? mix(ZEROS_Z[0],ZEROS_L[3],rush(t,9.76,.56))
          : t < 11.82 ? mix(ZEROS_L[3],16.2,rush(t,11.07,.75))
          : mix(16.2,T0,back);
      const macro = first-rise, bankUp = bank(t,7.14,1.23);
      S.pitch = DEG*(18-55*open+72*lock-71*first+76*second-61*rise+39*back
                   +18*bank(t,5.85,1.65)-19*bank(t,8.96,1.45)+26*bank(t,11.4,1.25));
      S.roll = DEG*(-8+32*bank(t,.75,.75)-16*bank(t,2.48,.86)+28*bank(t,4.2,1.45)
                   -19*bankUp+16*(second-rise)+31*bank(t,10.2,1.46)-14*bank(t,12.36,1));
      S.zoom = .52 + .26*(open-lock) + .39*macro - .01*(rise-back) + .16*bank(t,11.4,1.21);
      S.lens = .18 + .11*macro - .06*(rise-back) + .08*(open-lock);
      S.energy = .93 + .09*(lock-back) + .1*macro;
      S.lead = .09*(open-lock) - .08*bank(t,4.25,1.35) + .07*bankUp - .1*(rise-back);
    });
  function unwrap(k, F, first) {
    const m = Math.hypot(F.re, F.im);
    let a;
    if (first) a = m < 1e-5 ? 0 : Math.atan2(F.im, F.re);
    else if (m < 1e-5) a = prevA[k];
    else { a = Math.atan2(F.im, F.re); a += TWO_PI * Math.round((prevA[k] - a) / TWO_PI); }
    prevA[k] = a;
    return a;
  }
  function sampleFns(sigma, tau) {
    zetaInto(sigma, tau, zc); lInto(sigma, tau, lc);
    dc.re = zc.re * lc.re - zc.im * lc.im; dc.im = zc.re * lc.im + zc.im * lc.re;
  }

  function rebuild() {
    const gfx = S.P.gfx, t = S.t, sg = S.sigma;
    const Fs = voices, Bs = widths, WIN = S.win;
    // Keep the same ordinate rows as σ leaves and rejoins the critical line.
    // Only the heights are pinned; evaluate each radius at the actual σ.
    ribs.clear();
    for (let i = 0; i <= NU; i++) heights[i] = t + (2*i/NU-1)*WIN;
    for (const z of windowZeros) {
      const i = Math.round((1+(z.t-t)/WIN)*NU/2);
      z.row = i;
      if (i>0 && i<NU) heights[i] = z.t;
    }
    for (let i = 0; i <= NU; i++) {
      sampleFns(sg, heights[i]);
      const y = (heights[i]-t)/WIN;
      for (let k = 0; k < 3; k++) {
        const r = S.R[k][i] = Bs[k]*Math.asinh(Math.hypot(Fs[k].re,Fs[k].im));
        const a = S.A[k][i] = unwrap(k,Fs[k],i===0);
        const o = i*7, f = S.fil[k];
        f[o] = r*Math.cos(a); f[o+1] = y; f[o+2] = r*Math.sin(a);
        f.set(colors[k],o+3); f[o+6] = 1.12*sm((1-Math.abs(y))*6);
      }
    }
    for (let k = 0; k < 3; k++) {
      const half = k===0 ? HALF_D : HALF_ZL, verts=S.verts[k], color=colors[k];
      function spindle(u,v,o,inner) {
        const i=Math.round(u*NU), y=(heights[i]-t)/WIN;
        const a=S.A[k][i]+(2*v-1)*half;
        const flute=Math.cos(TAU*((k ? 7 : 14)*v+.28*y));
        // Leave the phase filament, section and both rolled edges on |F|.
        const relief=Math.sin(TAU*v)**2*sm(Math.abs(y)*14);
        const r=S.R[k][i]*(inner ? .835+.032*flute : 1-.016*(1-flute)*relief);
        o.x=r*Math.cos(a); o.y=y; o.z=r*Math.sin(a);
        // Keep a narrow dry interval for the measured section. The phase
        // threads and the two actual cross-sections continue across the cut.
        o.alpha=sm((1-Math.abs(y))*6)*(.81+.19*flute)*(.16+.84*sm(Math.abs(y)*19));
        o.role=k===1 ? 3 : k===2 ? 1 : inner ? 2 : 0;
      }
      gfx.fillGridVerts(NU,NV,(u,v,o)=>spindle(u,v,o,false),verts,false,false);
      gfx.fillGridVerts(NU,bore,(u,v,o)=>spindle(u,v,o,true),cores[k],false,false);
      for (let i=0;i<=NU;i++) {
        const phase=S.A[k][i]/TAU+3*(heights[i]-t)/WIN;
        for(let j=0;j<=NV;j++) verts[(i*(NV+1)+j)*13+9]=phase;
        for(let j=0;j<=bore;j++) cores[k][(i*(bore+1)+j)*13+9]=phase;
        if(i%14===0 && i!==NU/2) hairline(ribs,verts,i*(NV+1),1,NV,color,.33);
      }
      for(let j=0;j<=NV;j+=k ? 16 : 8) {
        if(j===NV/2) continue;
        const edge=j===0 || j===NV;
        if(edge) hems[2*k+(j ? 1 : 0)].fill(verts,j,NV+1,hemWidth);
        hairline(ribs,verts,j,NV+1,NU,color,edge ? 1.02 : .38);
      }
    }
    // active beads at tau = t
    sampleFns(sg, t);
    for (let k = 0; k < 3; k++) {
      const r = Bs[k] * Math.asinh(Math.hypot(Fs[k].re, Fs[k].im)), a = Math.atan2(Fs[k].im, Fs[k].re);
      S.bead[k * 3] = r * Math.cos(a); S.bead[k * 3 + 1] = 0; S.bead[k * 3 + 2] = r * Math.sin(a);
      if (k === 0) continue;
      const arc = sections[k-1];
      for (let j = 0; j <= NV; j++) {
        const angle = a + (2*j/NV-1)*HALF_ZL, b = j*7;
        arc[b] = r*Math.cos(angle); arc[b+1] = 0; arc[b+2] = r*Math.sin(angle);
        arc.set(colors[k], b+3); arc[b+6] = 1.65;
      }
      // The surviving section is evaluated at t, not the nearest pinned row.
      const roll=.009*sm(r/.08);
      if(roll) gfx.fillGridVerts(NV,facets,(u,v,o)=>{
        const j=7*Math.round(u*NV), h=Math.round(v*facets);
        const t=1+roll*rimCos[h]/r;
        o.x=arc[j]*t; o.y=roll*rimSin[h]; o.z=arc[j+2]*t;
        o.role=k===1 ? 3 : 1; o.alpha=sm(r/.08);
      },cuffs[k-1],false,true);
    }
    S.cacheT = t; S.cacheS = sg; S.cacheW = WIN;
  }
  function phaseDust(now) {
    dust.clear(); sparks.clear();
    const size=jewelScale();
    for(let k=0;k<3;k++) {
      const grid=S.verts[k], stride=13*(NV+1);
      for(let i=0;i<960;i++) {
        const seed=fract(i*.61803398875), q=NU*fract((i+.5)/960+now*(k===2 ? -.125 : .125)+k/3);
        const row=Math.floor(q), f=q-row, j=Math.round(NV*seed);
        const a=row*stride+13*j, b=a+stride;
        const phase=mix(grid[a+9],grid[b+9],f)-now*.5;
        const flare=(.5+.5*Math.cos(TAU*(phase+seed*1.5)))**6;
        const al=grid[a+11]*sm(S.R[k][row]/.075);
        if(!al) continue;
        dust.add(mix(grid[a],grid[b],f),mix(grid[a+1],grid[b+1],f),mix(grid[a+2],grid[b+2],f),
          k ? colors[k] : (j<NV/2 ? P.COLORS.mint : P.COLORS.sky),al*(.26+1.14*flare),size*(2.3+2.7*flare));
      }
    }
    for(const z of windowZeros) {
      const y=(z.t-S.t)/S.win, fade=sm((1-Math.abs(y))*6);
      if(!fade) continue;
      const c=colors[z.kind==='L' ? 2 : 1], near=Math.exp(-y*y*110);
      if(z.row<=0 || z.row>=NU) continue;
      // All three phase threads were sampled at this same refined height.
      // Off the line the ruler still marks the height, not a zero on the axis.
      const light=fade*(.66+.94*near);
      for(let k=0;k<3;k++) {
        const f=S.fil[k], j=7*z.row, x=f[j], zz=f[j+2];
        const open=sm(S.R[k][z.row]/.035);
        if(!open) continue;
        const survivor=k && S.sigma===.5 && (k===1)===(z.kind==='L');
        sparks.seg(0,y,0,x,y,zz,colors[k],light*open*(survivor ? 1+.72*near : 1));
        sparks.seg(x,y-.026,zz,x,y+.026,zz,colors[k],1.3*light*open);
        dust.add(x,y,zz,colors[k],1.36*light*open,size*(6+4*near));
      }
      if(S.sigma===.5) {
        dust.add(0,y,0,c,fade*(1.8+.65*near),size*(13+5*near));
        dust.add(0,y,0,c,.19*fade,size*(26+10*near));
      }
    }
  }

  function camera() {
    const v = aim(S,S.zoom,0,S.lead,0,.075-.32*S.lead);
    // Support of each circular section against the four frustum planes.
    const m = v.rotMat, p = G.perspective;
    for (let side=0; side<4; side++) {
      const k = side >> 1, a = side===0 ? v.side : side===1 ? -v.side : side===2 ? v.top : -v.bottom;
      const radial = Math.hypot(a*m[k]+p*m[2],a*m[6+k]+p*m[8]);
      const axial = a*m[3+k]+p*m[5];
      for (let i=0; i<=NU; i++) {
        const r = Math.max(S.R[0][i],S.R[1][i],S.R[2][i]);
        const inv = axial*((heights[i]-S.t)/S.win-S.lead) + radial*r;
        if (inv*v.scale > 1) v.scale = 1/inv;
      }
    }
    return v;
  }

  P.registerPlate({
    id: 'riemann', title: 'Two Kinds of Zero', subtitle: 'A Dedekind zeta product pinches whenever either factor vanishes.', accent: 'sky',
    date: '2026-12-12', lab: 'OPENAI', system: 'openai/math F384', status: 'Lean checked · preprint',
    paperTitle: 'The extended Riemann hypothesis for Dedekind zeta functions',
    paperUrl: 'https://github.com/openai/math/tree/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026',
    paramMin: T_MIN, paramMax: T_MAX, paramDefault: T0, paramLabel: 't',
    rulerTicks: [7, 10, 13, 16, 19, 22].map(v => ({ pos: (v - T_MIN) / 15, label: String(v), major: v === 7 || v === 13 || v === 19 || v === 22 })),
    detents: ZEROS.map(z => (z.t - T_MIN) / 15),

    init(PP) {
      S.P = PP;
      const nv = (NU + 1) * (NV + 1);
      S.verts = [0, 1, 2].map(() => new Float32Array(nv * 13));
      const edgeIdx=G.buildGridIndices(NU,facets);
      boreIdx=G.buildGridIndices(NU,bore);
      cuffIdx=G.buildGridIndices(NV,facets);
      for(let j=0;j<2;j++) cuffs.push(new Float32Array(13*(NV+1)*(facets+1)));
      for(let k=0;k<3;k++) {
        cores.push(new Float32Array(NF*(bore+1)*13));
        hems.push(rolledEdge(NU,edgeIdx),rolledEdge(NU,edgeIdx));
      }
      S.idx = PP.gfx.buildGridIndices(NU, NV);
      S.R = [0, 1, 2].map(() => new Float64Array(NU + 1));
      S.A = [0, 1, 2].map(() => new Float64Array(NU + 1));
      S.fil = [0, 1, 2].map(() => new Float32Array(NF * 7));
      S.axis = new Float32Array([0, -1, 0, 0.71, 0.9, 1, 0.24, 0, 1, 0, 0.71, 0.9, 1, 0.24]);
      S.pts = new Float32Array(3 * 8);
      S.bead = new Float64Array(9);
      S.spec = { c: new Float32Array(11), s: new Float32Array(11), accent: 'sky',
        zeros:ZEROS, voices:[tone('ζK',REF,0,true),tone('L',3*REF,.44,true)] };
      this.reset();
    },
    reset() {
      S.drag = false;
      film.reset();
    },
    film, step: film.step,
    setParam(v) {
      const z = nearestZero(v);
      S.t = Math.abs(v-z.t)<1e-12 ? z.t : clamp(v, T_MIN, T_MAX);
      film.take();
    },
    getParam() { return S.t; },

    onPointerDown(x, y) {
      if (S.cacheT !== S.t || S.cacheS !== S.sigma || S.cacheW !== S.win) rebuild();
      const v = camera();
      for (let k = 0; k < 3; k++) {
        const q = project(v,S.bead[k*3],S.bead[k*3+1],S.bead[k*3+2]);
        if (Math.hypot(q.cssX - x, q.cssY - y) <= 34) { S.sigRaw = S.sigma; S.drag = true; return true; }
      }
      return false;
    },
    onPointerMove(x, y, dx, dy, W) {
      if (!S.drag) return;
      S.sigRaw = clamp(S.sigRaw + dx / Math.max(1, W) * .9, .26, .78);
      S.sigma = Math.abs(S.sigRaw - 0.5) < 0.015 ? 0.5 : S.sigRaw;
    },
    onOrbit(dx, dy) {
      S.userYaw += dx * 0.006;
      S.userPitch = clamp(S.userPitch + dy * 0.006, -1.3, 1.3);
    },
    onPointerUp() { S.drag = false; },

    renderGL(PP, now) {
      const gfx = PP.gfx;
      if (S.cacheT !== S.t || S.cacheS !== S.sigma || S.cacheW !== S.win) rebuild();
      const base = camera();
      const n = NU * NV * 6;
      base.time = now;
      base.material=MATERIAL.glass;
      for(let k=0;k<3;k++) {
        base.energy=k ? .81 : .60;
        gfx.drawSilkMesh(S.verts[k],S.idx,n,base);
        base.energy=k ? .31 : .21;
        gfx.drawSilkMesh(cores[k],boreIdx,boreIdx.length,base);
        base.energy=k ? .86 : .65;
        hems[k*2].draw(base); hems[k*2+1].draw(base);
      }
      phaseDust(now);
      gfx.drawLines(ribs.a,ribs.n,'LINES',base);
      gfx.drawLines(sparks.a,sparks.n,'LINES',base);
      gfx.drawPoints(dust.a,dust.n,base);
      gfx.drawLines(S.axis, 2, 'LINES', base);
      gfx.drawLines(S.fil[1], NF, 'LINE_STRIP', base);
      gfx.drawLines(S.fil[2], NF, 'LINE_STRIP', base);
      gfx.drawLines(S.fil[0], NF, 'LINE_STRIP', base);
      base.material=MATERIAL.tube; base.energy=.95; base.section=1;
      for(let k=0;k<2;k++) {
        const arc=sections[k];
        if(Math.hypot(arc[0],arc[2])<.001) continue;
        gfx.drawSilkMesh(cuffs[k],cuffIdx,cuffIdx.length,base);
        gfx.drawLines(arc,NV+1,'LINE_STRIP',base);
      }
      const p=S.pts;
      for(let k=0;k<3;k++) {
        const i=k*3, o=k*8;
        p[o]=S.bead[i]; p[o+1]=0; p[o+2]=S.bead[i+2]; p.set(colors[k],o+3);
        p[o+6]=sm(Math.hypot(p[o],p[o+2])/.035); p[o+7]=(k ? 7 : 11)*jewelScale();
      }
      gfx.drawPoints(p,3,base);
      const pr = draft.at(base,S.bead,0);
      gfx.drawTetherNDC(pr.ndcX, pr.ndcY, PP.COLORS.sky, 0.55);
    },
    drawOverlayExtra(d) {
      const z=nearestZero(S.t), distance=Math.abs(S.t-z.t), off=Math.abs(S.sigma-.5);
      const near=distance<.025, L=z.kind==='L';
      d.caption('ζ_K(s) = ζ(s) · L(s, χ₋₃)',
        off ? 'σ ≠ ½ · off the critical line, pinches open'
        : !near ? 'σ = ½ · either factor can pinch ζ_K shut'
        : L ? 'L(½+it) ≈ 0 → ζ_K pinches · ζ survives'
            : 'ζ(½+it) ≈ 0 → ζ_K pinches · L survives',
        off || !near ? muted : L ? floss : ice,sm(off ? off/.04 : Math.abs(distance-.025)/.025));
      if(d.small) d.x-=24;
      const v=S.view, x=d.x;
      const a=project(v,0,1,0,d.point).cssY, b=project(v,0,-1,0,d.point).cssY;
      const origin=project(v,0,0,0,d.point), t=origin.cssY, tx=origin.cssX;
      d.line(x,a,x,b,muted,.54);
      d.tick(a,muted); d.tick(b,muted);
      d.label('τ · σ=½',d.right,33,muted,1,true,Math.min(60,d.w*.19));
      for(let i=0;i<windowZeros.length;i++) {
        const pin=windowZeros[i], h=(pin.t-S.t)/S.win;
        if(Math.abs(h)>1) continue;
        const y=project(v,0,h,0,d.point).cssY, color=pin.kind==='L' ? pink : sky;
        d.tick(y,color);
        d.row(y,d.small ? pin.short : pin.label,color);
      }
      d.line(tx,t,x,t,ink,.16);
      d.tick(t,ink,8);
      d.row(t,'t≈'+S.t.toFixed(3),ink);
      d.flush();
      if(!d.small) {
        for(let k=0;k<3;k++) {
          const p=d.at(v,S.bead,k*3);
          d.row(p.cssY-30,k===0 ? 'ζ_K = ζ·L' : k===1 ? 'ζ(s)' : 'L(s, χ₋₃)',
            k===0 ? ink : k===1 ? sky : pink,p);
        }
        d.flush(d.left+66,34);
      }
    },
    getSeedU() { return (S.t - T_MIN) / 15; },

    getSpectrum() {
      if (S.specT !== S.t || S.specS !== S.sigma) {
        sampleFns(S.sigma, S.t);
        const { c, s } = S.spec;
        S.spec.lineT = S.sigma === .5 ? S.t : null;
        const decay = .12 + .76*sm((.78-S.sigma)/.5);
        for (let j = 0; j < 3; j++) {
          const f = voices[j], scale = 1/(1+Math.hypot(f.re,f.im));
          if (j !== 1) {
            const v = S.spec.voices[j/2], gain = (j ? .64 : .72)*scale;
            v.c = f.re*gain; v.s = f.im*gain;
          }
          let k = (j===1 ? .64 : .36)*scale;
          for (let n = j===0 ? 2 : j===1 ? 1 : 3; n <= 10; n += 3, k *= decay) {
            c[n] = f.re * k; s[n] = f.im * k;
          }
        }
        limitSpectrum(S.spec);
        S.specT = S.t; S.specS = S.sigma;
      }
      return S.spec;
    },
    getReadout(compact) {
      const sg = S.sigma, t = S.t, nz = nearestZero(t);
      const Z = evalZ(sg, t), L = evalL(sg, t), D = evalD(sg, t);
      const on = sg === .5;
      const prod = '|ζ| ≈ ' + Math.hypot(Z.re, Z.im).toFixed(4) + ' · |L| ≈ ' + Math.hypot(L.re, L.im).toFixed(4) + ' · |ζK| ≈ ' + Math.hypot(D.re, D.im).toFixed(4);
      return {
        head: compact ? 'ζℚ(√−3) = ζ · L(χ−3)' : 'ζℚ(√−3)(s) = ζ(s) · L(s, χ−3)',
        prod,
        tapePre: 'σ=' + sg.toFixed(2) + ' · ',
        tapeCur: 't≈' + t.toFixed(3),
        tapePost: compact ? ' · ' + nz.kind : ' · nearest: ' + nz.kind + ' (' + nz.t.toFixed(3) + ')',
        markCh: ('σ=' + sg.toFixed(2) + ' · ').length - 0.25,
        coordName: (on ? 'CRITICAL LINE · ' : 'OFF-LINE σ=' + sg.toFixed(2) + ' · ') + nz.kind + '-ZERO',
        ariaLabel: 'Two Kinds of Zero. Height t ' + t.toFixed(3) + ', sigma ' + sg.toFixed(2) + '. Nearest zero is a ' + (nz.kind === 'L' ? 'Dirichlet L' : 'Riemann zeta') + ' zero at ' + nz.t.toFixed(3) + '. ' + prod + '.'
      };
    },
    getNotesHTML() {
      return '<p>For the quadratic field K = ℚ(√−3) the Dedekind zeta function factors exactly as ζ<sub>ℚ(√−3)</sub>(s) = ζ(s) · L(s, χ<sub>−3</sub>), where χ<sub>−3</sub> is the primitive Dirichlet character mod 3. This is the kind of Dedekind zeta function in OpenAI Family 384. A product vanishes when either factor does, so the product has two kinds of zero: Riemann zeros of ζ and zeros of the L-function.</p>' +
        '<p>Three spindles span τ ∈ [t−W, t+W]. The half-width W contracts to 2.2 at the two close-ups and expands to 5.4 for the chain of pinches. Silk crests travel in the coordinate arg F/(2π) + 3(τ−t)/W. The film samples σ = ½ → 0.78 → ½ → 0.28 → ½ directly, on both sides of the critical line. Each sheet is a sector of the curve whose axial position is the height τ, whose radius is b·asinh|F| and whose angle is the continuously unwrapped arg F. The wide iridescent sheet is the product ζ<sub>K</sub>; the narrow sky ghost is ζ(s); the narrow pink sheet is L(s, χ<sub>−3</sub>). Sky markers are ζ-zeros, pink markers L-zeros. The ruler spans two sky marks (14.135, 21.022) and five pink ones (8.040, 11.249, 15.705, 18.262, 20.456); the window can also show marks beyond the ruler. Each is refined at load by minimising |F(½+it)|². On the critical line the product spindle pinches shut at every one of them. The two bright arcs cut the factor sheets at the selected t: at a zero only the other factor stays open.</p>' +
        '<p>Drag one of the beads sideways to move σ off ½: the pinches open, because the displayed zeros are zeros on the critical line σ = ½ only.</p>' +
        '<p class="mono">ζ(s, a) = Σ<sub>n&lt;14</sub> (n+a)<sup>−s</sup> + ½(14+a)<sup>−s</sup> + (14+a)<sup>1−s</sup>/(s−1) + Σ<sub>k≤4</sub> B<sub>2k</sub>/(2k)! · s(s+1)…(s+2k−2) · (14+a)<sup>−s−2k+1</sup><br>L(s, χ<sub>−3</sub>) = 3<sup>−s</sup>[ζ(s, ⅓) − ζ(s, ⅔)]</p>' +
        '<p>Sound: listen for ζ on the left at 110 Hz and L on the right at 165 Hz (pan −0.44 and +0.44). The fifth is a listening cue for modulus 3, not a consequence of 3<sup>−s</sup>. The product sits between them at 55 Hz. Write H(F) = F/(1 + |F|). The 55 and 165 Hz weights are 0.72 H(ζ<sub>K</sub>) and 0.64 H(L). Harmonics 1, 4, 7, 10 carry ζ; 2, 5, 8 carry the product; 3, 6, 9 carry L. Their weights are w d<sup>r</sup> H(F), counting r from zero in each group, w = 0.64 for ζ and 0.36 otherwise. Here d = 0.12 + 0.76 x²(3 − 2x), x = min(1, (0.78 − σ)/0.5). At a refined zero only the other factor sustains, up to numerical error. Crossing or landing on one along σ = ½ strikes a brief centred bell: 880 Hz for ζ, 1320 Hz for L. Leaving the line damps it.</p>' +
        '<p>Limits: the factorisation is exact, but ζ(s) and the Hurwitz values ζ(s, ⅓), ζ(s, ⅔) are evaluated numerically by a truncated N = 14 Euler–Maclaurin sum, not exactly. The spindle radius and angle are display encodings. A finite sweep is neither a proof of the Extended Riemann Hypothesis nor the paper’s Stepanov/Vandermonde tensor multiplicity argument.</p>' +
        '<p>20 November 2026 — Levent Alpöge and Anthropic’s Claude released RH and GRH for Dirichlet L-functions (<a href="https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/" target="_blank" rel="noopener">Waterloo verification hub</a>, <a href="https://math.mit.edu/~drew/shortgrh/" target="_blank" rel="noopener">MIT compact-proof audit</a>). The compact proof passed six kernel/checker runs. This December plate concerns OpenAI’s extension to Dedekind zeta functions.</p>' +
        '<p>Status, Dec 12, 2026: <a href="https://github.com/openai/math/blob/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/build/main.tex" target="_blank" rel="noopener">The extended Riemann hypothesis for Dedekind zeta functions</a> (Dec 11, 2026), <a href="https://github.com/openai/math/blob/main/lean/docs/384.md" target="_blank" rel="noopener">lean/docs/384.md</a>, and <a href="https://math.mit.edu/~drew/erh/" target="_blank" rel="noopener">MIT ERH audit</a> (2/2 challenges passed). Formal checking verifies Lean statements; independent peer-review consensus is separate.</p>';
    },
    getDebugMetrics() {
      const D = evalD(S.sigma, S.t), Z = evalZ(S.sigma, S.t), L = evalL(S.sigma, S.t), nz = nearestZero(S.t);
      const zz = evalZ(0.5, ZEROS_Z0), ll = evalL(0.5, ZEROS_L0);
      return {
        t: S.t, sigma: S.sigma, window: S.win, productRadius: Math.max(...S.R[0]),
        absZ: Math.hypot(Z.re, Z.im), absL: Math.hypot(L.re, L.im), absD: Math.hypot(D.re, D.im),
        zZero1: Math.hypot(zz.re, zz.im), lZero1: Math.hypot(ll.re, ll.im),
        nearestKind: nz.kind, ...film.metrics()
      };
    }
  });
}

/* ───────── Plate 02 · The Imaginary Searchlight (Family 079) ───────── */
{
  const N = 48;
  const T_MIN = 1, T_MAX = 2;
  const ELL_MIN = .09, ELL_MAX = 2.4;
  const NU = 72, NV = 128, NR = 96;
  const GA = Math.PI * (3 - Math.sqrt(5));
  const MIST = 6912, mist = new Float32Array(MIST*8);
  // Each tracer labels a unit-speed characteristic r = ΔT + b. Sample
  // densely around b=0, retaining a long train on either side of the crest.
  const rays = new Float32Array(MIST*3), offsets = new Float64Array(MIST);
  const filter = new Float32Array(MIST), ringCos = new Float32Array(MIST), ringSin = new Float32Array(MIST);
  const phaseLight = new Float32Array(MIST);
  for (let i=0; i<MIST; i++) {
    const u = (2*i+1)/MIST-1;
    offsets[i] = u*(.055+1.445*u*u);
    // N(r−ΔT) is constant along each characteristic. Narrow positive
    // crests separate the streaming grains from the continuous cone silk.
    phaseLight[i] = (.5+.5*Math.cos(N*offsets[i]))**4;
    filter[i] = Math.exp(-4*((i*1619)%MIST+.5)/MIST);
    ringCos[i] = Math.cos(i*GA); ringSin[i] = Math.sin(i*GA);
    mist.set(P.COLORS.foam,i*8+3);
  }
  const sphere = new Float32Array((NU+1)*(NV+1)*13);
  const lining=new Float32Array(sphere.length), lips=[];
  const flutes=new LineBuf(18000), cuts=new PtBuf(3*NV), star=new LineBuf(48), glints=new PtBuf(48);
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const QS = [0.5, 1.5, 3.0];
  const levels=['e⁻⁰·⁵','e⁻¹·⁵','e⁻³'];
  const hues=[mint,pink,sky];
  const SHELL = [
    { role: 2, energy: .94, col: P.COLORS.mint },
    { role: 1, energy: .74, col: P.COLORS.pink },
    { role: 3, energy: .74, col: P.COLORS.sky }
  ];

  const S = {
    P: null, T: T_MIN, ell: ELL_MIN, az: 0, el: 0, userYaw: 0, userPitch: 0,
    drag: null, gx: 0, gy: 0, cache: '', specKey: '',
    shells: null, idx: null, rays: null, rings: null, pts: null, spec: null,
    front: {}, w: new Float64Array(3), u1: new Float64Array(3), u2: new Float64Array(3)
  };
  // 96 Fibonacci-sphere unit directions
  const FIB = new Float64Array(NR * 3);
  for (let j = 0; j < NR; j++) {
    const y = 1 - 2 * (j + 0.5) / NR, r = Math.sqrt(1 - y * y), a = j * GA;
    FIB[j * 3] = r * Math.cos(a); FIB[j * 3 + 1] = y; FIB[j * 3 + 2] = r * Math.sin(a);
  }
  function omegaOf(az, el, out) {
    out[0] = Math.cos(el) * Math.cos(az); out[1] = Math.sin(el); out[2] = Math.cos(el) * Math.sin(az);
    return out;
  }
  // orthonormal frame (u1, u2, w)
  function buildFrame(w, u1, u2) {
    let x = w[2], z = -w[0], l = Math.hypot(x, z);
    if (l < 1e-6) { x = 1; z = 0; l = 1; }
    u1[0] = x / l; u1[1] = 0; u1[2] = z / l;
    u2[0] = w[1] * u1[2] - w[2] * u1[1];
    u2[1] = w[2] * u1[0] - w[0] * u1[2];
    u2[2] = w[0] * u1[1] - w[1] * u1[0];
  }
  // Keep all ten fixed directions inside the half-maximum cone at the
  // narrowest scored aperture, so their true coherent crest stays visible.
  const FOCUS_ELL = ELL_MAX;
  const CAP = new Float64Array(30);
  (function () {
    const radius = Math.acos(1-Math.LN2/(FOCUS_ELL*N));
    const a0 = [0.95, 0.18, 0.24], l = Math.hypot(a0[0], a0[1], a0[2]);
    const ax = [a0[0] / l, a0[1] / l, a0[2] / l], b1 = new Float64Array(3), b2 = new Float64Array(3);
    buildFrame(ax, b1, b2);
    for (let n = 0; n < 10; n++) {
      const pol = radius * Math.sqrt((n + 0.5) / 10), az = n * GA, cp = Math.cos(pol), sp = Math.sin(pol);
      for (let i = 0; i < 3; i++) CAP[n * 3 + i] = cp * ax[i] + sp * (Math.cos(az) * b1[i] + Math.sin(az) * b2[i]);
    }
  })();

  const dot = (a, i, b) => a[i] * b[0] + a[i + 1] * b[1] + a[i + 2] * b[2];
  const Gof = (ell, w, a, i) => Math.exp(-ell * N * (1 - dot(a, i, w)));
  const alphaOfQ = (q) => Math.acos(Math.max(-1, 1 - q / (S.ell * N)));
  function alphaHalf() { return Math.acos(Math.max(-1, 1 - Math.LN2 / (S.ell * N))); }
  function meanG() {
    let s = 0; for (let n = 0; n < 10; n++) s += Gof(S.ell, S.w, CAP, n * 3);
    return s / 10;
  }
  const film = makeFilm(S, 12.5, 3.8, 8,
    ['I · SWEEP', 'II · FOCUS', 'III · INVERSION'], ['T', 'ell', 'az', 'el'],
    -148, 1, .08, 3.5, [[.24,2.45],[2.68,1.8],[5.26,2.275],[8.86,3.075],[11.28,2.9]], t => {
      const cast = rush(t,.84,.84), hunt = rush(t,2.57,1.22);
      const lock = rush(t,4.38,.75), focus = rush(t,5.34,1.02);
      const out = rush(t,9,1), back = rush(t,11.28,1.22);
      const aimAz = Math.atan2(.24,.95), aimEl = Math.atan2(.18,Math.hypot(.95,.24));
      const release = rush(t,8.66,1.19);
      S.az = aimAz - .39 + .75*cast - .64*hunt + .28*lock + .26*out - .65*back;
      S.el = aimEl + .08 - .39*cast + .55*hunt - .24*lock - .21*out + .29*back;
      const narrow = rush(t,5.36,1.21)-release;
      S.ell = mix(ELL_MIN,FOCUS_ELL,narrow) + .24*bank(t,2.35,1.3) + .19*bank(t,11.31,1.1);
      // Carry the ray train through the slow shoulders of the speed ramps.
      // Retain the exact focal hold and the signed return through the waist.
      S.T = t < 7.33 ? 1 + .08*cast + .14*hunt + .09*focus + .19*sm(t/7.33)
          : t < 7.47 ? 1.5
          : t < 10.05 ? mix(1.5,2,.46*sm((t-7.47)/2.58)+.54*out) : mix(2,1,back);
      S.pitch = DEG*(-22+57*cast-63*hunt+78*lock-34*focus-30*rush(t,7.12,1.55)+63*out-71*back);
      S.roll = DEG*(11-36*bank(t,1,1)+15*bank(t,2.75,1.28)-34*bank(t,5.18,1.3)
                   -27*(rush(t,7.17,1.66)-out)-17*bank(t,9.24,1.08)+16*bank(t,11.33,1.15));
      S.zoom = .54+.15*(cast-hunt)+.30*(focus-out)+.17*bank(t,10.3,1.42);
      S.lens = .18-.06*(cast-lock)+.12*(focus-out);
      S.energy = .91+.20*(focus-out)+.08*(out-back);
      S.lead = .075+.035*(hunt-focus)-.035*(out-back);
    });
  function camera() {
    const dT = S.T-1.5, c = .17*dT, w = S.w;
    const v = aim(S,S.zoom,c*w[0],c*w[1],c*w[2],S.lead);
    // The perturbed radius is at most 1.6 |ΔT|, inside the unit ball.
    const margin = Math.min(1/v.top,1/v.bottom,1/v.side);
    v.scale = Math.min(v.scale,margin/((1+.17*Math.abs(dT))*Math.hypot(1,margin*G.perspective)));
    return v;
  }
  const key = () => S.T + '|' + S.ell + '|' + S.az + '|' + S.el;

  let apertureKey = '';
  function buildAperture(gfx,w,u1,u2) {
    omegaOf(S.az, S.el, w); buildFrame(w, u1, u2);
    flutes.clear();
    // three G = e^{-q} double-cone shells
    for (let m = 0; m < 3; m++) {
      const al = alphaOfQ(QS[m]), ca = Math.cos(al), sa = Math.sin(al), sh = SHELL[m];
      gfx.fillGridVerts(NU, NV, (u, v, o) => {
        const r = 2 * u - 1, th = v * 2 * Math.PI, ct = Math.cos(th), st = Math.sin(th);
        o.x = r * (ca * w[0] + sa * (ct * u1[0] + st * u2[0]));
        o.y = r * (ca * w[1] + sa * (ct * u1[1] + st * u2[1]));
        o.z = r * (ca * w[2] + sa * (ct * u1[2] + st * u2[2]));
        // Optical flutes modulate transmission, never the Gaussian angle.
        const flute=.5+.5*Math.cos(16*th);
        o.alpha=(.62+.34*flute**3)*(.18+.82*sm(Math.abs(r)/.19)); o.role=sh.role;
      },S.shells[m],false,true);
      const grid=S.shells[m];
      for(let j=0;j<NV;j+=8) hairline(flutes,grid,j,NV+1,NU,sh.col,.54);
      for(let i=0;i<=NU;i+=6) {
        if(i===NU/2) continue;
        const edge=i===0 || i===NU;
        if(edge) lips[2*m+(i ? 1 : 0)].fill(grid,i*(NV+1),1,.009+.005*sa,true);
        hairline(flutes,grid,i*(NV+1),1,NV,sh.col,edge ? 1.4 : .36);
      }
    }
    // Measure G = 1/2 at the handle radius. The ten short reeds are fixed
    // directions; their ends meet the collar exactly at half transmission.
    const half=alphaHalf(), ca=.85*Math.cos(half), sa=.85*Math.sin(half);
    let px=ca*w[0]+sa*u1[0], py=ca*w[1]+sa*u1[1], pz=ca*w[2]+sa*u1[2];
    for(let i=1;i<=NV;i++) {
      const a=TAU*i/NV, c=sa*Math.cos(a), s=sa*Math.sin(a);
      const x=ca*w[0]+c*u1[0]+s*u2[0], y=ca*w[1]+c*u1[1]+s*u2[1], z=ca*w[2]+c*u1[2]+s*u2[2];
      flutes.seg(px,py,pz,x,y,z,P.COLORS.ice,1.58);
      px=x; py=y; pz=z;
    }
    for(let k=0;k<CAP.length;k+=3) {
      const g=Gof(S.ell,w,CAP,k), r=.85+.26*(g-.5);
      const x=CAP[k], y=CAP[k+1], z=CAP[k+2];
      flutes.seg(.85*x,.85*y,.85*z,r*x,r*y,r*z,g>=.5 ? P.COLORS.foam : P.COLORS.pink,1.1+.53*g);
    }
    // Equal solid-angle samples over q in [0,4], weighted by the directional filter.
    for(let i=0;i<MIST;i++) {
      const q = 4*((i*1619)%MIST+.5)/MIST, x = 1-q/(S.ell*N);
      const sin = Math.sqrt(1-x*x), y = sin*ringCos[i], z = sin*ringSin[i];
      for(let j=0;j<3;j++) rays[3*i+j]=x*w[j]+y*u1[j]+z*u2[j];
    }
  }
  // Sample the same plane waves as the bank at X = ΔT ν instead of X = 0.
  const weights = new Float64Array(20);
  let rippleScale = 0;
  function radius(x,y,z) {
    const dt = S.T-1.5;
    if (!dt) return 0;
    let wave = 0;
    for (let n=1, i=0; n<=10; n++, i+=3) {
      const delay = dt*(1-x*CAP[i]-y*CAP[i+1]-z*CAP[i+2]);
      wave += weights[2*n-2]*Math.cos((N-n)*delay)+weights[2*n-1]*Math.cos((N+n)*delay);
    }
    return dt*(1+rippleScale*wave);
  }
  function streamMist(dt,reach) {
    const waist = sm(1-Math.abs(dt)/.095);
    for (let i=0; i<MIST; i++) {
      const b=offsets[i], r=dt+b, d=Math.abs(r), k=i*8, j=i*3;
      const x=rays[j], y=rays[j+1], z=rays[j+2];
      mist[k]=r*x; mist[k+1]=r*y; mist[k+2]=r*z;
      // Keep the same tracer and point class past the unit boundary.
      // Size zero selects ambient dust, which still prints at zero strength.
      if (d>=1) { mist[k+6]=0; mist[k+7]=1.6; continue; }
      const crest=sm(1-Math.abs(b)*N/2);
      // Only rays within the displacement bound can cross the relief.
      const shell=Math.abs(b)<reach ? sm(1-Math.abs(r-radius(x,y,z))/.045) : 0;
      const flash=waist*sm(1-d/.09);
      const light=.62*crest+.98*shell+1.25*flash;
      // At the waist thousands of samples share a few pixels. Transfer
      // their highlight to one resolved star as the projected cap shrinks.
      const spread=sm(d/(.052+.068*waist));
      mist[k+6]=.58*filter[i]*sm((1-d)/.12)*(.55+.36*phaseLight[i]+.20*light)*spread;
      mist[k+7]=1.6+1.05*d+1.35*phaseLight[i]+.54*light;
    }
  }
  function front(u,v,o) {
    const ca=Math.cos(Math.PI*u), sa=Math.sin(Math.PI*u), ct=Math.cos(TAU*v), st=Math.sin(TAU*v);
    const {w,u1,u2} = S;
    const x=ca*w[0]+sa*(ct*u1[0]+st*u2[0]), y=ca*w[1]+sa*(ct*u1[1]+st*u2[1]), z=ca*w[2]+sa*(ct*u1[2]+st*u2[2]);
    const r=radius(x,y,z);
    o.x=r*x; o.y=r*y; o.z=r*z;
    o.alpha=.78+.22*Math.cos(TAU*16*v)*sa*sa;
  }
  function innerFront(u,v,o) {
    // Reuse the signed samples: no second bank of plane-wave evaluations.
    const i=(Math.round(u*NU)*(NV+1)+Math.round(v*NV))*13;
    const flute=Math.sin(PI*u)**2*Math.cos(TAU*(16*v+2*u));
    const t=.902+.028*flute;
    o.x=t*sphere[i]; o.y=t*sphere[i+1]; o.z=t*sphere[i+2];
    o.alpha=.67+.31*flute; o.role=2;
  }
  function focalStar(view,dt) {
    const light=bank(dt,0,.074);
    if(!light) return;
    star.clear(); glints.clear();
    const m=view.rotMat;
    for(let i=0;i<8;i++) {
      const a=i*PI/4, x=Math.cos(a), y=Math.sin(a), r=(i%2 ? .063 : .138)*light;
      const dx=m[0]*x+m[1]*y, dy=m[3]*x+m[4]*y, dz=m[6]*x+m[7]*y;
      for(let j=1;j<=3;j++) {
        const b=r*j/3, h=r*(j-1)/3;
        const hue=i%2 ? P.COLORS.pink : P.COLORS.sky;
        star.seg(dx*h,dy*h,dz*h,dx*b,dy*b,dz*b,hue,(4-j)*1.05*light);
        glints.add(dx*b,dy*b,dz*b,hue,(4-j)*.48*light,(6-j)*jewelScale());
      }
    }
    G.drawLines(star.a,star.n,'LINES',view);
    G.drawPoints(glints.a,glints.n,view);
  }
  function rebuild() {
    const gfx = S.P.gfx, w = S.w, u1 = S.u1, u2 = S.u2, dT = S.T - 1.5;
    const aperture = S.ell+'|'+S.az+'|'+S.el;
    if (apertureKey !== aperture) { buildAperture(gfx,w,u1,u2); apertureKey=aperture; }
    let total = 0;
    for (let n=1; n<=10; n++) {
      const d = S.ell*(1-dot(CAP,3*n-3,w));
      total += weights[2*n-2] = Math.exp(-(N-n)*d);
      total += weights[2*n-1] = Math.exp(-(N+n)*d);
    }
    const relief = .6*sm(Math.abs(dT)/.14);
    rippleScale = relief/total;
    streamMist(dT,Math.abs(dT)*relief+.045);
    const resolve=sm(Math.abs(dT)/.062);
    if(dT) {
      gfx.fillGridVerts(NU,NV,front,sphere,false,true);
      gfx.fillGridVerts(NU,NV,innerFront,lining,false,true);
    }
    // Dots, cut rings and tether sample the same signed displacement.
    const R = S.rays, p = S.pts;
    for (let j = 0; j < NR; j++) {
      const nx = FIB[j * 3], ny = FIB[j * 3 + 1], nz = FIB[j * 3 + 2];
      const g = Math.exp(-S.ell * N * (1 - (nx * w[0] + ny * w[1] + nz * w[2])));
      const al = 0.048 + 0.86 * g;
      const cr = 0.271 + (0.169 - 0.271) * g, cg = 0.796 + (0.910 - 0.796) * g, cb = 1.0 + (0.788 - 1.0) * g;
      const o = j * 28;
      for (let k = 0; k < 4; k++) {
        const q=o+k*7, r=k===0 ? -1 : k===3 ? 1 : 0;
        R[q] = r * nx; R[q + 1] = r * ny; R[q + 2] = r * nz;
        R[q+3]=cr; R[q+4]=cg; R[q+5]=cb; R[q+6]=al*(r ? .46 : .12);
      }
      const d = j * 8;
      const r = radius(nx,ny,nz);
      p[d] = r * nx; p[d + 1] = r * ny; p[d + 2] = r * nz;
      p[d + 3] = 0.78 + 0.22 * g; p[d + 4] = 0.95; p[d + 5] = 0.95 + 0.05 * g;
      p[d+6]=(.39+.85*g)*resolve; p[d+7]=2.8+2.8*g;
    }
    for (let m = 0; m < 3; m++) {
      const al=alphaOfQ(QS[m]), ca=Math.cos(al), sa=Math.sin(al), sh=SHELL[m], ring=S.rings[m];
      for(let i=0;i<=NV;i++) {
        const th=TAU*i/NV, ct=Math.cos(th), st=Math.sin(th), o=i*7;
        const x=ca*w[0]+sa*(ct*u1[0]+st*u2[0]), y=ca*w[1]+sa*(ct*u1[1]+st*u2[1]), z=ca*w[2]+sa*(ct*u1[2]+st*u2[2]);
        const r=radius(x,y,z);
        ring[o]=r*x; ring[o+1]=r*y; ring[o+2]=r*z;
        ring.set(sh.col,o+3); ring[o+6]=resolve*1.34;
      }
    }
    // beads: focus, steering, aperture handle
    let o = NR * 8;
    const g = Math.exp(-Math.pow(dT / 0.07, 2));
    p[o]=p[o+1]=p[o+2]=0; p.set(P.COLORS.sky,o+3); p[o+6]=1.58+.82*g; p[o+7]=9+10*g;
    o += 8;
    p[o] = 0.85 * w[0]; p[o + 1] = 0.85 * w[1]; p[o + 2] = 0.85 * w[2];
    p[o + 3] = 0.169; p[o + 4] = 0.910; p[o + 5] = 0.788; p[o + 6] = 1; p[o + 7] = 12;
    o += 8;
    const a3 = alphaOfQ(3), c3 = Math.cos(a3), s3 = Math.sin(a3);
    p[o] = 0.85 * (c3 * w[0] + s3 * u1[0]); p[o + 1] = 0.85 * (c3 * w[1] + s3 * u1[1]); p[o + 2] = 0.85 * (c3 * w[2] + s3 * u1[2]);
    p[o + 3] = 1; p[o + 4] = 0.31; p[o + 5] = 0.659; p[o + 6] = 1; p[o + 7] = 8;
    S.cache = key();
  }

  const wTmp = new Float64Array(3);
  function steerTip(az, el) {
    omegaOf(az, el, wTmp);
    return project(S.view,0.85*wTmp[0],0.85*wTmp[1],0.85*wTmp[2]);
  }

  function amp(n, ell, w, dT, out) {
    const wn = dot(CAP, 3 * (n - 1), w);
    let re = 0, im = 0;
    for (let k = 0; k < 2; k++) {
      const rho = k === 0 ? N - n : N + n, e = Math.exp(-ell * rho * (1 - wn)), ph = rho * dT;
      re += e * Math.cos(ph); im -= e * Math.sin(ph);
    }
    out.re = .064 * re; out.im = .064 * im;
    return out;
  }
  const ampTmp = { re: 0, im: 0 };

  P.registerPlate({
    id: 'kakeya', title: 'The Imaginary Searchlight', subtitle: 'Imaginary light-ray translation filters directions into a Gaussian cone.', accent: 'pink',
    date: '2026-10-26', lab: 'OPENAI', system: 'openai/math F079', status: 'Formalisation posted · preprint',
    paperTitle: 'Local smoothing for the Euclidean wave equation',
    paperUrl: 'https://github.com/openai/math/tree/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026',
    paramMin: T_MIN, paramMax: T_MAX, paramDefault: T_MIN, paramLabel: 'T',
    rulerTicks: [1.0, 1.25, 1.5, 1.75, 2.0].map(v => ({
      pos: v - 1,
      label: v === 1.5 ? '1.5 (FOCUS)' : String(v),
      major: v === 1 || v === 1.5 || v === 2
    })),
    detents: [0.5],

    init(PP) {
      S.P = PP;
      const nv = (NU + 1) * (NV + 1);
      S.shells = [0, 1, 2].map(() => new Float32Array(nv * 13));
      S.idx = PP.gfx.buildGridIndices(NU, NV);
      S.rays = new Float32Array(NR * 4 * 7);
      S.rings=[0,1,2].map(()=>new Float32Array((NV+1)*7));
      const edgeIdx=G.buildGridIndices(NV,facets);
      for(let i=0;i<6;i++) lips.push(rolledEdge(NV,edgeIdx));
      S.pts = new Float32Array((NR + 3) * 8);
      S.spec = { c: new Float32Array(11), s: new Float32Array(11), accent: 'pink',
        voices:[tone('coherence',REF),tone('focal octave',8*F0)], air:{ q:0, gain:0 } };
      this.reset();
    },
    reset() {
      S.drag = null;
      film.reset();
    },
    film, step: film.step,
    setParam(v) { S.T = clamp(v, T_MIN, T_MAX); film.take(); },
    getParam() { return S.T; },

    onPointerDown(x, y) {
      if (S.cache !== key()) rebuild();
      const v = camera(), w = S.w;
      const st = project(v,0.85*w[0],0.85*w[1],0.85*w[2]);
      const a3 = alphaOfQ(3), c3 = Math.cos(a3), s3 = Math.sin(a3), u1 = S.u1;
      const rm = project(v,0.85 * (c3 * w[0] + s3 * u1[0]), 0.85 * (c3 * w[1] + s3 * u1[1]), 0.85 * (c3 * w[2] + s3 * u1[2]));
      const ds = Math.hypot(st.cssX - x, st.cssY - y), dr = Math.hypot(rm.cssX - x, rm.cssY - y);
      if (ds <= 30 && ds <= dr) { S.drag = 'steer'; S.gx = st.cssX - x; S.gy = st.cssY - y; return true; }
      if (dr <= 30) { S.drag = 'ell'; return true; }
      return false;
    },
    onPointerMove(x, y, dx, dy) {
      if (S.drag === 'ell') {
        S.ell = clamp(S.ell * Math.exp(-dy * 0.01), ELL_MIN, ELL_MAX);
      } else if (S.drag === 'steer') {
        const e = 1e-3;
        const p0 = steerTip(S.az, S.el), pa = steerTip(S.az + e, S.el), pe = steerTip(S.az, S.el + e);
        const j11 = (pa.cssX - p0.cssX) / e, j21 = (pa.cssY - p0.cssY) / e;
        const j12 = (pe.cssX - p0.cssX) / e, j22 = (pe.cssY - p0.cssY) / e;
        const det = j11 * j22 - j12 * j21;
        if (Math.abs(det) < 1e-3) return;
        const ex = x + S.gx - p0.cssX, ey = y + S.gy - p0.cssY;
        const daz = (j22 * ex - j12 * ey) / det, del = (-j21 * ex + j11 * ey) / det;
        S.az += clamp(daz, -0.35, 0.35);
        S.el = clamp(S.el + clamp(del, -0.35, 0.35), -1.4, 1.4);
      }
    },
    onOrbit(dx, dy) {
      S.userYaw += dx * 0.006;
      S.userPitch = clamp(S.userPitch + dy * 0.006, -1.3, 1.3);
    },
    onPointerUp() { S.drag = null; },

    renderGL(PP, now) {
      const gfx = PP.gfx;
      if (S.cache !== key()) rebuild();
      const base = camera();
      const n = NU * NV * 6;
      base.material = MATERIAL.cone; base.time = now;
      for (let m = 2; m >= 0; m--) {
        base.energy = SHELL[m].energy;
        gfx.drawSilkMesh(S.shells[m], S.idx, n, base);
      }
      base.material=MATERIAL.tube; base.section=2; base.energy=1.14;
      for(const lip of lips) lip.draw(base);
      gfx.drawLines(flutes.a,flutes.n,'LINES',base);
      gfx.drawLines(S.rays, NR * 4, 'LINES', base);
      gfx.drawPoints(mist,MIST,base);
      const dT = S.T - 1.5, w = S.w;
      if (dT !== 0) {
        const resolve=sm(Math.abs(dT)/.062), size=jewelScale();
        base.material=MATERIAL.sphere; base.energy=.93*resolve; base.section=S.ell*N;
        gfx.drawSilkMesh(sphere,S.idx,n,base);
        base.energy=.56*resolve;
        gfx.drawSilkMesh(lining,S.idx,n,base);
        cuts.clear();
        for(let m=0;m<3;m++) {
          const ring=S.rings[m], weight=sm(Math.abs(dT)*Math.sin(alphaOfQ(QS[m]))/.11);
          gfx.drawLines(ring,NV+1,'LINE_STRIP',base);
          for(let j=0;j<NV;j++) {
            const k=7*j, flash=(.5+.5*Math.cos(TAU*(j*7/NV-now*.25+m/3)))**12;
            cuts.add(ring[k],ring[k+1],ring[k+2],SHELL[m].col,weight*(.22+1.6*flash),size*(2+4*flash));
          }
        }
        gfx.drawPoints(cuts.a,cuts.n,base);
      }
      focalStar(base,dT);
      gfx.drawPoints(S.pts, NR + 3, base);
      const r = radius(w[0],w[1],w[2]);
      const pr = project(base,r*w[0],r*w[1],r*w[2],S.front);
      gfx.drawTetherNDC(pr.ndcX, pr.ndcY, PP.COLORS.pink, 0.55);
    },
    drawOverlayExtra(d) {
      const dt=S.T-1.5, focus=S.T>=1.47 && S.T<=1.53;
      d.caption('G(ν) = exp(−lN(1 − ω·ν)), N = 48',
        focus ? (dt ? 'At T = 1.500 · Im A_n = 0 · constructive focus'
                    : 'T = 1.500 · Im A_n = 0 · constructive focus')
        : dt<0 ? 'Incoming wave · the cone damps off-axis ν'
               : 'T > 1.5 · the wavefront emerges inverted',
        focus ? foam : muted,sm(Math.abs(Math.abs(dt)-.03)/.025));
      // G runs horizontally; the ordinate is angle from the steering axis.
      const x=d.x, width=d.small ? 14 : 24;
      // Keep room below the three gain levels even on wide, short stages.
      const room=d.bottom-d.top-2*d.step, span=Math.min(.32*d.w,.72*room);
      const top=Math.min(Math.max(.29*d.w,d.top),d.top+room-span);
      const reach=Math.max(24*DEG,alphaOfQ(3)*1.12);
      const half=alphaHalf(), y=top+span*half/reach;
      d.line(x,top,x,top+span,muted);
      d.label('G = 1',x+8,top,ink);
      const c=d.ctx;
      c.strokeStyle=ice; c.globalAlpha=.83*d.opacity;
      c.beginPath(); c.moveTo(x-width,top);
      for(let i=1;i<=48;i++) {
        const u=i/48, g=Math.exp(-S.ell*N*(1-Math.cos(u*reach)));
        c.lineTo(x-width*g,top+span*u);
      }
      c.stroke();
      for(let i=0;i<3;i++) {
        const h=top+span*alphaOfQ(QS[i])/reach;
        d.line(x-width*Math.exp(-QS[i]),h,x+4,h,hues[i],.88);
        d.tick(h,hues[i]);
        d.row(h,levels[i],hues[i]);
      }
      d.flush();
      d.line(x-width/2,y,x,y,ink,1);
      d.label('α₁/₂ ≈ '+(half/DEG).toFixed(1)+'°',d.right,d.small ? d.bottom : top+span+d.step,ice,1,true);
      if(!d.small) {
        const p=d.at(S.view,S.pts,(NR+1)*8);
        d.row(p.cssY-36,'ω',mint,p,1,'steering axis');
        d.row(S.front.cssY+38,'X = (T−1.5)ν',ice,S.front,1,'shell sample');
        d.flush(d.left+83,46);
      }
    },
    getSeedU() { return S.T - T_MIN; },

    getSpectrum() {
      const k = key();
      if (S.specKey !== k) {
        const { c, s } = S.spec;
        const dT = S.T - 1.5, w = omegaOf(S.az, S.el, S.w);
        let re=0, im=0, mass=0;
        for (let n = 1; n <= 10; n++) {
          amp(n, S.ell, w, dT, ampTmp);
          c[n] = ampTmp.re; s[n] = ampTmp.im;
          re += ampTmp.re; im += ampTmp.im; mass += Math.hypot(ampTmp.re,ampTmp.im);
        }
        const coherence = S.spec.coherence = Math.hypot(re,im)/mass, transmission = meanG();
        S.spec.voices[0].c = .32*transmission*coherence**4;
        S.spec.voices[1].c = .24*transmission*bank(dT,0,.002);
        S.spec.air.q = 1/alphaHalf();
        S.spec.air.gain = .06*transmission;
        limitSpectrum(S.spec);
        S.specKey = k;
      }
      return S.spec;
    },
    getReadout(compact) {
      omegaOf(S.az, S.el, S.w);
      const ah = alphaHalf() * 180 / Math.PI, dT = S.T - 1.5, mg = meanG();
      const time = S.T.toFixed(3), tapeCur = 'T=' + time;
      return {
        head: compact ? 'U(T) = exp(−iT|D|) · n = 3 · pᶜ = 3' : 'U(T) = exp(−iT|D|) · n = 3 · p_c = 3',
        prod: 'l = ' + S.ell.toFixed(2) + ' · Ḡ ≈ ' + mg.toFixed(2) + ' · α₁/₂ ≈ ' + ah.toFixed(1) + '°',
        tapePre: 'l=' + S.ell.toFixed(2) + ' · ',
        tapeCur,
        tapePost: ' · ΔT=' + (dT >= 0 ? '+' : '') + dT.toFixed(3),
        markCh: ('l=' + S.ell.toFixed(2) + ' · ').length - 0.25,
        coordName: (Math.abs(dT) < 0.03 ? 'FOCAL WAIST · ' : 'WAVEFRONT ') + tapeCur,
        ariaLabel: 'The Imaginary Searchlight. Time T ' + time + ', ell ' + S.ell.toFixed(2) + ', half-maximum cone angle ' + ah.toFixed(1) + ' degrees.'
      };
    },
    getNotesHTML() {
      return '<p>The half-wave propagator U(T) = e<sup>−iT|D|</sup> is run for T ∈ [1, 2] in n = 3 dimensions, where the critical exponent is p<sub>c</sub> = 2n/(n−1) = 3. The plate follows the imaginary-translation directional filter from <em>Local smoothing for the Euclidean wave equation</em> (OpenAI Family 079, Oct 25, 2026; <code>sections/introduction.tex</code>, §1.3): a frequency with direction ν passes with weight</p>' +
        '<p class="mono">G(ν) = exp(−l N (1 − ω·ν)), N = 48</p>' +
        '<p>so light travelling nearly along the steering axis ω survives and other directions are damped into a Gaussian cone of half-maximum angle α<sub>½</sub> = arccos(1 − ln 2/(lN)). Drag the mint bead to steer ω on the sphere, and the pink rim handle vertically to change l.</p>' +
        '<p>The three silk double-cones are the directional level sets G = e<sup>−q</sup> for q = 0.5, 1.5, 3. They are <strong>not</strong> the paper’s higher-dimensional (W, Q) fiber ellipsoid. The 96 faint rays are Fibonacci-sphere directions weighted by G(ν). The 6,912 mist tracers sample the forward cap through q = 4 with weight G. At a fixed aperture each follows the unit group velocity ν of |D|: X = (ΔT + b)ν, ΔT = T − 1.5. Fixed offsets b sample a train concentrated near the crest b = 0. Steering and aperture changes resample the directions. Bright grains mark the carrier crests N(r − ΔT) = 2πk along signed radius r. They flare near the central crest, at crossings of the rippled relief and at the focal waist, fading at the edge of the stage. These highlights illustrate propagation, not measured intensity; rewinding T reverses the flow. The moving shell is a relief map of the same plane waves as the sound, not a change to their speed. At X = ΔT ν, ΔT = T − 1.5, multiply each term below by exp(iρ X·ν_n). Let H be the real sum divided by the sum of term magnitudes. The signed radius is ΔT [1 + 0.6 x²(3 − 2x) H], x = min(1, |ΔT|/0.14). Rings trace the three forward directions’ cuts. The entire relief contracts to a point at 1.5 and emerges inverted.</p>' +
        '<p>Sound: harmonics n = 1..10 of 110 Hz, with ten fixed directions ν<sub>n</sub> in a forward cap (radius α<sub>½</sub> at l = 2.40) and the paired frequencies ρ = 48 ± n:</p>' +
        '<p class="mono">A<sub>n</sub> = 0.064 Σ<sub>ρ∈{48−n, 48+n}</sub> e<sup>−lρ(1−ω·ν<sub>n</sub>)</sup> e<sup>−iρ(T−1.5)</sup></p>' +
        '<p>At T = 1.5 every imaginary part is zero. The ten tonal crests align, though air still ripples across the live trace. Away from focus each pair interferes. Let C = |Σ A_n| / Σ |A_n| and Ḡ be the mean of G on the ten directions. A 55 Hz cosine with weight 0.32 Ḡ C⁴ brings out alignment without making a nearly dark cap loud. Air is white noise through a 1760 Hz bandpass with Q = 1/α<sub>½</sub> (angle in radians), softly bounded and scaled by 0.06 Ḡ. This is a sound design for the aperture, not an acoustic model of the tracers.</p>' +
        '<p>At the waist a cosine one octave below the mist (880 Hz) answers the first plate’s ζ bell. Its weight is 0.24 Ḡ max(0, 1 − ((T − 1.5)/0.002)²)³, strongest at exact focus.</p>' +
        '<p>Status (released Oct 26, 2026; manuscript dated Oct 25): formalisation posted / preprint awaiting independent peer review. This is a finite illustration of directional filtering and wave focusing; no local-smoothing or Kakeya bound is numerically proven here. Related research data: <a href="https://github.com/openai/math/blob/main/history.md#october-26-2026" target="_blank" rel="noopener">openai/math history.md</a>, Family 079.</p>';
    },
    getDebugMetrics() {
      omegaOf(S.az, S.el, S.w);
      let fi = 0;
      for (let n = 1; n <= 10; n++) { amp(n, S.ell, S.w, 0, ampTmp); fi = Math.max(fi, Math.abs(ampTmp.im)); }
      return {
        T: S.T, ell: S.ell, alphaHalfDeg: alphaHalf() * 180 / Math.PI, meanG: meanG(),
        axialRadius: radius(...S.w), transverseRadius: radius(...S.u1),
        focusImMax: fi, coherenceAtFocus: 1, az: S.az, el: S.el, ...film.metrics()
      };
    }
  });
}

/* ───────── Plates 03–05 (Families 383 and 382) ───────── */
{
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const signed = (k) => (k >= 0 ? '+' + k : '−' + Math.abs(k));

  /* ═════════════════════════ Plate 03 · The Three Marks ═════════════════════════ */
  {
    const canes=new LineBuf(6500), jewels=new PtBuf(3000);
    const ringRadii=new Float64Array(3), canePoint={}, previous={};
    const NU = 200, NV = 40, RING_SC = 0.48;
    const SQ = Math.SQRT1_2;
    const MARKS = [[1, 0], [0, 1], [SQ, -SQ]];
    const ROLE = [3, 1, 2];
    const RGB = [[0.27, 0.80, 1.00], [1.00, 0.31, 0.66], [0.17, 0.91, 0.79]];

    /* Exact extremal family 1 + (3^(2^j) − 1) = 3^(2^j), j = 1..5. */
    function factorSmall(n, out) {
      let m = n;
      for (let p = 2; p * p <= m; p++) while (m % p === 0) { out.set(p, (out.get(p) || 0) + 1); m /= p; }
      if (m > 1) out.set(m, (out.get(m) || 0) + 1);
    }
    function bigGcd(x, y) { while (y) { const t = x % y; x = y; y = t; } return x; }
    const FAM = [], primeTones = new Map(), excess = tone('multiplicity',REF);
    let all5Valid = true;
    for (let j = 1; j <= 5; j++) {
      const e = 2 ** j;
      const bf = new Map();
      factorSmall(2, bf);
      for (let k = 0; k < j; k++) factorSmall(3 ** (2 ** k) + 1, bf);
      const a = 1n, b = 3n ** BigInt(e) - 1n, c = 3n ** BigInt(e);
      let prodB = 1n, radB = 1n;
      for (const [p, v] of bf) { prodB *= BigInt(p) ** BigInt(v); radB *= BigInt(p); }
      const rad = radB * 3n;
      const ratio = Number(c) / Number(rad);
      const lower = Math.pow(2, j + 1) / 3;
      const ok = a + b === c && bigGcd(a, b) === 1n && prodB === b && 3n*c >= BigInt(2*e)*rad;
      if (!ok) all5Valid = false;
      const bp = [...bf.entries()].sort((x, y) => x[0] - y[0]);
      const cp = [[3, e]];
      const abc = [...bp, ...cp].sort((x, y) => x[0] - y[0]);
      const logB = Math.log(Number(b)), logRadB = Math.log(Number(radB));
      // 2 already sits on the fundamental. Every other prime gets one key,
      // shared between all family members in which it occurs.
      const voices = [excess];
      for (const [p] of abc) if (p!==2) {
        if (!primeTones.has(p)) primeTones.set(p,tone('p='+p,foldHz(p)));
        voices.push(primeTones.get(p));
      }
      const powers='⁰¹²³⁴⁵⁶⁷⁸⁹';
      const factors=bp.map(([p,v])=>p+(v===1 ? '' : powers[v]));
      const power='3'+String(e).split('').map(n=>powers[n]).join('');
      const summary=factors.length>4 ? factors.slice(0,4).join('·')+'·…' : factors.join('·');
      FAM.push({ j, e, bStr: b.toString(), cStr: c.toString(), radStr: rad.toString(), ratio, lower, ok, bp, cp, abc, logB, logRadB, voices,
        full:logB+e*Math.log(3), radical:logRadB+Math.log(3), summary,
        bLabel:'b = '+power+'−1', cLabel:'c = '+power });
    }

    const S = {
      P: null, j: 3, mu: 0, userYaw: 0, userPitch: 0, drag: false,
      rings: [], idx: null, sheaths: [], strips: [], pts: new Float32Array(3 * 8),
      evR: null, evRad: 0, evRole: 0,
      spec: { c: new Float32Array(11), s: new Float32Array(11), accent: 'mint' }, specKey: ''
    };
    const fam = () => FAM[S.j - 1];
    const film = makeFilm(S, 12.5, 3.9, 8.1,
      ['I · FULL WEIGHT', 'II · COLLAPSE', 'III · RE-INFLATE'], ['mu'],
      -44, 2, .13, 4, [[.28,2.2],[2.67,2.55],[5.35,2.85],[8.98,2.75],[11.24,2.15]], t => {
        const skim = rush(t,.91,.91), crane = rush(t,2.84,1.22);
        const strip = rush(t,5.4,1.18), bloom = rush(t,9.21,1.11), back = rush(t,11.28,1.22);
        S.mu = strip-bloom;
        const ph = TAU*t/12.5;
        S.theta = PI/4 + .455*Math.sin(2*ph);
        S.beta = PI/2 + .88*Math.sin(ph);
        S.turn = ph;
        S.pitch = DEG*(-18-25*skim+90*crane-73*strip+32*rush(t,7.27,1.73)+32*bloom-56*back);
        S.roll = DEG*(7+19*bank(t,.86,.86)-31*bank(t,2.71,1.26)+20*bank(t,5.28,1.11)
                     -13*S.mu-28*bank(t,9.33,1.34)+19*bank(t,11.38,1.12));
        S.zoom = .51+.19*(skim-crane)+.30*S.mu+.13*bank(t,10.76,1.63);
        S.lens = .18+.09*(skim-crane)+.12*S.mu-.06*(bloom-back);
        S.energy = .97+.15*S.mu+.10*bank(t,9.45,1.1);
        S.lead = .08*(skim-crane)-.06*(bloom-back);
      });

    // U = [c, b; -conj(b), c], b = exp(iβ) sin θ. Rephase each
    // fibre so its second coordinate is real. Its projection is a circle
    // of radius R/|U₁|, displaced along the in-plane perpendicular by
    // |U₂| radii. Uniform circle angles avoid bunching near the pole.
    function buildRing(m) {
      const r = S.rings[m], {C,N,B} = r, st = S.strips[m];
      const [u,v] = MARKS[m], c = Math.cos(S.theta), s = Math.sin(S.theta);
      const br = s*Math.cos(S.beta), bi = s*Math.sin(S.beta);
      const ur = c*u+br*v, ui = bi*v, vr = c*v-br*u, vi = bi*u;
      const a = Math.hypot(ur,ui), b = Math.hypot(vr,vi);
      const ex = (ur*vr+ui*vi)/b, ey = (ui*vr-ur*vi)/b;
      const fx = -ey/a, fy = ex/a;
      r.radius = RING_SC/a;
      r.x = r.radius*b*fx; r.y = r.radius*b*fy;
      for (let i=0; i<=NU; i++) {
        const angle = TAU*i/NU, co = Math.cos(angle), si = Math.sin(angle);
        const k = i*3, l = i*7;
        N[k] = ex*co+fx*si; N[k+1] = ey*co+fy*si; N[k+2] = b*co;
        B[k] = fy*b; B[k+1] = -fx*b; B[k+2] = -a;
        st[l] = C[k] = r.x+r.radius*N[k];
        st[l+1] = C[k+1] = r.y+r.radius*N[k+1];
        st[l+2] = C[k+2] = r.radius*N[k+2];
      }
    }
    function thickness() {
      return mix(.24,.047,S.mu)/Math.sqrt(fam().e*Math.log(3));
    }

    function evalSheath(u, v, o) {
      const r=S.evR, i=Math.round(u*NU)*3, a=TAU*v;
      const flute=Math.cos(8*a+TAU*2*u);
      const R=S.evRad*(S.inner ? .965+.035*flute : 1);
      const ca=Math.cos(a)*R, sa=Math.sin(a)*R;
      o.x = r.C[i] + ca * r.N[i] + sa * r.B[i];
      o.y = r.C[i + 1] + ca * r.N[i + 1] + sa * r.B[i + 1];
      o.z = r.C[i + 2] + ca * r.N[i + 2] + sa * r.B[i + 2];
      o.alpha=.78+.22*flute; o.role=S.evRole;
    }
    function sheath(gfx, m, radius, energy, opts, turns) {
      let shell = S.sheaths[S.layer];
      if (!shell) shell = S.sheaths[S.layer] = { verts:new Float32Array((NU+1)*(NV+1)*13) };
      S.layer++;
      const inner=turns<0;
      if(shell.m!==m || shell.radius!==radius || shell.turn!==S.turn || shell.inner!==inner) {
        shell.inner=S.inner=inner;
        shell.m=m; shell.radius=radius; shell.turn=S.turn;
        S.evR = S.rings[m]; S.evRad = radius; S.evRole = ROLE[m];
        gfx.fillGridVerts(NU, NV, evalSheath, shell.verts, true, true);
      }
      opts.energy = energy; opts.section = turns;
      gfx.drawSilkMesh(shell.verts, S.idx, NU * NV * 6, opts);
    }
    // The transported circle frame is periodic, so each integer helix closes.
    function caneAt(r,u,angle,radius,out) {
      const f=fract(u)*NU, i=Math.floor(f), k=3*i;
      const co=radius*Math.cos(angle), si=radius*Math.sin(angle);
      const a=mix(r.N[k],r.N[k+3],f-i), b=mix(r.N[k+1],r.N[k+4],f-i), c=mix(r.N[k+2],r.N[k+5],f-i);
      out.x=r.x+(r.radius+co)*a+si*r.B[0];
      out.y=r.y+(r.radius+co)*b+si*r.B[1];
      out.z=(r.radius+co)*c+si*r.B[2];
    }
    function cane(m,radius,turns,phase,light) {
      const r=S.rings[m], n=Math.max(NU,24*Math.abs(turns));
      const col=turns>=0 ? RGB[m] : m===1 ? P.COLORS.floss : P.COLORS.foam;
      for(let i=0;i<=n;i++) {
        const u=i/n, angle=TAU*u*turns+phase;
        caneAt(r,u,angle,radius,canePoint);
        const {x,y,z}=canePoint;
        if(i) canes.seg(previous.x,previous.y,previous.z,x,y,z,col,light*(.7+.3*Math.cos(angle)));
        previous.x=x; previous.y=y; previous.z=z;
      }
    }
    // Split the outer circumference by the same log masses as the sheath.
    // Each prime keeps its first division; the v-1 others shrink to zero.
    function primeCuts(m, start, logP, count, total) {
      const r=S.rings[m], radius=ringRadii[m], phase=S.turn/TAU;
      const col=m===1 ? P.COLORS.floss : P.COLORS.foam;
      for(let k=0;k<count;k++) {
        const weight=k ? (1-S.mu)**2 : 1;
        if(!weight) break;
        const u=phase+(start+k*(1-S.mu)*logP)/total;
        caneAt(r,u,0,radius,canePoint);
        caneAt(r,u,0,k ? radius*.64 : 0,previous);
        canes.seg(previous.x,previous.y,previous.z,canePoint.x,canePoint.y,canePoint.z,col,1.75*weight);
        jewels.add(canePoint.x,canePoint.y,canePoint.z,col,(k ? 1.46 : 2.14)*weight,(k ? 7 : 11)*jewelScale());
        // One transverse collar remains per prime, even at full truncation.
        if(!k) {
          for(let j=1;j<=24;j++) {
            const x=canePoint.x, y=canePoint.y, z=canePoint.z;
            caneAt(r,u,TAU*j/24,radius,canePoint);
            canes.seg(x,y,z,canePoint.x,canePoint.y,canePoint.z,RGB[m],1.25+.73*S.mu);
          }
        }
      }
    }
    function multiplicity(m,copies) {
      if(S.mu===1) return;
      const size=jewelScale(), r=S.rings[m], dir=m===1 ? 1 : -1;
      // Exactly one travelling train for each removed copy of 2 or 3.
      for(let k=0;k<copies;k++) {
        const seed=fract(k*.61803398875), peel=sm((S.mu-.24*seed)/.76);
        const phase=k/copies+dir*S.turn/TAU;
        for(let j=0;j<64;j++) {
          const tail=j/64, grain=fract(j*.75487766+k*.31);
          const u=phase-dir*tail*.145, angle=TAU*(seed+dir*3*u+.13*grain)+2*S.turn;
          const radius=ringRadii[m]+.009+grain*.037+peel*(.095+.075*grain);
          caneAt(r,u,angle,radius,canePoint);
          const al=(1-peel)*(1-tail)**2*Math.min(1,3/Math.sqrt(copies));
          jewels.add(canePoint.x,canePoint.y,canePoint.z,RGB[m],al*(j ? .8+grain : 2.1),size*(j ? 2.9+2.3*grain : 9));
        }
      }
    }
    // Each fibre pierces the disk of its neighbour exactly once. Solve its
    // plane equation on the circle; the other root lies outside the disk.
    function linkGlint(m) {
      const r=S.rings[m], d=S.rings[(m+1)%3], b=d.B;
      const a=r.N[0]*b[0]+r.N[1]*b[1]+r.N[2]*b[2];
      const k=3*NU/4, c=r.N[k]*b[0]+r.N[k+1]*b[1]+r.N[k+2]*b[2];
      const offset=(d.x-r.x)*b[0]+(d.y-r.y)*b[1];
      const angle=Math.acos(clamp(offset/(r.radius*Math.hypot(a,c)),-1,1));
      for(let sign=-1;sign<=1;sign+=2) {
        const u=(Math.atan2(c,a)+sign*angle)/TAU;
        caneAt(r,u,0,0,canePoint);
        if(Math.hypot(canePoint.x-d.x,canePoint.y-d.y,canePoint.z)>d.radius) continue;
        caneAt(r,u,2*S.turn,ringRadii[m],canePoint);
        jewels.add(canePoint.x,canePoint.y,canePoint.z,RGB[m],1.74+.22*Math.sin(3*S.turn+m),12*jewelScale());
        break;
      }
    }
    function ringAt(m, u) {
      const r = S.rings[m], f = (u - Math.floor(u)) * NU, i = Math.floor(f) % NU, t = f - Math.floor(f);
      const a = i * 3, b = (i + 1) * 3;
      return [r.C[a] + (r.C[b] - r.C[a]) * t, r.C[a + 1] + (r.C[b + 1] - r.C[a + 1]) * t, r.C[a + 2] + (r.C[b + 2] - r.C[a + 2]) * t];
    }
    function logWeight() {
      const F=fam();
      return mix(F.full,F.radical,S.mu);
    }

    P.registerPlate({
      id: 'abc', title: 'The Three Marks',
      subtitle: 'Three marked points of XY(X+Y), and the extremal family 1 + (3^(2^j) − 1) = 3^(2^j).',
      date: '2026-12-12', lab: 'OPENAI', system: 'openai/math F383', status: 'Lean checked · preprint',
      paperTitle: 'The abc conjecture',
      paperUrl: 'https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026',
      accent: 'mint', discrete: true,
      paramMin: 1, paramMax: 5, paramDefault: 3, paramLabel: 'j',
      rulerTicks: [1, 2, 3, 4, 5].map((j) => ({ pos: (j - 1) / 4, label: String(j), major: j % 2 === 1 })),
      detents: [0, 0.25, 0.5, 0.75, 1],

      init(PP) {
        S.P = PP;
        for (let m = 0; m < 3; m++) {
          const n = 3*(NU+1);
          S.rings.push({ C:new Float64Array(n), N:new Float64Array(n), B:new Float64Array(n) });
          const st = new Float32Array((NU + 1) * 7);
          for (let i = 0; i <= NU; i++) {
            const o = i * 7;
            st[o + 3] = RGB[m][0]; st[o + 4] = RGB[m][1]; st[o + 5] = RGB[m][2]; st[o + 6] = m === 0 ? 0.65 : 0.42;
          }
          S.strips.push(st);
        }
        S.idx = PP.gfx.buildGridIndices(NU, NV);
        this.reset();
      },
      reset() {
        S.j = 3; S.drag = false;
        film.reset();
      },
      film, step: film.step,
      setParam(v) { S.j = clamp(Math.round(v), 1, 5); },
      getParam() { return S.j; },
      getSeedU() { return (S.j - 1) / 4; },

      onPointerDown(x, y, W, H) {
        const cx = W / 2, cy = H * 0.46;
        let hit = Math.hypot(x - cx, y - cy) <= 80;
        if (!hit && S.view) {
          for (let m = 0; m < 3 && !hit; m++) {
            for (let i = 0; i < NU; i += 2) {
              const q = project(S.view,S.rings[m].C[i*3],S.rings[m].C[i*3+1],S.rings[m].C[i*3+2]);
              if (Math.hypot(q.cssX - x, q.cssY - y) <= 36) { hit = true; break; }
            }
          }
        }
        if (hit) S.drag = true;
        return hit;
      },
      onPointerMove(x, y, dx, dy, W, H) {
        if (!S.drag) return;
        S.mu = clamp(S.mu + dy / (H * 0.45), 0, 1);
      },
      onPointerUp() { S.drag = false; },
      onOrbit(dx, dy) {
        S.userYaw += dx * 0.006;
        S.userPitch = clamp(S.userPitch + dy * 0.006, -0.5, 0.5);
      },

      renderGL(PP, now) {
        const gfx = PP.gfx, F = fam();
        let x=0, y=0, total=0;
        for (let m=0;m<3;m++) {
          if (S.builtTurn!==S.turn) buildRing(m);
          const r=S.rings[m], weight=r.radius**4;
          x+=weight*r.x; y+=weight*r.y; total+=weight;
        }
        S.builtTurn=S.turn;
        const scale=thickness();
        const o = aim(S,S.zoom,S.lead+x/total,y/total,0,.105+.42*S.lead);
        o.top=1/(1-156/G.cssH-o.cyNdc);
        for (let m=0;m<3;m++) {
          const c = S.rings[m].C;
          const r = m===0 ? .031 : scale*Math.sqrt(m===1 ? mix(F.logB,F.logRadB,S.mu) : mix(F.e,1,S.mu)*Math.log(3));
          ringRadii[m]=r;
          const pad=m ? (.03+.17*sm(S.mu))*(1-sm((S.mu-.8)/.2)) : 0;
          for(let i=0;i<NU*3;i+=3) fit(o,c[i],c[i+1],c[i+2],r+pad);
        }
        S.layer = 0;
        o.material = MATERIAL.tube; o.time = 16*S.turn/TAU;
        canes.clear(); jewels.clear();
        sheath(gfx,0,.023,.56,o,-1);
        sheath(gfx,0,.031,1.46,o,1);
        for(let j=0;j<4;j++) cane(0,.031,0,j*PI/2,1.02);
        // b (pink) and c (mint): nested prime sheaths, cumulative area ∝ Σ[(1−μ)v+μ]log p
        for(let m=1;m<3;m++) {
          let A=0, Rprev=0;
          // A power sheath contributes two crossings per wall. Compensate
          // for the stacked inner reflections before they bleach the link.
          const list=m===1 ? F.bp : F.cp, gain=(.59+.55*S.mu)/Math.pow(list.length,.76);
          const totalLog=m===1 ? mix(F.logB,F.logRadB,S.mu) : mix(F.e,1,S.mu)*Math.log(3);
          for(const [p,v] of list) {
            const logP=Math.log(p);
            primeCuts(m,A,logP,v,totalLog);
            A+=((1-S.mu)*v+S.mu)*logP;
            const R=scale*Math.sqrt(A), turns=1+Math.floor(Math.log2(p));
            const inside=mix(Rprev,R,.63), phase=TAU*fract(logP)+S.turn;
            sheath(gfx,m,inside,.52*gain,o,-turns);
            sheath(gfx,m,R,gain,o,turns);
            cane(m,inside,-turns,-phase,1.25*gain);
            cane(m,R,turns,phase,2.28*gain);
            Rprev=R;
          }
        }
        multiplicity(1,F.bp[0][1]-1); multiplicity(2,F.e-1);
        for(let m=0;m<3;m++) linkGlint(m);
        gfx.drawLines(canes.a,canes.n,'LINES',o);
        gfx.drawPoints(jewels.a,jewels.n,o);
        for (let m = 0; m < 3; m++) gfx.drawLines(S.strips[m], NU + 1, 'LINE_STRIP', o);
        // contact nodes ride their rings once per loop
        const q = S.pts, ph = film.progress;
        let cNode = null;
        for (let m = 0; m < 3; m++) {
          const pos = ringAt(m, ph + m / 3), k = m * 8;
          q[k] = pos[0]; q[k + 1] = pos[1]; q[k + 2] = pos[2];
          const big = m === 2;
          q[k + 3] = big ? 1 : RGB[m][0]; q[k + 4] = big ? 1 : RGB[m][1]; q[k + 5] = big ? 1 : RGB[m][2]; q[k + 6] = 1; q[k + 7] = big ? 12 : 8;
          if (big) cNode = pos;
        }
        gfx.drawPoints(q, 3, o);
        const pr = project(o,cNode[0],cNode[1],cNode[2],draft.point);
        gfx.drawTetherNDC(pr.ndcX, pr.ndcY, PP.COLORS.mint, 0.55);
      },
      drawOverlayExtra(d) {
        const F=fam(), mu=S.mu, weight=logWeight();
        d.caption('1 + (3^(2ʲ) − 1) = 3^(2ʲ) · c/rad(abc) ≥ 2ʲ⁺¹/3',
          mu===0 ? 'μ = 0 · full prime powers swell the sheaths'
          : mu===1 ? 'μ = 1 · radical core · each prime counted once'
          : '0 < μ < 1 · blend away the repeated 2s and 3s',
          mu===0 ? floss : mu===1 ? foam : muted,mu===0 || mu===1 ? 1 : sm(Math.min(mu,1-mu)/.14));
        if(d.small) d.x-=11;
        const x=d.x, bottom=Math.min(d.bottom,.68*d.w), span=bottom-.25*d.w;
        const top=bottom-span, rad=bottom-span*F.radical/F.full, y=bottom-span*weight/F.full;
        d.line(x,top,x,bottom,muted);
        d.tick(top,pink); d.tick(rad,mint); d.tick(bottom,muted);
        d.label('0',x+8,bottom,muted);
        d.row(top,d.small ? 'log abc' : 'log(abc)',floss);
        if(mu!==1) d.interval(y,rad);
        d.tick(y,ink,8);
        d.row(y,'≈'+weight.toFixed(2),ink);
        d.row(rad,d.small ? 'log rad' : 'log rad(abc)',foam);
        d.flush();
        d.label('Excess = (1−μ) Σ[p|abc] (v_p−1) log p',d.left,33+2*d.step,mint);
        if(!d.small) {
          for(let i=0;i<3;i++) {
            const p=d.at(S.view,S.pts,i*8);
            d.row(Math.max(88,p.cssY+(i-1)*32),i===0 ? 'a = 1' : i===1 ? F.bLabel : F.cLabel,
              i===0 ? sky : i===1 ? pink : mint,p,1,i===0 ? 'no primes' : i===1 ? F.summary : '');
          }
          d.flush(d.left+77,42);
        }
      },

      getSpectrum() {
        const key = S.j + ':' + S.mu + ':' + S.turn;
        if (key === S.specKey) return S.spec;
        S.specKey = key;
        const F=fam(), {c,s}=S.spec;
        const a = 2*S.theta, b = 2*S.beta;
        const rad = F.logRadB + Math.log(3);
        const extra2 = (F.bp[0][1]-1)*Math.LN2, extra3 = (F.e-1)*Math.log(3);
        const high = (1-S.mu)*(extra2+extra3);
        const gain = TONAL/(rad+high);
        S.spec.voices = F.voices;
        excess.c = .36*gain*high;
        c[1] = gain*Math.LN2*Math.cos(a); s[1] = gain*Math.LN2*Math.sin(a);
        for (let i=1; i<F.abc.length; i++) {
          const p = F.abc[i][0];
          F.voices[i].c = gain*Math.log(p)*(p===3 ? .72 : 1);
        }
        const tint = .28*gain*Math.log(3);
        c[2] = tint*Math.cos(b); s[2] = tint*Math.sin(b);
        // Two counter-rotating eight-tooth combs carry the repeated copies.
        const weight = .64*gain*(1-S.mu)/8;
        for (let n=3; n<=10; n++) {
          const x = n*S.turn;
          c[n] = weight*(extra2-extra3)*Math.sin(x);
          s[n] = weight*(extra2+extra3)*Math.cos(x);
        }
        limitSpectrum(S.spec);
        return S.spec;
      },

      getReadout(compact) {
        const F = fam();
        const head = F.j === 5 && compact ? '1 + (3³²−1) = 3³²' : '1 + ' + F.bStr + ' = ' + F.cStr;
        const prod = 'rad = ' + F.radStr + ' · c/rad ≈ ' + F.ratio.toFixed(4) + ' ≥ ' + Math.pow(2, F.j + 1) + '/3';
        const pre = 'j=' + F.j + ' · ';
        return {
          head, prod, tapePre: pre, tapeCur: 'μ=' + S.mu.toFixed(2),
          tapePost: ' · log weight ≈ ' + logWeight().toFixed(2),
          markCh: pre.length - 0.25,
          coordName: '1 + (3^' + F.e + '−1) = 3^' + F.e,
          ariaLabel: 'The Three Marks. j equals ' + F.j + ': 1 plus ' + F.bStr + ' equals ' + F.cStr + '. Radical ' + F.radStr + ', c over radical ' + F.ratio.toFixed(4) + ', at least ' + Math.pow(2, F.j + 1) + ' thirds. Multiplicity blend mu ' + S.mu.toFixed(2) + '.'
        };
      },
      getNotesHTML() {
        return '<p>Source: <em>The abc conjecture</em>, OpenAI Family 383, lines 158–206. For j = 1…5 the page computes, in exact integer arithmetic at load, a = 1, b = 3<sup>2<sup>j</sup></sup> − 1 and c = 3<sup>2<sup>j</sup></sup>, using the algebraic factorisation 3<sup>2<sup>j</sup></sup> − 1 = 2 · ∏<sub>k&lt;j</sub> (3<sup>2<sup>k</sup></sup> + 1). It checks a + b = c, gcd(a, b) = 1, b = ∏ p<sup>v<sub>p</sub></sup>, and the family bound c / rad(abc) ≥ 2<sup>j+1</sup>/3. At j = 3: 1 + 6560 = 6561, 6560 = 2<sup>5</sup> · 5 · 41, rad(abc) = 1230, and c / rad ≈ 5.3341 ≥ 16/3 ≈ 5.3333.</p>' +
          '<p>Three rings. Take the three marked points of the binary form XY(X+Y) on the projective line: 0, −1, ∞ in X/Y (0, 1, ∞ after a sign change). Multiply (1,0), (0,1) and (1,−1)/√2 by the SU(2) matrix [cos θ, b; −conj(b), cos θ], b = e<sup>iβ</sup>sin θ. Over one reel φ = 0…2π, θ = π/4 + 0.455 sin(2φ), β = π/2 + 0.88 sin φ. Project the phase circles stereographically from Im V = 1. Each first coordinate U stays nonzero, so the circles have finite radii 0.48/|U| and pairwise linking number one. This Hopf link is a geometric picture of the three marked points, not a computation about them.</p>' +
          '<p>Around the pink ring (b) and the mint ring (c) every distinct prime p dividing the entry gets a luminous core sheath plus an outer multiplicity shell. The cumulative cross-section of the sheaths at a mark is proportional to Σ<sub>p | x</sub> [(1 − μ) v<sub>p</sub>(x) + μ] log p. With A equal to that sum, the outer radius is (0.24 − 0.193μ) √(A / log c). The two skins wind in opposite senses with 1 + ⌊log₂ p⌋ turns in their helical light pattern. The sky ring (a = 1) has no prime divisors, so it is drawn as an empty sky thread with a fixed glass rim. The drag or the loop moves μ: only μ = 0 (ordinary multiplicity, log(abc)) and μ = 1 (truncated count N<sub>Q</sub><sup>(1)</sup>, log rad(abc)) are exact endpoints; values between are a visual blend, and j is never interpolated.</p>' +
          '<p>A correction the manuscript makes: the projective height of the pair is h(a : b) = log max(a, b), not log c. The paper gives h(P) ≥ log c − log 2 for the point P.</p>' +
          '<p>Sound: each distinct prime has weight log p and pitch 110 p / 2<sup>⌊log₂ p⌋</sup> Hz. Starting with 2 and 3, successive steps add 5; 41; 17 and 193; then 21523361. Listen for 193 beating against 3 at 0.859375 Hz. The 2 tone has phase 2θ; 3 puts 72% at 165 Hz and 28% at 220 Hz with phase 2β. Other prime tones are cosines. Only 2 and 3 repeat. Each sends 36% of (1 − μ)(v_p − 1) log p to a 55 Hz cosine and the rest evenly to harmonics 3…10 at phase π/2 − nφ for 2 or π/2 + nφ for 3. Multiply all by 0.84 divided by the blended log weight. At μ = 1 the bass and combs fall away; every distinct prime stays.</p>' +
          '<p class="mono">1 + (3<sup>2<sup>j</sup></sup> − 1) = 3<sup>2<sup>j</sup></sup><br>c / rad(abc) ≥ 2<sup>j+1</sup> / 3<br>h(a : b) = log max(a, b)</p>' +
          '<p>Status, Dec 15, 2026: the <a href="https://math.mit.edu/~drew/abc/" target="_blank" rel="noopener">MIT abc audit</a> reports all four challenges passed after OpenAI adjusted an auxiliary instance in the fourth challenge file. The proofs were unchanged. Unrefereed preprint: <a href="https://github.com/openai/math" target="_blank" rel="noopener">openai/math</a>, Family 383.</p>';
      },
      getDebugMetrics() {
        const F = fam();
        return {
          j: F.j, a: 1, bStr: F.bStr, cStr: F.cStr, radStr: F.radStr, ratio: F.ratio,
          lowerBound: F.lower, boundHolds: F.ok, all5Valid,
          mu: S.mu, radii: S.rings.map(r=>r.radius), mintRadius: thickness()*Math.sqrt(mix(F.e,1,S.mu)*Math.log(3)), ...film.metrics()
        };
      }
    });
  }

  /* ═════════════════════════ Plate 04 · Five Paths, One Period ═════════════════════════ */
  {
    const NU=256, NV=36, NS=NU;
    const rims=[], cups=[], waveDust=new PtBuf(2700);
    const R1=.34*Math.log(2), ringSteps=128, cupSteps=40;
    const hp=new Float64Array(3), p0=new Float64Array(3);
    let ringIdx, cupIdx;
    const PATHS = [
      { name: '1',       expName: 'e',   re: 1,                        im: 0,       expVal: Math.E,                    defK:  2, role: 3, rgb: [0.27, 0.80, 1.00] },
      { name: 'iπ',      expName: '−1',  re: 0,                        im: Math.PI, expVal: -1,                        defK:  1, role: 1, rgb: [1.00, 0.31, 0.66] },
      { name: 'π',       expName: 'e^π', re: Math.PI,                  im: 0,       expVal: Math.exp(Math.PI),         defK: -1, role: 2, rgb: [0.17, 0.91, 0.79] },
      { name: 'log π',   expName: 'π',   re: Math.log(Math.PI),        im: 0,       expVal: Math.PI,                   defK: -2, role: 4, rgb: [0.71, 0.90, 1.00] },
      { name: 'e·log π', expName: 'π^e', re: Math.E * Math.log(Math.PI), im: 0,     expVal: Math.pow(Math.PI, Math.E), defK:  1, role: 5, rgb: [1.00, 0.70, 0.83] }
    ];
    const SUB = ['₁', '₂', '₃', '₄', '₅'];
    const hues=[sky,pink,mint,ice,floss];
    const floors=['−2','−1','0','+1','+2'];
    const turns=floors.map(k=>k==='0' ? k : k+' × 2πi');
    const compactTurns=floors.map(k=>k==='0' ? k : k+'×2πi');
    const endpoints=PATHS.map(p=>[p.expName,...floors.map(k=>p.expName+' · k='+k)]);
    const destinations=endpoints.map(names=>names.map(name=>'→ '+name));
    const compactWindings=PATHS.map(p=>floors.map(k=>p.expName+' k='+k));
    // Corollary 1.2 lists constants, not five transcendental endpoints.
    const constants = [Math.E, PI, Math.exp(PI), Math.log(PI), Math.pow(PI,Math.E)];
    const voices = constants.map((x,j)=>tone(['e','π','e^π','log π','π^e'][j],foldHz(x,220),.32*(j-2),true));
    const landings = [.25,1,.75,0,.5]; // increasing folded pitch
    const { sky:SKY, mint:MINT } = P.COLORS;

    const S = {
      P: null, s: 0, sel: 4, ks: PATHS.map((p) => p.defK), userYaw: 0, userPitch: 0,
      drag: -1, dragY0: 0, dragK0: 0, idx: null, verts: null,
      lines: new LineBuf(6144), pts: new Float32Array(16 * 8),
      cj: 0, builtK: [], stagger: 0,
      spec: { c: new Float32Array(11), s: new Float32Array(11), accent: 'sky', voices }, specKey: ''
    };

    const tip = j => S.s + S.stagger*(j-2)*.44*S.s*(1-S.s);
    function logRadius(j,t) {
      const base=t*PATHS[j].re;
      if (t===0 || t===1) return base;
      return base + 1.08*Math.sin(PI*t)*Math.sin(TAU*(1.5*t-4*S.cycle+j/5));
    }
    const rad = (j,t) => .34*Math.log1p(Math.exp(logRadius(j,t)));
    const ang = (j,t,k=S.ks[j]) => t*(PATHS[j].im + TAU*k);
    const hgt = a => S.pitchHeight*a/TAU;
    function lifted(j, tau, out) {
      const a = ang(j, tau), R = rad(j, tau);
      out[0] = R * Math.cos(a); out[1] = hgt(a); out[2] = R * Math.sin(a);
      return out;
    }
    // The outer seam v=0 is the exact lift. The inner seam curls inwards
    // and rejoins it at both ends, even on a zero-winding radial path.
    let angle, ca, sa, radius, width, slope;
    function evalPetal(u,v,o) {
      if(v===0) {
        angle=ang(S.cj,u); ca=Math.cos(angle); sa=Math.sin(angle);
        radius=rad(S.cj,u); width=(.045+.31*radius)*Math.sin(PI*u);
        slope=.32*Math.cos(TAU*u);
      }
      const arch=Math.sin(PI*v), flute=Math.cos(TAU*(6*v+.65*u));
      const r=radius-v*width;
      o.x=r*ca; o.z=r*sa;
      o.y=hgt(angle)+width*((.44+.042*flute)*arch+slope*v);
      o.role=PATHS[S.cj].role; o.alpha=.79+.21*flute;
    }
    function seamWidth(grid,i,u) { return .005+.007*Math.sin(PI*u); }
    function baseGlass(n,R,w,role) {
      const mesh=new Float32Array((n+1)*(facets+1)*13);
      G.fillGridVerts(n,facets,(u,v,o)=>{
        const a=TAU*u, r=R+w*Math.cos(TAU*v);
        o.x=r*Math.cos(a); o.z=r*Math.sin(a); o.y=w*Math.sin(TAU*v);
        o.role=role; o.alpha=.82+.18*Math.cos(12*a);
      },mesh,true,true);
      return mesh;
    }
    function integrationWave(j,head,pulse) {
      const grid=S.verts[j], stride=13*(NV+1), size=jewelScale();
      const path=PATHS[j], turns=Math.abs(ang(j,1))/TAU;
      const n=Math.round((pulse ? 224 : 88)*(1+.5*turns));
      // Parameterise the wake in lift time, not projected distance. In
      // plan each whole turn still has its own train, even at crossings.
      for(let i=0;i<n;i++) {
        const grain=fract(i*.61803399), tail=(i+.5)/n;
        const t=head-tail*(pulse ? .49 : .24);
        if(t<=0) break;
        const q=t*NU, row=Math.floor(q), f=q-row;
        const lane=Math.round(NV*grain**2*(.25+.75*tail));
        const a=row*stride+lane*13, b=a+stride;
        const shine=(.5+.5*Math.cos(TAU*(grain+4*t-8*S.cycle)))**6;
        const al=(1-tail)*sm(t*18)*(pulse ? S.flash : .66);
        waveDust.add(mix(grid[a],grid[b],f),mix(grid[a+1],grid[b+1],f),mix(grid[a+2],grid[b+2],f),
          path.rgb,al*(.56+1.96*shine),size*(2.8+4.6*shine));
      }
    }
    /* exact harmonic pair of path j at (s, k) */
    function amps(j, s, k, out) {
      const mag = Math.exp(logRadius(j,s)), b = mag / (1 + mag);
      // Reduce whole turns before trig, not after rounding sin(2πk) to Float32.
      const turns = s * k;
      const a = s * PATHS[j].im + TAU * (turns - Math.round(turns));
      const x = Math.cos(a), y = Math.abs(a) === PI ? 0 : Math.sin(a);
      const lift = 1 + .25 * k * Math.sin(PI * Math.min(s, 1-s));
      out[0] = .36 * b * lift * x; out[1] = .36 * b * lift * y;
      out[2] = .18 * b * (1 - x); out[3] = -.18 * b * y;
    }
    const pair = new Float64Array(4);
    const film = makeFilm(S, 13, 4.7, 8.65,
      ['I · UNFURL', 'II · ONE PERIOD', 'III · HELICOID'], ['s','stagger'],
      -72, 1, .14, 4.25, [[.23,2.05],[1.92,1.85],[3.74,1.9],[5.88,2.6],[9.47,2.55],[11.64,2.05]], t => {
        const bud = rush(t,.65,.65), lift = rush(t,1.98,1.09), tips = rush(t,3.62,1.08);
        const plan = rush(t,5.74,.89), dive = rush(t,9.58,.93);
        const fold = rush(t,11.46,1.54);
        S.cycle=t/13;
        S.pitchHeight=.42+.16*Math.sin(TAU*3*S.cycle);
        S.stagger=1-tips;
        S.s = .18*bud+.36*lift+.46*tips - (.38*dive+.62*fold) + .26*bank(t,10.65,.81);
        S.pulse=sm((t-6.64)/1.71);
        S.flash=sm((t-6.25)/.36)-sm((t-8.35)/.3);
        // Only a true orthographic plan makes lifts and shadows coincide.
        S.pitch = DEG*(-24+58*bud-54*lift+25*tips+85*plan-105*dive-9*fold);
        S.roll = DEG*(14-39*bank(t,1.27,1.27)+13*bank(t,3,1.23)-14*plan
                     -28*bank(t,5.7,.93)+24*bank(t,9.59,.94)+14*fold);
        S.zoom = 1.04-.43*tips+.34*(plan-dive)+.43*fold;
        S.lens = .27*(bud-lift)+.13*(lift-tips)+.24*(dive-fold);
        S.energy = .99+.1*(plan-dive)+.1*(1-S.s);
        S.track = 1-plan+dive;
        // In plan, screen rotation is yaw + roll. Cancel rail drift until
        // every integration light has landed on its fixed planar endpoint.
        S.roll += (1-S.track)*(154*DEG-S.yaw);
      });

    P.registerPlate({
      id: 'schanuel', title: 'Five Paths, One Period',
      orthographic: true,
      subtitle: 'Five lifts to e, −1, e^π, π and π^e. One turn adds 2πi.',
      date: '2026-12-12', lab: 'OPENAI', system: 'openai/math F382', status: 'Lean checked · preprint',
      paperTitle: 'Schanuel’s conjecture',
      paperUrl: 'https://github.com/openai/math/tree/main/preprints/Schanuels-conjecture-December-11-2026',
      accent: 'sky',
      paramMin: 0, paramMax: 1, paramDefault: 0, paramLabel: 's',
      rulerTicks: [0, 0.25, 0.5, 0.75, 1].map((p) => ({ pos: p, label: p === 0 ? '0' : p === 1 ? '1' : String(p), major: p === 0 || p === 0.5 || p === 1 })),
      detents: [0, 0.25, 0.5, 0.75, 1],

      init(PP) {
        S.P = PP;
        S.idx = PP.gfx.buildGridIndices(NU, NV);
        S.verts = PATHS.map(() => new Float32Array((NU + 1) * (NV + 1) * 13));
        const edgeIdx=G.buildGridIndices(NU,facets);
        ringIdx=G.buildGridIndices(ringSteps,facets); cupIdx=G.buildGridIndices(cupSteps,facets);
        S.unit=baseGlass(ringSteps,R1,.012,2);
        for(let j=0;j<5;j++) {
          rims.push(rolledEdge(NU,edgeIdx));
          cups.push(baseGlass(cupSteps,.029+.006*j,.006,PATHS[j].role));
        }
        this.reset();
      },
      reset() {
        S.sel = 4; S.drag = -1;
        for (let j = 0; j < PATHS.length; j++) S.ks[j] = PATHS[j].defK;
        film.reset();
      },
      film, step: film.step,
      setParam(v) {
        S.s = clamp(v, 0, 1);
        S.stagger = 0;
        film.take();
      },
      getParam() { return S.s; },
      getSeedU() { return S.s; },

      onPointerDown(x, y) {
        if (!S.view) return false;
        const h = [0, 0, 0];
        let bi = -1, bd = 28;
        for (let j = 0; j < 5; j++) {
          lifted(j, tip(j), h);
          const q = project(S.view,h[0],h[1],h[2]);
          const d = Math.hypot(q.cssX - x, q.cssY - y);
          if (d <= bd) { bd = d; bi = j; }
        }
        if (bi < 0) return false;
        S.sel = bi; S.drag = bi; S.dragY0 = y; S.dragK0 = S.ks[bi];
        return true;
      },
      onPointerMove(x, y) {
        if (S.drag < 0) return;
        S.ks[S.drag] = clamp(S.dragK0 - Math.round((y - S.dragY0) / 48), -2, 2);
      },
      onPointerUp() { S.drag = -1; },
      onOrbit(dx, dy) {
        S.userYaw += dx * 0.006;
        S.userPitch = clamp(S.userPitch + dy * 0.006, -0.5, 0.5);
      },

      renderGL(PP, now) {
        const gfx = PP.gfx, pulse = S.s===1 && S.flash>0;
        waveDust.clear();
        // Track the rising outer spiral independently of the picked bead;
        // changing selection must not pull the whole stage under the pointer.
        lifted(4,tip(4),hp);
        const o = aim(S,S.zoom,.16+.26*S.track*hp[0],.23*S.track*hp[1],.25*S.track*hp[2],
                      .075-.065*S.track*hp[1],false,24);
        o.material = MATERIAL.petal; o.time = now;
        // Ease into a fixed plan scale; the outer shadows must not pump.
        o.scale=mix(.56,o.scale,S.track);
        fit(o,rad(2,1),0,0);
        // Keep the projected period axis inside the same optical bounds.
        // The −1 endpoint adds a half turn above its integer winding.
        fit(o,0,Math.max(2,S.ks[1]+.5)*S.pitchHeight,0);
        fit(o,0,-2*S.pitchHeight,0);
        for (let j=0;j<5;j++) {
          if (S.builtCycle!==S.cycle || S.builtK[j] !== S.ks[j]) {
            S.cj=j; S.builtK[j]=S.ks[j];
            gfx.fillGridVerts(NU,NV,evalPetal,S.verts[j],false,false);
            rims[j].fill(S.verts[j],0,NV+1,seamWidth);
          }
          // Fit the curled strips and the plane below them, also after
          // winding edits. Every vertical drop lies between these bounds.
          const a = S.verts[j];
          for (let i=0;i<a.length;i+=13) fit(o,a[i],a[i+1],a[i+2]);
          for(let i=0;i<a.length;i+=13*(NV+1)) fit(o,a[i],0,a[i+2],.06);
        }
        S.builtCycle=S.cycle;
        for (let j=0;j<5;j++) {
          o.section=pulse ? -1-S.pulse : tip(j);
          const pale=j>=3;
          o.energy=(j===S.sel ? .88 : .79)*(pale ? .67 : 1);
          gfx.drawSilkMesh(S.verts[j],S.idx,NU*NV*6,o);
          o.energy=pale ? .38 : .56; rims[j].draw(o);
          integrationWave(j,pulse ? S.pulse : tip(j),pulse);
        }
        const L = S.lines; L.clear();
        for (let j = 0; j < 5; j++) {
          const blade=S.verts[j], stride=NV+1, traced=Math.floor(tip(j)*NU);
          // At zero the five tips coincide. Expose the empty ruled hems
          // as construction lines, fading them as the actual silk fills.
          if(S.s<.26) {
            const light=1-sm(S.s/.26), color=PATHS[j].rgb;
            hairline(L,blade,traced*stride,stride,NU-traced,color,.82*light);
            hairline(L,blade,traced*stride+NV,stride,NU-traced,color,.54*light);
            for(let i=16;i<NU;i+=16) if(i>traced) hairline(L,blade,i*stride,1,NV,color,.32*light);
          }
          for(let i=8;i<=traced;i+=8) hairline(L,blade,i*stride,1,NV,PATHS[j].rgb,.68);
          for(let v=6;v<=NV;v+=6) hairline(L,blade,v,stride,traced,PATHS[j].rgb,v===NV ? .92 : .38);
          const rgb = PATHS[j].rgb, sel = j === S.sel;
          // k = 0 sky reference
          let px = rad(j, 0), py = 0, pz = 0;
          for (let i = 1; i <= NS; i++) {
            const t = i / NS, a = ang(j, t, 0), R = rad(j, t);
            const x = R * Math.cos(a), y = hgt(a), z = R * Math.sin(a);
            L.seg(px, py, pz, x, y, z, SKY, 0.26);
            px = x; py = y; pz = z;
          }
          // lifted filament + base shadow up to s
          const s = tip(j), n = Math.max(1, Math.ceil(NS * s));
          lifted(j, 0, p0);
          let sx = p0[0], sz = p0[2];
          for (let i = 1; i <= n; i++) {
            const t = s * i / n;
            lifted(j, t, hp);
            L.seg(p0[0], p0[1], p0[2], hp[0], hp[1], hp[2], rgb, sel ? 1.65 : 1.15);
            L.seg(sx, 0, sz, hp[0], 0, hp[2], rgb, 0.22);
            p0[0] = hp[0]; p0[1] = hp[1]; p0[2] = hp[2]; sx = hp[0]; sz = hp[2];
          }
          // vertical drop filament
          lifted(j, s, hp);
          L.seg(hp[0], hp[1], hp[2], hp[0], 0, hp[2], rgb, sel ? 1.85 : 1.38);
          // Only completed paths share an endpoint across windings. Count
          // from Im(z), not the floor: the unwound iπ path lands half a turn up.
          if(sel && s===1 && S.ks[j]) {
            const base=hgt(PATHS[j].im), step=Math.sign(S.ks[j])*S.pitchHeight;
            const m=o.rotMat, light=sm(Math.abs(m[4])/.32);
            for(let k=0;k<=Math.abs(S.ks[j]);k++) {
              const y=base+k*step, dx=.036*m[0], dz=.036*m[6];
              L.seg(hp[0]-dx,y,hp[2]-dz,hp[0]+dx,y,hp[2]+dz,rgb,1.94*light);
              if(k) L.seg(hp[0],y-step,hp[2],hp[0],y,hp[2],rgb,.86*light);
            }
          }
        }
        // mint unit-period circle |γ| = 1
        o.material=MATERIAL.tube; o.section=3; o.energy=1.26;
        gfx.drawSilkMesh(S.unit,ringIdx,ringIdx.length,o);
        gfx.drawPoints(waveDust.a,waveDust.n,o);
        for (let i = 0; i < NS; i++) {
          const a0 = TAU * i / NS, a1 = TAU * (i + 1) / NS;
          L.seg(R1 * Math.cos(a0), 0, R1 * Math.sin(a0), R1 * Math.cos(a1), 0, R1 * Math.sin(a1), MINT, 1.72);
        }
        gfx.drawLines(L.a, L.n, 'LINES', o);

        // beads
        const q = S.pts;
        for (let j = 0; j < 5; j++) {
          lifted(j, tip(j), hp);
          const rgb = PATHS[j].rgb, sel = j === S.sel, k = j * 8, k2 = (5 + j) * 8;
          q[k] = hp[0]; q[k + 1] = hp[1]; q[k + 2] = hp[2];
          q[k + 3] = sel ? 1 : rgb[0]; q[k + 4] = sel ? 1 : rgb[1]; q[k + 5] = sel ? 1 : rgb[2]; q[k + 6] = 1; q[k + 7] = sel ? 12 : 7.5;
          q[k2] = hp[0]; q[k2 + 1] = 0; q[k2 + 2] = hp[2];
          q.set(rgb,k2+3); q[k2+6]=1.65; q[k2+7]=jewelScale()*(10+(pulse ? 6*S.flash*sm((S.pulse-.94)/.06) : 0));
          const x=o.center[0], z=o.center[2];
          o.center[0]=x-hp[0]; o.center[2]=z-hp[2]; o.energy=.84*sm(tip(j)/.12);
          gfx.drawSilkMesh(cups[j],cupIdx,cupIdx.length,o);
          o.center[0]=x; o.center[2]=z;
          if (pulse) {
            lifted(j,S.pulse,hp);
            const b=88+k;
            q[b]=hp[0]; q[b+1]=hp[1]; q[b+2]=hp[2]; q.set(rgb,b+3);
            q[b+6]=2.04*S.flash*sm(S.pulse/.07); q[b+7]=17*jewelScale();
          }
        }
        q[80] = 0; q[81] = 0; q[82] = 0; q[83] = 1; q[84] = 1; q[85] = 1; q[86] = 0.7; q[87] = 6;
        gfx.drawPoints(q, pulse ? 16 : 11, o);

        lifted(S.sel, tip(S.sel), hp);
        const pr = project(o,hp[0],hp[1],hp[2],draft.point);
        gfx.drawTetherNDC(pr.ndcX, pr.ndcY, PP.COLORS.sky, 0.55);
      },
      drawOverlayExtra(d) {
        const v=S.view, done=S.s===1, plan=1-sm(Math.abs(v.rotMat[4])/.32);
        d.caption(d.small ? 'γⱼ(τ)=exp[τ(zⱼ+2πikⱼ)+B] · ∫[γⱼ]du/u=zⱼ+2πikⱼ'
          : 'γⱼ(τ) = exp[τ(zⱼ + 2πikⱼ) + B] · ∫[γⱼ] du/u = zⱼ + 2πikⱼ',
          done ? (d.small ? 's=1 · lift +2πikⱼ · exp(zⱼ) stays fixed' : 's = 1 · +2πik shifts the lift · exp(zⱼ) stays fixed')
          : film.act===3 ? 'Whole 2πi turns fold back onto one period'
          : d.small ? 'Five lifts from 1 · B returns to 0 · ∫dB=0' : 'Five lifts from 1 · B returns to zero, so ∫dB = 0',
          done ? foam : muted,done ? 1 : sm((1-S.s)/.08));
        if(d.small) d.x-=5;
        const x=d.x, alpha=d.opacity;
        if(plan<1) {
          d.opacity=alpha*(1-plan);
          const top=project(v,0,Math.max(2*S.pitchHeight,S.pts[9]),0,d.point).cssY;
          const base=project(v,0,-2*S.pitchHeight,0,d.point).cssY;
          d.line(x,top,x,base,muted);
          for(let k=-2;k<=2;k++) {
            const y=project(v,0,k*S.pitchHeight,0,d.point).cssY;
            d.tick(y,k ? muted : ink);
            d.row(y,(d.small ? compactTurns : turns)[k+2],k ? muted : ink);
          }
          d.flush();
          // Tick the actual unwrapped argument, including the half turn of iπ.
          for(let j=0;j<5;j++) {
            const y=project(v,0,S.pts[j*8+1],0,d.point).cssY;
            const a=x-5-j*3;
            d.line(a,y,a+3,y,hues[j],1);
            d.line(a,y-2,a,y+2,hues[j],1);
          }
          d.opacity=alpha;
        }
        for(let j=0;j<5;j++) {
          const sel=j===S.sel;
          if(!sel && d.small && !plan) continue;
          const p=d.at(v,S.pts,j*8);
          const str=d.small && sel ? compactWindings[j][S.ks[j]+2]
            : (done ? endpoints : destinations)[j][sel ? S.ks[j]+3 : 0];
          const fade=sel ? 1 : .87*(d.small ? plan : sm(S.s/.22));
          if(!fade) continue;
          d.row(p.cssY,str,sel ? ink : hues[j],p,fade);
        }
        d.flush(d.left+(d.small ? 65 : 85),d.small ? 25 : 40);
      },

      getSpectrum() {
        const key = S.cycle + ':' + S.s + ':' + S.stagger + ':' + S.ks.join(',');
        if (key === S.specKey) return S.spec;
        S.specKey = key;
        const { c, s } = S.spec;
        for (let j = 0; j < 5; j++) {
          amps(j, tip(j), S.ks[j], pair);
          // In plan view the travelling light changes only radial intensity.
          // Its unwrapped angle must never retune the finished chord.
          let bell = .72;
          if (S.s===1 && S.flash>0) {
            const r = Math.exp(logRadius(j,S.pulse));
            const boost = 1+.42*S.flash*r/(1+r);
            for (let i=0; i<4; i++) pair[i]*=boost;
            bell *= 1+3*S.flash*bank(S.pulse,landings[j],.24);
          }
          voices[j].c = bell*pair[0]; voices[j].s = bell*pair[1];
          c[2 * j + 1] = pair[0]; s[2 * j + 1] = pair[1]; c[2 * j + 2] = pair[2]; s[2 * j + 2] = pair[3];
        }
        limitSpectrum(S.spec);
        return S.spec;
      },

      getReadout() {
        const p = PATHS[S.sel], k = S.ks[S.sel];
        const t = tip(S.sel), imW = ang(S.sel,t);
        const sub = SUB[S.sel];
        const head = 'γ' + sub + '(τ) = exp[τ(' + p.name + ' + 2πik) + B]';
        const prod = p.expVal < 0
          ? 'γ' + sub + '(1) = −1 · k = ' + (k === 0 ? '0' : signed(k))
          : 'γ' + sub + '(1) = ' + p.expName + ' ≈ ' + p.expVal.toFixed(4) + ' · k = ' + signed(k);
        const pre = 'k=' + signed(k) + ' · ';
        return {
          head, prod, tapePre: pre, tapeCur: 's=' + S.s.toFixed(2),
          tapePost: ' · τ=' + t.toFixed(2) + ' · ∫du/u ≈ ' + logRadius(S.sel,t).toFixed(2) + (imW >= 0 ? '+' : '−') + Math.abs(imW).toFixed(2) + 'i',
          markCh: pre.length - 0.25,
          coordName: p.name + ' → ' + p.expName + ' · k=' + signed(k),
          ariaLabel: 'Five Paths, One Period. Path ' + (S.sel + 1) + ' of 5, ' + p.name + ' to ' + p.expName + ', winding ' + signed(k) + ', parameter s ' + S.s.toFixed(2) + '. Drag a bead up or down to change its winding.'
        };
      },
      getNotesHTML() {
        return '<p>Source: <em>Schanuel’s conjecture</em>, OpenAI Family 382, Corollary 1.2 and the path integrals of lines 167–252. The five arguments are 1, iπ, π, log π and e·log π; their exponentials are e, −1, e<sup>π</sup>, π and π<sup>e</sup>. Each path is γ<sub>j</sub>(τ) = exp(τ w<sub>j</sub> + B) with w<sub>j</sub> = z<sub>j</sub> + 2πi k<sub>j</sub>, so that ∫<sub>γ<sub>j</sub></sub> du/u = z<sub>j</sub> + 2πi k<sub>j</sub>, and every k<sub>j</sub> ends at the same point exp(z<sub>j</sub>).</p>' +
          '<p>Reading the picture. Follow the outer seam of each petal: radius R = 0.34 · log(1 + |γ|), height (0.42 + 0.16 sin(6πf)) · arg γ / 2π with the argument unwrapped. At reel fraction f the radial breath B = 1.08 sin(πτ) sin[2π(1.5τ − 4f + (j−1)/5)] vanishes at both ends. The exponential never crosses zero, and the added integral of dB is zero. In the opening each tip advances to τ = s + 0.44(j−3)s(1−s)D, with stagger D fading from 1 to 0. In plan view a second light integrates from τ = 0 to 1 on every finished path. The sky reference curves are k = 0; the mint circle is |γ| = 1. Sky, pink, mint, ice and floss mark e, −1, e<sup>π</sup>, π and π<sup>e</sup>. The folded ribbon inside each seam adds width only for visibility. A straight thread drops each bead to its base-plane shadow. At s = 1 the shadow endpoint is exactly the same for every winding k ∈ [−2, 2]: only the lift differs, by whole floors of 2πi. Drag a lifted bead up or down to choose its winding.</p>' +
          '<p>What is exact and what is chosen. The five arguments, the endpoints, the period 2πi and the integral identity are exact. The windings are chosen representatives, and the radial compression log(1 + |γ|) is a graphical device. The plate does not compute transcendence degree, algebraic independence, the 2-adic Galois action, or Kähler differentials (Theorem 1.5).</p>' +
          '<p>Sound: path j uses harmonics 2j − 1 and 2j. With b = |γ|/(1 + |γ|) and a = τ(Im z + 2πk), their weights are 0.36 b [1 + 0.25 k sin(πτ)] e<sup>ia</sup> and 0.18 b (1 − e<sup>ia</sup>). A third voice takes 0.72 times the odd weight, panned by 0.32(j − 3). Its pitch is 220 x / 2<sup>⌊log₂ x⌋</sup> Hz with x = e, π, e<sup>π</sup>, log π, π<sup>e</sup> respectively. These are the five constants of the manuscript’s Corollary 1.2, not five endpoint values: in particular the second endpoint is −1. In Act II each travelling light multiplies its trio by 1 + 0.42 times its fade fraction times b at the light. Only radius enters this accent. At s = 1 whole turns change none of the weights. This illustrates periodicity, not algebraic independence.</p>' +
          '<p>As the integration light travels, the five third voices ring in ascending pitch: log π, e, π<sup>e</sup>, e<sup>π</sup>, π. At progress p, multiply each by 1 + 3 F max(0, 1 − ((p − q)/0.24)²)³, with F the light’s fade fraction and q = 0, ¼, ½, ¾, 1 respectively. The last note lands at the endpoint. All accents precede the common gain limit.</p>' +
          '<p class="mono">γ<sub>j</sub>(τ) = exp[τ(z<sub>j</sub> + 2πi k<sub>j</sub>) + B]<br>∫ du/u = z<sub>j</sub> + 2πi k<sub>j</sub></p>' +
          '<p>Status, Dec 14, 2026: the <a href="https://math.mit.edu/~drew/schanuel/" target="_blank" rel="noopener">MIT Schanuel audit</a> reports all nine challenges passed their individual checks. One separate full replay ran out of memory without a verdict. Formal checking is not journal peer review. Related research data: <a href="https://github.com/openai/math" target="_blank" rel="noopener">openai/math</a>, Family 382.</p>';
      },
      getDebugMetrics() {
        let inv = 0;
        for (let j = 0; j < 5; j++) {
          const R = rad(j, 1);
          const a0 = ang(j, 1, 0);
          for (let k = -2; k <= 2; k++) {
            const a = ang(j, 1, k);
            inv = Math.max(inv, Math.hypot(R * Math.cos(a) - R * Math.cos(a0), R * Math.sin(a) - R * Math.sin(a0)));
          }
        }
        const a = [0, 0, 0, 0];
        let even = 0;
        for (let j = 0; j < 5; j++) {
          if (PATHS[j].im !== 0) continue;
          amps(j, 1, S.ks[j], a);
          even = Math.max(even, Math.hypot(a[2], a[3]));
        }
        amps(1, 1, S.ks[1], a);
        return {
          s: S.s, sel: S.sel, ks: S.ks.slice(), endpointInvErr: inv,
          pitchHeight: S.pitchHeight, pulse: S.pulse, midRadius: rad(2,.5),
          fullTurnEvenCancel: even, halfTurnEvenMag: Math.hypot(a[2], a[3]), ...film.metrics()
        };
      }
    });
  }

  /* ═════════════════════════ Plate 05 · Same Rank, Different Cost ═════════════════════════ */
  {
    const TRI_SC = 1.62, RT = 1 / Math.sqrt(3), H_SC = .073;
    const NU=60, NV=56;
    const bevels=[], foundation=[], borders=[], witnesses=new PtBuf(2048);
    const crownWidth=.013, sailWidth=(grid,i,h)=>.012*sm(h*8);
    const insetSteps=14;
    let baseIdx;
    const V = [0, 1, 2].map((k) => [TRI_SC * RT * Math.cos(TAU * k / 3 + PI / 6), TRI_SC * RT * Math.sin(TAU * k / 3 + PI / 6)]);
    // Hold the support and the cost planes fixed while the weft bows.
    function bow(h) {
      return .18*Math.sin(PI*h)*Math.sin(TAU*(1.5*h-S.shuttle));
    }
    const taper = h => 1-.54*h+bow(h);
    const WHITE = [1, 1, 1], ICE = [0.71, 0.90, 1.00], PINK = [1.00, 0.31, 0.66], FLOSS = [1.00, 0.70, 0.83], FOAM = [0.66, 0.95, 0.87];

    const S = {
      P: null, m: 8, h: 0, voiceMix: 1, userYaw: 0, userPitch: 0,
      drag: false,
      idx: null, panels: [], builtM: 0, panel: 0, zT: 0, zB: 0,
      lines: new LineBuf(1024), pts: new Float32Array(14*8),
      spec: { c: new Float32Array(11), s: new Float32Array(11), accent: 'mint' },
      specM: 0, specJ: 0, specMix: 0
    };
    const film = makeFilm(S, 13.5, 4.1, 8.75,
      ['I · CROWN Y', 'II · CRADLE U', 'III · GAP'], ['h', 'voiceMix'],
      -17, 2, .12, 4, [[.24,2.35],[2.84,2.35],[5.1,2.7],[7.66,1.7],[9.66,2.35],[12.44,2.05]], t => {
        const crown = rush(t,1.08,1.08), climb = rush(t,2.82,1.22);
        const dive = rush(t,5.1,1), level = rush(t,9.66,.91), up = rush(t,12.52,.98);
        S.manualCut=false;
        S.voiceMix = 1-2*dive+level+up;
        const scan = .38*crown+.62*climb-rush(t,4.93,.83)+.48*rush(t,6.38,1.2)+.52*rush(t,7.85,.9)-up;
        S.shuttle=6*t/13.5;
        S.h = mix(1/S.m,1,scan);
        S.pitch = DEG*(18+34*crown-106*dive+54*level+18*up);
        S.roll = DEG*(-12+34*bank(t,1.38,1.38)+12*climb-27*bank(t,5.1,.99)
                     +21*bank(t,7.7,1.05)-12*up);
        S.zoom = .65+.25*crown+.07*dive-.32*level;
        S.lens = .24*(crown-dive)+.29*(dive-rush(t,9.23,.48));
        S.energy = .94+.09*(climb-up)+.08*(level-up);
        S.gauge = rush(t,10.12,.4)-rush(t,12.21,.51);
      });
    const sliceIndex = () => clamp(Math.round(2 ** (S.h * S.m)), 2, 1 << S.m);
    const massTone = tone('first row',REF);
    const costKeys = Array.from({length:6},(_,i)=>{
      const m=i+5, CY=1.5*m, BU=Math.log2(2**m-1)+1.5*Math.log2(3);
      const BUup=Math.ceil(BU*1000)/1000, gapLo=Math.floor((CY-BU)*1000)/1000;
      return { m, d:1<<m, CY, BU, BUup, gapLo,
        bound:'−B_U · P(U) ≤ '+BUup.toFixed(3), cost:'w(Y) = 3/2 log₂ d = '+CY,
        shortCost:'w(Y) = '+CY, shortGap:'≥'+gapLo.toFixed(3), gapLabel:'gap ≥ '+gapLo.toFixed(3),
        comparison:'Same cut rank d · certified gap ≥ '+gapLo.toFixed(3)+' bits',
        voices:[tone('Y',220*2**(CY/12),-.18),tone('U bound',220*2**(BU/12),.18),massTone] };
    });
    function geom() {
      const g=costKeys[S.m-5], j=sliceIndex();
      if(g.j!==j) {
        g.j=j; g.hj=Math.log2(j)/g.m;
        g.cut='j = '+j;
      }
      return g;
    }
    // Each term with e₁ in slot a is pinned at A. The remaining two
    // indices describe the opposite edge, not another copy of the hull.
    function sail(a,u,h,o) {
      const A=V[a], B=V[(a+1)%3], C=V[(a+2)%3], t=h*(.60-bow(h));
      o.x = (1-h)*A[0]+t*((1-u)*B[0]+u*C[0]);
      o.y = (1-h)*A[1]+t*((1-u)*B[1]+u*C[1]);
      o.z = h*S.zB;
      o.role = 1;
    }
    function panel(u,v,o) {
      const k=S.panel%3;
      v*=S.cut;
      const flute=Math.cos(TAU*(9*u+.24*v));
      if(S.panel>=6) {
        sail(k,u,v,o);
        const braid=Math.cos(TAU*(3*u-2*v))*Math.cos(TAU*(3*u+2*v));
        o.alpha=.71+.22*flute+.19*braid;
        return;
      }
      const A=V[k], B=V[(k+1)%3], core=S.panel>=3;
      const relief=Math.sin(PI*u)*Math.sin(PI*v/S.cut);
      const t=taper(v)*(core ? .79+.038*flute : 1-.023*relief*(1-flute));
      o.alpha=.77+.23*flute;
      o.x=t*((1-u)*A[0]+u*B[0]); o.y=t*((1-u)*A[1]+u*B[1]); o.z=v*S.zT;
      o.role=core ? 2 : 3;
    }
    const p={}, q={};
    function triangleFace(k) {
      const A=V[k], B=V[(k+1)%3], face=new Float32Array((NU+1)*(insetSteps+1)*13);
      G.fillGridVerts(NU,insetSteps,(u,v,o)=>{
        const r=1-v;
        o.x=r*mix(A[0],B[0],u); o.y=r*mix(A[1],B[1],u);
        o.z=0; o.role=2;
        o.alpha=.17+.29*Math.abs(2*u-1)**6+.49*r**12;
      },face,false,false);
      return face;
    }
    function weaveWires(L,k,light) {
      for(let wire=0;wire<3;wire++) {
        const phase=TAU*(wire/3-S.shuttle);
        sail(k,.5+.42*Math.sin(phase),0,p);
        for(let i=1;i<=NV;i++) {
          const h=S.cut*i/NV, a=phase+TAU*2*h;
          sail(k,.5+.42*Math.sin(a),h,q);
          L.seg(p.x,p.y,p.z,q.x,q.y,q.z,wire===1 ? FLOSS : PINK,light*(.86+.48*Math.cos(a)));
          p.x=q.x; p.y=q.y; p.z=q.z;
        }
      }
      // Adjacent sails meet when the weights of their two pinned
      // vertices agree: (1-h) = h(.60-bow(h))(1-u).
      let joined=false;
      for(let i=1;i<=NV;i++) {
        const h=S.cut*i/NV, u=1-(1-h)/(h*(.60-bow(h)));
        if(u<0) { joined=false; continue; }
        sail(k,u,h,q);
        if(joined) L.seg(p.x,p.y,p.z,q.x,q.y,q.z,FLOSS,1.73*light);
        p.x=q.x; p.y=q.y; p.z=q.z; joined=true;
      }
    }
    function cutLights(g,y) {
      witnesses.clear();
      const size=jewelScale(), t=taper(g.hj), gain=Math.min(1,13/Math.sqrt(g.j));
      for(let i=0;i<g.j;i++) {
        const a=i%3, A=V[a], B=V[(a+1)%3];
        const phase=fract(i*.618033989+S.shuttle/3), shine=(.5+.5*Math.cos(TAU*(3*phase+i*.19)))**7;
        const u=.5-.5*Math.cos(TAU*phase), r=t*Math.sqrt(fract((i+.5)*.754877666));
        const al=gain*(.48+1.35*shine), w=size*(2.6+3.4*shine);
        witnesses.add(r*mix(A[0],B[0],u),r*mix(A[1],B[1],u),g.hj*S.zT,P.COLORS.mint,al*(.24+.76*y),w);
        sail(a,u,g.hj,p);
        witnesses.add(p.x,p.y,p.z,PINK,al*(1-.76*y),w);
      }
    }
    function crossbar(L,a,h,al) {
      sail(a,0,h,p); sail(a,1,h,q);
      L.seg(p.x,p.y,p.z,q.x,q.y,q.z,FLOSS,al);
    }
    // Reflect the bound, not an inferred value of P(U). Intersect the
    // rendered crown at that height, including its travelling relief.
    function boundSection(L,g,light) {
      const row=NV*g.BU/g.CY, i=Math.floor(row), f=row-i, z=-S.zB;
      for(let a=0;a<3;a++) {
        const mesh=S.panels[a], stride=13*(NV+1);
        let px, py;
        for(let j=0;j<=NU;j++) {
          const b=j*stride+13*i;
          const x=mix(mesh[b],mesh[b+13],f), y=mix(mesh[b+1],mesh[b+14],f);
          if(j) L.seg(px,py,z,x,y,z,FLOSS,1.68*light);
          else {
            let u=x, v=y, w=z;
            for(let k=i+1;k<=NV;k++) {
              const p=13*k;
              L.seg(u,v,w,mesh[p],mesh[p+1],mesh[p+2],FOAM,2.12*light);
              u=mesh[p]; v=mesh[p+1]; w=mesh[p+2];
            }
          }
          px=x; py=y;
        }
      }
    }
    function upperTri(L, h, zCY, c, al) {
      const t = taper(h), z = h * zCY * H_SC;
      for (let k = 0; k < 3; k++) {
        const A = V[k], B = V[(k + 1) % 3];
        L.seg(t * A[0], t * A[1], z, t * B[0], t * B[1], z, c, al);
      }
    }
    P.registerPlate({
      id: 'tensors', title: 'Same Rank, Different Cost',
      orthographic: true,
      subtitle: 'Shared diagonal Y and little Coppersmith–Winograd U on the unit triangle.',
      date: '2026-12-12', lab: 'OPENAI', system: 'openai/math F382', status: 'Preprint · partial Lean',
      paperTitle: 'Arithmetic tensor geometry',
      paperUrl: 'https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026',
      accent: 'mint', discrete: true,
      paramMin: 5, paramMax: 10, paramDefault: 8, paramLabel: 'm',
      rulerTicks: [5, 6, 7, 8, 9, 10].map((m) => ({ pos: (m - 5) / 5, label: String(1 << m), major: m === 5 || m === 8 || m === 10 })),
      detents: [0, 0.2, 0.4, 0.6, 0.8, 1],

      init(PP) {
        S.P = PP;
        S.idx = PP.gfx.buildGridIndices(NU,NV);
        for (let i=0;i<9;i++) S.panels.push(new Float32Array((NU+1)*(NV+1)*13));
        baseIdx=G.buildGridIndices(NU,insetSteps);
        const edgeIdx=G.buildGridIndices(NV,facets), borderIdx=G.buildGridIndices(NU,facets);
        for(let k=0;k<3;k++) {
          const face=triangleFace(k), border=rolledEdge(NU,borderIdx);
          border.fill(face,0,insetSteps+1,.018);
          foundation.push(face); borders.push(border);
        }
        for(let i=0;i<9;i++) bevels.push(rolledEdge(NV,edgeIdx));
        this.reset();
      },
      reset() {
        S.m = 8; S.drag = false;
        film.reset();
      },
      film, step: film.step,
      setParam(v) {
        const m = clamp(Math.round(v), 5, 10);
        if (m !== S.m) { S.m = m; film.take(); }
      },
      getParam() { return S.m; },
      getSeedU() { return (S.m - 5) / 5; },

      onPointerDown(x, y, W) {
        if (Math.abs(x - W / 2) < Math.min(140, W * 0.22)) {
          S.drag = true;
          return true;
        }
        return false;
      },
      onPointerMove(x, y) {
        if (!S.drag || !S.view) return;
        // Invert the projected height, including the banking lens.
        const v = S.view, m = v.rotMat, b = 1-2*y/S.P.gfx.cssH-v.cyNdc;
        const z = v.center[2]+b/(v.scale*(m[7]+b*G.perspective*m[8]));
        S.manualCut=true;
        S.voiceMix = z >= 0 ? 1 : -1;
        S.h = clamp(z/(z >= 0 ? S.zT : S.zB),1/S.m,1);
      },
      onPointerUp() { S.drag = false; },
      onOrbit(dx, dy) {
        S.userYaw += dx * 0.006;
        S.userPitch = clamp(S.userPitch + dy * 0.006, -0.5, 0.5);
      },

      renderGL(PP, now) {
        const gfx = PP.gfx, g = geom();
        if (S.builtM!==g.m || S.cut!==g.hj || S.builtShuttle!==S.shuttle) {
          S.cut=g.hj; S.builtShuttle=S.shuttle;
          S.builtM=g.m; S.zT=g.CY*H_SC; S.zB=-g.BU*H_SC;
          for (let i=0;i<9;i++) {
            S.panel=i;
            gfx.fillGridVerts(NU,NV,panel,S.panels[i],false,false);
            if(i<3) bevels[i].fill(S.panels[i],0,1,crownWidth);
            if(i>=6) {
              bevels[i-3].fill(S.panels[i],0,1,sailWidth);
              bevels[i].fill(S.panels[i],NU*(NV+1),1,sailWidth);
            }
          }
        }
        const follow = .16*S.h*S.voiceMix*(S.voiceMix>0 ? S.zT : -S.zB);
        const o = aim(S,S.zoom,0,0,follow,.075-.25*follow,true,29);
        // Allow a line of type beyond each end of the cost dimension.
        const reserve=1-sm(G.perspective/.12);
        o.top=1/(1-(132+20*reserve)/G.cssH-o.cyNdc);
        o.bottom=1/(-P.WALL_Y_NDC-(76+56*reserve)/G.cssH+o.cyNdc);
        // The extreme generators bound each horizontal section.
        for (let i=0;i<=NV;i++) {
          const h=i/NV, t=taper(h);
          for (let a=0;a<3;a++) {
            fit(o,t*V[a][0],t*V[a][1],h*S.zT);
            for(let j=0;j<=1;j++) {
              sail(a,j,h,p); fit(o,p.x,p.y,p.z);
            }
          }
        }
        o.time = S.shuttle*2;
        const y=(1+S.voiceMix)/2, upper=.22+.78*Math.min(1,2*y), lower=.22+.78*Math.min(1,2-2*y);
        const L=S.lines; L.clear();
        for(let i=0;i<9;i++) {
          const crown=i<6, light=crown ? upper : lower;
          o.material=crown ? MATERIAL.crown : MATERIAL.sail;
          o.energy=(i<3 ? 1.03 : crown ? .48 : 1.21)*light;
          gfx.drawSilkMesh(S.panels[i],S.idx,NU*NV*6,o);
          if(i>=3 && crown) continue;
          for(let j=5;j<NU;j+=5) hairline(L,S.panels[i],j*(NV+1),1,NV,crown ? ICE : PINK,.52*light);
        }
        for(let k=0;k<3;k++) {
          o.material=MATERIAL.glass; o.energy=.57;
          gfx.drawSilkMesh(foundation[k],baseIdx,baseIdx.length,o);
          hairline(L,foundation[k],2,insetSteps+1,NU,FOAM,.96);
          hairline(L,foundation[k],0,1,insetSteps,FOAM,.66);
          o.material=MATERIAL.tube; o.section=2; o.energy=1.18;
          borders[k].draw(o);
          o.energy=upper; bevels[k].draw(o);
          o.energy=lower; bevels[k+3].draw(o); bevels[k+6].draw(o);
          weaveWires(L,k,lower);
        }
        cutLights(g,y);
        gfx.drawPoints(witnesses.a,witnesses.n,o);
        upperTri(L,0,g.CY,FOAM,1.58);
        for(let i=1;i<=g.m;i++) {
          const h=i/g.m;
          upperTri(L,h,g.CY,FOAM,h>g.hj ? .12 : .5);
          for(let a=0;a<3;a++) crossbar(L,a,h,h>g.hj ? .11 : .32);
        }
        upperTri(L,g.hj,g.CY,ICE,2.2);
        if(g.hj===1 && !S.manualCut && film.act===3) {
          // Keep the comparison on the full crown while the view levels,
          // including the shoulders of the shorter ruler cue.
          const reveal=sm((film.time-9.23)/.48);
          if(reveal) boundSection(L,g,reveal);
        }
        let n=0;
        const bead=(x,y,z,color,size,strength)=>{
          const k=n++*8, pts=S.pts;
          pts[k]=x; pts[k+1]=y; pts[k+2]=z; pts.set(color,k+3); pts[k+6]=strength; pts[k+7]=size;
        };
        const t=taper(g.hj);
        for(let a=0;a<3;a++) {
          const A=V[a];
          bead(A[0],A[1],0,FOAM,15*jewelScale(),1.87);
          bead(t*A[0],t*A[1],g.hj*S.zT,ICE,14,1.45);
          crossbar(L,a,g.hj,2.15);
          bead(p.x,p.y,p.z,PINK,12,1.5);
          bead(q.x,q.y,q.z,PINK,12,1.5);
          // Only the faint edge threads extend past the active rank.
          for(let i=0;i<NV;i++) {
            const lo=i/NV, hi=(i+1)/NV, t0=taper(lo), t1=taper(hi);
            L.seg(t0*A[0],t0*A[1],lo*S.zT,t1*A[0],t1*A[1],hi*S.zT,ICE,hi>g.hj ? .15 : .7);
            for(let j=0;j<=1;j++) {
              sail(a,j,lo,p); sail(a,j,hi,q);
              L.seg(p.x,p.y,p.z,q.x,q.y,q.z,PINK,hi>g.hj ? .15 : .86);
            }
          }
        }
        L.seg(0,0,S.zB,0,0,S.zT,WHITE,.62);
        bead(0,0,g.hj*S.zT,ICE,17*jewelScale(),1.82);
        bead(0,0,g.hj*S.zB,FLOSS,17*jewelScale(),1.82);
        gfx.drawLines(L.a,L.n,'LINES',o);
        gfx.drawPoints(S.pts,n,o);
        if (y > 0) {
          const pr = project(o,0,0,g.hj*S.zT,draft.point);
          gfx.drawTetherNDC(pr.ndcX, pr.ndcY, ICE, .55*y);
        }
        if (y < 1) {
          const pr = project(o,0,0,g.hj*S.zB,draft.point);
          gfx.drawTetherNDC(pr.ndcX, pr.ndcY, FLOSS, .55*(1-y));
        }
      },
      drawOverlayExtra(d) {
        const g=costKeys[S.m-5], v=S.view;
        const crown=S.manualCut ? S.voiceMix>0 : film.act===1;
        const compare=film.act===3 && !S.manualCut;
        d.caption('rank_cut Y = rank_cut U = d · w(Y) = 3/2 log₂ d',
          compare ? g.comparison
          : crown ? 'Equal singular rows · cost 3/2 log₂ d'
                  : '⅓ of the mass on row one · P(U) ≤ B_U',
          compare ? foam : crown ? ice : floss,compare ? S.gauge : Math.abs(S.voiceMix));
        // Use bead positions on the active section, not the full scaffold.
        if(!compare || S.gauge<1) {
          const a=compare ? 1-S.gauge : 1, color=crown ? ice : floss;
          const p=d.at(v,S.pts,(crown ? 1 : 2)*8);
          d.row(p.cssY-32,crown ? 'Y = Σ eⱼ^(⊗3)' : 'U',color,p,a,crown ? '' : d.small ? '3 wires' : '3-wire cradle');
          if(!d.small) {
            const q=d.at(v,S.pts,(crown ? 12 : 13)*8);
            d.row(q.cssY+24,g.cut,ink,q,a,'hⱼ = log₂j/m');
          }
          d.flush(d.left+(d.small ? 63 : 83),40);
        }
        // Reflect only on a common orthographic scale.
        const opacity=G.perspective ? 0 : rolling() || preview ? S.gauge : 1;
        if(!opacity) return;
        d.opacity*=opacity;
        const x=d.x, y=project(v,0,0,0,d.point).cssY;
        const top=project(v,0,0,S.zT,d.point).cssY;
        const bottom=project(v,0,0,S.zB,d.point).cssY, reflected=2*y-bottom;
        d.line(x,y,x,bottom,pink); d.line(x,y,x,reflected,sky);
        d.line(.5*d.w,top,x,top,sky,.2); d.tick(top,sky,5);
        d.line(.5*d.w,y,x,y,ink,.2); d.tick(y,ink,5);
        d.line(.5*d.w,bottom,x,bottom,pink,.2); d.tick(bottom,pink,5);
        d.tick(reflected,pink,5);
        d.interval(top,reflected);
        d.label(d.small ? g.shortCost : g.cost,d.right,top-13,sky,1,true);
        d.label(d.small ? 'B_U ↥' : 'B_U (reflected)',x-8,reflected+10,floss,1,true);
        d.label('0',x+8,y,ink);
        d.label(d.small ? 'rank=d' : 'rank_cut=d',x+8,y+d.step,ink);
        d.label(g.bound,d.right,bottom+11,floss,1,true);
        const mid=(top+reflected)/2;
        d.label(d.small ? g.shortGap : g.gapLabel,x+8,mid,mint);
        if(!d.small) d.label('bits',x+8,mid+d.step,mint);
      },

      getSpectrum() {
        const j = sliceIndex();
        if (S.specM === S.m && S.specJ === j && S.specMix === S.voiceMix && S.specShuttle === S.shuttle) return S.spec;
        S.specM = S.m; S.specJ = j; S.specMix = S.voiceMix; S.specShuttle=S.shuttle;
        const { c, s } = S.spec, d = 1 << S.m;
        const y = (1 + S.voiceMix) / 2, u = 1 - y;
        c[1] = Math.sqrt(y / d); s[1] = Math.sqrt(u / 3);
        const voices = S.spec.voices = costKeys[S.m-5].voices;
        voices[0].c = .9*Math.sqrt(y); voices[1].c = .9*Math.sqrt(u);
        massTone.c = .55*Math.sqrt(y/d+u/3);
        // All rows after the first have equal mass within each tensor.
        // Pan their combined power, not their singular values, with the slice.
        const rank = (Math.log2(j)-1)/(S.m-1);
        let powerY=0, powerU=0;
        for (let n=2;n<=10;n++) {
          const a=n-2-8*rank, b=n-2-rank;
          c[n]=Math.exp(-.5*a*a); s[n]=Math.exp(-b*b);
          powerY+=c[n]*c[n]; powerU+=s[n]*s[n];
        }
        const tailY=Math.sqrt(y*(1-1/d)/powerY), tailU=Math.sqrt(u*(2/3)/powerU);
        // A common rotation of each quadrature pair preserves its power.
        const phase = PI*.6*Math.sin(TAU*S.shuttle);
        for (let n=2;n<=10;n++) {
          const a=phase*((n-1)/9)**2, co=Math.cos(a), si=Math.sin(a);
          const re=c[n]*tailY, im=s[n]*tailU;
          c[n]=re*co-im*si; s[n]=re*si+im*co;
        }
        S.spec.accent = y === 1 ? 'ice' : u === 1 ? 'floss' : 'mint';
        limitSpectrum(S.spec);
        return S.spec;
      },

      getReadout(compact) {
        const g = geom();
        const head = 'rank₍cut₎ Y = rank₍cut₎ U = ' + g.d;
        const prod = 'w(Y) = ' + g.CY.toFixed(g.CY % 1 === 0 ? 0 : 1) + ' · P(U) ≤ ' + g.BUup.toFixed(3) + ' · gap ≥ ' + g.gapLo.toFixed(3);
        const pre = 'd=' + g.d + ' · ';
        const solo = S.voiceMix === 1 ? 'SOLO Y' : S.voiceMix === -1 ? 'SOLO U' : 'BOTH';
        return {
          head, prod, tapePre: pre, tapeCur: 'j=' + g.j,
          tapePost: compact ? ' · ≥' + g.gapLo.toFixed(3) : ' · certified gap ≥ ' + g.gapLo.toFixed(3) + ' bits',
          markCh: pre.length - 0.25,
          coordName: 'Y vs U · d=' + g.d + ' · ' + solo,
          ariaLabel: 'Same Rank, Different Cost. Dimension d equals ' + g.d + '. Every nontrivial cut of Y and U has rank ' + g.d + '. Cost of Y is ' + g.CY.toFixed(g.CY % 1 === 0 ? 0 : 1) + ' bits, upper bound for U is ' + g.BUup.toFixed(3) + ', certified gap at least ' + g.gapLo.toFixed(3) + ' bits. Index level ' + g.j + '. Showing ' + solo.toLowerCase() + '.'
        };
      },
      getNotesHTML() {
        return '<p>Source: <em>Arithmetic tensor geometry</em>, OpenAI Family 382 (Dec 11, 2026), lines 310–334. Two tensors share the support on the unit equilateral triangle and the same rank across every nontrivial cut, d = 2<sup>m</sup>: the diagonal Y = Σ<sub>j=1</sub><sup>d</sup> e<sub>j</sub><sup>⊗3</sup> and the little Coppersmith–Winograd tensor U = Σ<sub>j=2</sub><sup>d</sup> (e<sub>1</sub>e<sub>j</sub>e<sub>j</sub> + e<sub>j</sub>e<sub>1</sub>e<sub>j</sub> + e<sub>j</sub>e<sub>j</sub>e<sub>1</sub>).</p>' +
          '<p>What is exact, and what is not. (1) The planar triangle, the supports, the cut ranks (= d) and the cost w(Y) = (3/2) log<sub>2</sub> d are exact. (2) B<sub>U</sub> = log<sub>2</sub>(d − 1) + (3/2) log<sub>2</sub> 3 is an <em>upper bound</em> on P(U), not its computed value, so C<sub>Y</sub> − B<sub>U</sub> is a <em>lower</em> bound on the gap; the displayed digits are rounded outward. (3) The 3D extrusion is a visual encoding: the upper crown rises to C<sub>Y</sub> and the three pink wire-sails hang to −B<sub>U</sub> on a common vertical scale. The gauge reflects the pink upper bound above the base; the bright mint interval is the certified gap, not the unknown exact gap. The ruler sets d. Drag the centre to choose the highlighted index level j = round(2<sup>hm</sup>) and its section h<sub>j</sub> = log<sub>2</sub>(j)/m. The active silk grows to h<sub>j</sub> of each full height. Beyond the cut, faint ribs show the remaining scaffold. A travelling bow changes intermediate cross-sections, never the base or the two cost planes. (4) The repository note lean/docs/382.md states that the Comparator statements do not cover the general tensor bounds in <em>Arithmetic tensor geometry</em>; this plate does not simulate the two-error modular theorem (Theorem 1.1).</p>' +
          '<p>Sound: one bit becomes one semitone. The two cosines at 220 · 2<sup>C/12</sup> Hz use C = w(Y) and C = B<sub>U</sub>, not the unknown exact cost of U. Their weights are 0.9√y and 0.9√u, pans −0.18 and +0.18, with y = (1 + v)/2 and u = 1 − y. The film moves from Y to U, then sounds both to reveal the certified interval. The squared singular values of a one-versus-two flattening are d ones for Y and (d − 1, 2, …, 2) for U. The first row therefore carries a fraction f = 1/d or 1/3 of the power. A 55 Hz cosine doubles the fundamental’s first-row amplitude at weight 0.55√(y/d + u/3). In the harmonic bank the fundamental gets amplitude √f before mixing. The remaining rows are equal within each tensor: their combined power 1 − f travels with the highlighted slice, without changing the singular values.</p>' +
          '<p>For n = 2…10 let x = (log₂ j − 1)/(m − 1). On Y use q = 2 + 8x and r_n = exp(−(n − q)²/2); on U use q = 2 + x and r_n = exp(−(n − q)²). The tail amplitudes are r_n √[(1 − f)/Σ r_n²]. Y uses cosine multiplied by √[(1 + v)/2], U sine multiplied by √[(1 − v)/2]. Drag above the base for Y (v = 1), below for U (v = −1). Playback crossfades them; v = 0 gives equal power. The travelling weft rotates each tail pair by 0.6π sin(12πf) ((n − 1)/9)² at reel fraction f, preserving its power. Pitch position q encodes the index, not a tensor cost.</p>' +
          '<p class="mono">w(Y) = (3/2) log<sub>2</sub> d<br>P(U) ≤ log<sub>2</sub>(d − 1) + (3/2) log<sub>2</sub> 3<br>gap ≥ w(Y) − B<sub>U</sub></p>' +
          '<p>Historical context: compare the small finite bilinear ranks in Plate 01 (AlphaTensor, rank 47 over F<sub>2</sub>) and Plate 03 (AlphaEvolve, rank 48 over ℂ) without equating finite matrix-multiplication ranks with the asymptotic arithmetic tensor cost studied here. Related research data: <a href="https://github.com/openai/math" target="_blank" rel="noopener">openai/math</a>, Family 382.</p>';
      },
      getDebugMetrics() {
        const g = geom();
        return {
          m: S.m, d: g.d, j: g.j, cutRankY: g.d, cutRankU: g.d, costY: g.CY, boundU: g.BU,
          boundUDisp: g.BUup, gapLoDisp: g.gapLo, M1Y: 1 / g.d, M1U: 1 / 3,
          voiceMix: S.voiceMix, h: S.h, hj: g.hj, wovenY: g.hj*g.CY, wovenU: -g.hj*g.BU, ...film.metrics()
        };
      }
    });
  }
}
}

