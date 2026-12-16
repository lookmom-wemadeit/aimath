#!/usr/bin/env python3
"""Browser-study illustrations for the dec batch (5 plates), 640x240 monochrome SVG figures.

Each d_<id>() returns one <figure class="paper-fig"> built with tools/paper_diagrams.py primitives. Numbers are
computed here from the stated finite objects. ASCII only; no raw TeX.
"""
import math
from fractions import Fraction
from paper_diagrams import Svg, figure, INK, SEC, GRID, GUIDE, BG, BORDER, n

NOTE = 'Illustration for this browser study, not a source figure. '


def fs(fr):
    """Fraction to short text."""
    fr = Fraction(fr)
    return str(fr.numerator) if fr.denominator == 1 else '%d/%d' % (fr.numerator, fr.denominator)


# ------------------------------------------------------------------ 55 Reciprocal Grids
def d_quantum_lattices():
    s = Svg()
    k = 1
    b1, b2 = (2, 0), (k, 2)
    det = b1[0] * b2[1] - b2[0] * b1[1]
    d1 = (Fraction(b2[1], det), Fraction(-b2[0], det))
    d2 = (Fraction(-b1[1], det), Fraction(b1[0], det))
    pair = [[b[0] * d[0] + b[1] * d[1] for d in (d1, d2)] for b in (b1, b2)]
    # primal panel, scale 12
    ox, oy, sc = 98, 142, 12.0
    P = lambda x, y: (ox + sc * float(x), oy - sc * float(y))
    s.text(24, 50, 'B: (2,0), (1,2)   x1', SEC, 10)
    for i in range(-2, 3):
        for j in range(-2, 3):
            px, py = P(i * b1[0] + j * b2[0], i * b1[1] + j * b2[1])
            s.circle(px, py, 1.8, GUIDE, GUIDE, 1)
    c = [P(0, 0), P(*b1), P(b1[0] + b2[0], b1[1] + b2[1]), P(*b2)]
    s.poly(c, GRID, 1, True)
    s.arrow(c[0][0], c[0][1], c[1][0], c[1][1], INK, 1.4)
    s.arrow(c[0][0], c[0][1], c[3][0], c[3][1], INK, 1.4)
    s.text(c[1][0] + 4, c[1][1] + 12, 'b1', INK, 10)
    s.text(c[3][0] - 6, c[3][1] - 4, 'b2', INK, 10, 'end')
    # dual panel, scale 48 (four times larger)
    qx, qy, qs = 268, 142, 48.0
    Q = lambda x, y: (qx + qs * float(x), qy - qs * float(y))
    s.text(190, 50, 'B^-T: (1/2,-1/4), (0,1/2)   x4', SEC, 10)
    for i in range(-2, 3):
        for j in range(-2, 3):
            px, py = Q(i * d1[0] + j * d2[0], i * d1[1] + j * d2[1])
            s.circle(px, py, 1.8, GUIDE, GUIDE, 1)
    e = [Q(0, 0), Q(*d1), Q(d1[0] + d2[0], d1[1] + d2[1]), Q(*d2)]
    s.poly(e, GRID, 1, True)
    s.arrow(e[0][0], e[0][1], e[1][0], e[1][1], SEC, 1.4)
    s.arrow(e[0][0], e[0][1], e[3][0], e[3][1], SEC, 1.4)
    s.text(e[1][0] + 4, e[1][1] + 12, 'd1', SEC, 10)
    s.text(e[3][0] + 6, e[3][1] + 2, 'd2', SEC, 10)
    # pin b2 to its two dual partners
    s.line(c[3][0], c[3][1], e[1][0], e[1][1], GUIDE, 1, '3 3')
    s.line(c[3][0], c[3][1], e[3][0], e[3][1], GUIDE, 1, '3 3')
    # right block: pairings computed from the two bases
    x0 = 372
    s.text(x0, 54, 'pairings b_i . d_j', SEC, 10)
    s.text(x0, 76, 'b1.d1 = (2,0).(1/2,-1/4) = %s' % fs(pair[0][0]), INK, 10)
    s.text(x0, 94, 'b1.d2 = (2,0).(0,1/2)    = %s' % fs(pair[0][1]), INK, 10)
    s.text(x0, 112, 'b2.d1 = (1,2).(1/2,-1/4) = %s' % fs(pair[1][0]), INK, 10)
    s.text(x0, 130, 'b2.d2 = (1,2).(0,1/2)    = %s' % fs(pair[1][1]), INK, 10)
    s.line(x0, 142, 612, 142, GRID, 1)
    s.text(x0, 162, 'B^T B^-T = [ %s %s ; %s %s ]' % (fs(pair[0][0]), fs(pair[0][1]), fs(pair[1][0]), fs(pair[1][1])), INK, 11)
    s.text(x0, 182, 'det B = %d, dual cell area = %s' % (det, fs(Fraction(1, det))), SEC, 10)
    s.text(x0, 214, 'geometry only; no algorithm claim', SEC, 9)
    return figure('PLATE 55 / RECIPROCAL GRIDS', s,
                  NOTE + 'A sheared integer lattice B with columns (2,0) and (1,2) and its dual B^-T with columns (1/2,-1/4) and (0,1/2), drawn '
                  'at one and four times scale. The four pairings give the identity matrix, so (1,2).(1/2,-1/4) = 0. Linear algebra only; '
                  'no claim about lattice algorithms.',
                  'Two lattice panels, a primal sheared lattice and its dual at four times scale, with the pairing matrix equal to the identity')


# ------------------------------------------------------------------ 58 Three-Torsion Second Moment
def _gcd(a, b):
    a, b = abs(a), abs(b)
    while b:
        a, b = b, a % b
    return a


def class_number(D):
    h = 0
    amax = int(math.isqrt(-D // 3))
    for a in range(1, amax + 1):
        for b in range(-a + 1, a + 1):
            if (b - D) % 2:
                continue
            num = b * b - D
            if num % (4 * a):
                continue
            c = num // (4 * a)
            if c < a or (c == a and b < 0):
                continue
            if _gcd(_gcd(a, b), c) != 1:
                continue
            h += 1
    return h


def d_cohenlenstra3():
    s = Svg()
    discs = (-3, -4, -23, -31)
    hs = [class_number(D) for D in discs]
    # orders 1 and 3 coincide with their 3-torsion subgroups
    ts = [h if h in (1, 3) else 0 for h in hs]
    cell = 16
    for q, (D, h, t) in enumerate(zip(discs, hs, ts)):
        x = 24 + q * 104
        s.text(x, 52, 'D = %d' % D, INK, 11)
        s.text(x, 68, 'h = %d' % h, SEC, 10)
        s.text(x, 82, '|Cl[3]| = %d' % t, SEC, 10)
        y0 = 94
        for a in range(t):
            for b in range(t):
                s.rect(x + a * cell, y0 + b * cell, cell, cell, 'none', INK if a == b else SEC, 1)
        s.text(x, y0 + 3 * cell + 16, 'area %d' % (t * t), INK, 10)
    sq = [t * t for t in ts]
    mean = Fraction(sum(sq), len(sq))
    s.line(24, 178, 424, 178, GRID, 1)
    s.text(24, 202, '(%s) / 4 = %s' % (' + '.join(str(v) for v in sq), fs(mean)), INK, 13)
    s.text(24, 224, 'sample mean over four fields; diagonal cells outlined', SEC, 9)
    x0 = 452
    s.text(x0, 60, 'second moment of the', SEC, 10)
    s.text(x0, 76, 'sample only: %s' % fs(mean), INK, 10)
    s.text(x0, 106, 'not a limiting value,', SEC, 10)
    s.text(x0, 122, 'not the source bound', SEC, 10)
    for i, v in enumerate(sq):
        s.rect(x0 + 6 + i * 28, 196 - v * 4, 20, v * 4, 'none', INK, 1)
        s.text(x0 + 16 + i * 28, 212, str(v), SEC, 9, 'middle')
    my = 196 - float(mean) * 4
    s.line(x0, my, x0 + 116, my, SEC, 1, '3 3')
    return figure('PLATE 58 / THREE-TORSION SECOND MOMENT', s,
                  NOTE + 'Reduced forms counted for D = -3, -4, -23, -31 give class numbers 1, 1, 3, 3, so the squared 3-torsion counts are 1, 1, 9, 9 and '
                  'their mean over these four fields is 5. A sample of four fields only, not a limiting value and not the bound in the source paper.',
                  'Four discriminants with class numbers, squares of side the 3-torsion count, and the sample mean of their areas')


# ------------------------------------------------------------------ 60 Blowing Up the Pinch
def d_resolution_singularities():
    s = Svg()
    # plane (x,y): y^2 = x^2 (1+x)
    ox, oy, sc = 74, 140, 38.0
    P = lambda x, y: (ox + sc * x, oy - sc * y)
    s.text(24, 50, 'plane (x,y)', SEC, 10)
    s.line(ox - 45, oy, ox + 66, oy, GUIDE, 1)
    s.line(ox, oy - 92, ox, oy + 92, GUIDE, 1)
    for sg in (1, -1):
        s.line(*P(-1.15 * 1, -sg * 1.15), *P(1.15, sg * 1.15), GRID, 1, '3 3')
    for part in ((0, 1.6), (-1.6, 0)):
        pts = []
        for i in range(61):
            t = part[0] + (part[1] - part[0]) * i / 60
            pts.append(P(t * t - 1, t * (t * t - 1)))
        s.poly(pts, INK, 1.4)
    s.dot(ox, oy, 3)
    s.text(ox + 8, oy + 14, 'node', SEC, 9)
    # blow-up chart (x,t): t^2 = 1 + x
    qx, qy = 300, 140
    Q = lambda x, t: (qx + 70 * x, qy - 48 * t)
    s.text(232, 50, 'chart (x,t)', SEC, 10)
    s.line(qx - 72, qy, qx + 112, qy, GUIDE, 1)
    s.line(qx, qy - 80, qx, qy + 80, GUIDE, 1)
    s.poly([Q(t * t - 1, t) for t in [-1.6 + 3.2 * i / 80 for i in range(81)]], INK, 1.4)
    for tv in (1, -1):
        px, py = Q(0, tv)
        s.dot(px, py, 3)
        s.text(px + 8, py + (-4 if tv > 0 else 12), '(0,%d)' % tv, INK, 9)
    s.arrow(150, 100, 218, 100, SEC, 1)
    s.text(184, 92, 't = y/x', SEC, 9, 'middle')
    x0 = 440
    s.text(x0, 60, 'y^2 = x^2 (1+x)', INK, 11)
    s.text(x0, 82, 'x = t^2 - 1', SEC, 10)
    s.text(x0, 98, 'y = t (t^2 - 1)', SEC, 10)
    s.text(x0, 120, 't = y/x, t^2 = 1 + x', INK, 10)
    s.text(x0, 146, 'node: t = 1 and t = -1', SEC, 10)
    s.text(x0, 162, 'two points over x = 0', SEC, 10)
    s.text(x0, 214, 'one plane node only', SEC, 9)
    return figure('PLATE 60 / BLOWING UP THE PINCH', s,
                  NOTE + 'The nodal cubic y^2 = x^2 (1+x) is traced by x = t^2 - 1, y = t (t^2 - 1). In the chart with slope t = y/x the strict transform is '
                  't^2 = 1 + x, which meets x = 0 at two points, (0,1) and (0,-1). One real plane node, not a general resolution argument.',
                  'The nodal cubic in the plane beside its blow-up chart parabola with two marked points over the node')


# ------------------------------------------------------------------ 65 Same Structure, New Labels
_EDGES = ((0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3))
_EID = {}
for _i, (_a, _b) in enumerate(_EDGES):
    _EID[(_a, _b)] = _EID[(_b, _a)] = _i


def _perms4():
    out = []
    for a in range(4):
        for b in range(4):
            for c in range(4):
                for d in range(4):
                    if len({a, b, c, d}) == 4:
                        out.append((a, b, c, d))
    return out


def _orbit(mask):
    res = set()
    for p in _perms4():
        o = 0
        for e, (a, b) in enumerate(_EDGES):
            if mask >> e & 1:
                o |= 1 << _EID[(p[a], p[b])]
        res.add(o)
    return sorted(res)


def _graph(s, x, y, sz, mask, col, tag):
    vx, vy = (0, 1, 1, 0), (1, 1, 0, 0)
    X = lambda v: x + sz * vx[v]
    Y = lambda v: y + sz * (1 - vy[v])
    for e, (a, b) in enumerate(_EDGES):
        if mask >> e & 1:
            s.line(X(a), Y(a), X(b), Y(b), col, 1.6)
    for v in range(4):
        s.circle(X(v), Y(v), 3, BG, col, 1.2)
    s.text(x - 9, y - 4, '0', SEC, 9)
    s.text(x + sz + 9, y - 4, '1', SEC, 9)
    s.text(x + sz + 9, y + sz + 11, '2', SEC, 9)
    s.text(x - 9, y + sz + 11, '3', SEC, 9)
    s.text(x + sz / 2, y + sz + 28, tag, SEC, 9, 'middle')


def d_vaught_disproof():
    s = Svg()
    m = 13
    orb = _orbit(m)
    other = [v for v in orb if v != m][0]
    star = 7
    classes = {}
    for mk in range(64):
        classes.setdefault(_orbit(mk)[0], []).append(mk)
    canon = sorted(classes)
    sizes = [len(classes[c]) for c in canon]
    sz = 36
    _graph(s, 40, 58, sz, m, INK, 'mask %d' % m)
    _graph(s, 128, 58, sz, other, INK, 'mask %d' % other)
    _graph(s, 216, 58, sz, star, SEC, 'mask %d' % star)
    s.line(40, 152, 164, 152, INK, 1)
    s.text(102, 166, 'one class of %d' % len(orb), INK, 10, 'middle')
    s.line(216, 152, 252, 152, SEC, 1)
    s.text(234, 166, 'star', SEC, 10, 'middle')
    s.text(24, 194, '64 labelled -> %d unlabelled' % len(canon), INK, 12)
    s.text(24, 214, 'canonical = least mask over 24 relabellings', SEC, 9)
    # class sizes
    bx, by = 330, 200
    s.text(bx, 50, 'class sizes, by least mask', SEC, 10)
    s.line(bx - 6, by, bx + 288, by, SEC, 1)
    for i, (c, sz2) in enumerate(zip(canon, sizes)):
        x = bx + i * 26
        s.rect(x, by - sz2 * 7, 18, sz2 * 7, INK if c == _orbit(m)[0] else 'none', INK if c == _orbit(m)[0] else SEC, 1)
        s.text(x + 9, by - sz2 * 7 - 4, str(sz2), SEC, 9, 'middle')
        s.text(x + 9, by + 13, str(c), SEC, 8, 'middle')
    s.text(bx + 288, 228, 'total %d' % sum(sizes), SEC, 9, 'end')
    return figure('PLATE 65 / SAME STRUCTURE, NEW LABELS', s,
                  NOTE + 'Two differently labelled paths on four vertices and one star, then the 64 labelled graphs sorted into 11 isomorphism classes by '
                  'least edge mask. Counts finite four-vertex graphs only; it does not model countable models of a first-order theory or any form of '
                  'Vaught conjecture, and the claimed disproof is pending independent review.',
                  'Two labelled paths and a star on four vertices beside a bar chart of the eleven class sizes summing to sixty-four')


# ------------------------------------------------------------------ 66 The Caustic
def d_dynamic_dictionaries():
    s = Svg()
    p, a, c = 127, 7, 0
    half = p // 2
    # One representative of each outcome for the opening keys.
    for row, b in enumerate((a, a + 1)):
        slots = [0] * p
        for t in range(-half, half + 1):
            y = (2 * t + 1) % p
            x = (c - a * y) % p
            slots[(x + b * y) % p] += 1
        # Searching every member of a chain once visits each depth once.
        comparisons = sum(k * (k + 1) // 2 for k in slots)
        occupied = sum(k > 0 for k in slots)
        top = 61 + 80 * row
        s.text(20, top, 'b = a' if b == a else 'b != a', INK, 24)
        s.text(220, top, '1 slot' if occupied == 1 else '%d slots' % occupied, INK, 24, 'middle')
        s.text(620, top, f'{comparisons:,} comparisons', INK, 24, 'end')
        axis = top + 28
        s.text(54, axis + 7, '-63', SEC, 20, 'end')
        s.text(586, axis + 7, '+63', SEC, 20)
        s.line(68, axis, 572, axis, SEC, 2)
        s.path(' '.join('M%d %dv24' % (320 + 4 * u, axis - 12)
                        for u in range(-half, half + 1) if slots[u % p]), INK, 1.8)
    s.line(16, 193, 624, 193, GRID, 1)
    s.text(320, 224, 'Private draw: 1 in %d matches a' % p, INK, 24, 'middle')
    return figure('PLATE 66 / THE CAUSTIC', s,
                  NOTE + 'Opening keys: a = 7, c = 0. Each tick marks an occupied address on the centre line. '
                  'Before shading, the optical intensity there equals the key count: 127 at address 0 alone for the known rule, '
                  'or one at every address for any of the 126 other rules. Totals count key comparisons across 127 successful lookups, not cell probes.',
                  'The known rule puts all keys at address 0: 8,128 comparisons. One private draw in 127 does the same. '
                  'All other draws fill 127 addresses with one key each: 127 comparisons.')
