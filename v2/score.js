// Suite score compiler. Concatenated inside the shell IIFE after src/composer.js; `P.composer` is the
// engine. compileSuite(plates) takes the chronological plate list (65 entries) and returns id -> profile.
// Legacy plates keep their fixed P.composer.SEEDS descriptors untouched (including sweep/tubeDriven);
// new plates compile from pl.composerSeed with a rolling contrast: the synth school and key never repeat
// those of the nearest neighbours on either side, wrapping from the last plate back to the first.
function compileSuite(plates) {
  const C = P.composer, SEEDS = C.SEEDS, n = plates.length;
  const out = {};
  const descOf = pl => {
    const d = SEEDS[pl.id] || pl.composerSeed;
    if (!d) throw new Error('no composer seed for plate: ' + pl.id);
    return d.id ? d : Object.assign({ id: pl.id }, d);
  };
  const isFixed = pl => !!SEEDS[pl.id];

  // Pass 1: legacy plates, exactly as seeded.
  for (let i = 0; i < n; i++) if (isFixed(plates[i])) out[plates[i].id] = C.compileProfile(descOf(plates[i]));

  // Pass 2: new plates in timeline order. Ban the previous WIDE and next WIDE already-known neighbours
  // (wrapping); fall back to the immediate neighbours only if the domain's own schools are all banned.
  const WIDE_PREV = 3, WIDE_NEXT = 2;
  const known = j => out[plates[((j % n) + n) % n].id];
  const ban = (i, prev, next) => {
    const schools = new Set(), keys = new Set();
    const add = pr => { if (pr) { schools.add(pr.synth); keys.add(pr.key); } };
    for (let k = 1; k <= prev && k < n; k++) add(known(i - k));
    for (let k = 1; k <= next && k < n; k++) add(known(i + k));
    return { schools, keys };
  };
  for (let i = 0; i < n; i++) {
    const pl = plates[i];
    if (isFixed(pl)) continue;
    const d = descOf(pl);
    let taken = ban(i, WIDE_PREV, WIDE_NEXT);
    if (!d.synth) {
      const dom = (C.DOMAIN_MAP[d.domain] || C.DOMAIN_MAP.combinatorics).schools;
      if (!dom.some(s => !taken.schools.has(s))) taken = ban(i, 1, 1);
    }
    out[pl.id] = C.compileProfile(d, taken);
  }
  return out;
}
