#!/usr/bin/env python3
"""Browser-study illustrations for the dec batch, 640x240 monochrome SVG figures.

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


# ------------------------------------------------------------------ 66 The Last Quantifier
def d_three_body():
    s = Svg()
    # Figure 1, C and D: read the four bits as X0, X1, X2, X3.
    leaves = [a == b and c == d for a in (0, 1) for b in (0, 1)
              for c in (0, 1) for d in (0, 1)]
    for row, label in enumerate(('test', 'X3', 'both X2', 'some X1', 'both X0')):
        s.text(320, 82 + 34 * row, label, SEC, 18, 'middle')
    for centre, title, inner in ((146, 'C / SOME X3', max), (494, 'D / BOTH X3', min)):
        s.text(centre, 55, title, INK, 20, 'middle')
        values = leaves
        for row, op in enumerate((inner, min, max, min, None)):
            y = 76 + 34 * row
            step = 256 / len(values)
            for i, value in enumerate(values):
                x = centre - 128 + (i + 0.5) * step
                if op:
                    parent = x + (0.5 - i % 2) * step
                    s.poly([(x, y), (x, y + 17), (parent, y + 17), (parent, y + 34)], SEC, 1.5)
                s.circle(x, y, 5 + row, INK if value else BG, INK, 2)
            if op:
                values = [op(values[i], values[i + 1]) for i in range(0, len(values), 2)]
    return figure('PLATE 66 / THE LAST QUANTIFIER', s,
                  NOTE + 'Evaluate the formulas in Figure 1C and 1D from top to bottom. Filled means true. '
                  'The same sixteen tests run from 0000 to 1111. Some keeps a filled dot if either child is filled; '
                  'both requires two. Only the rule for X3 changes.',
                  'Two Boolean trees. The same four assignments pass in both: 0000, 0011, 1100 and 1111. '
                  'Taking some X3 leaves four true branches and eventually a true root. Taking both leaves none.')


# ------------------------------------------------------------------ 67 A Common Prime
def d_beal():
    s = Svg()
    bases, powers = (3, 6, 3), (3, 3, 5)
    g = math.gcd(*bases)
    for i, (base, power) in enumerate(zip(bases, powers)):
        x = 24 + 88 * i
        s.text(x, 68, str(base), INK, 30)
        s.text(x + 19, 55, str(power), INK, 20)
        s.text(x + 51, 68, '+=='[i], SEC, 28)
    s.text(288, 68, str(bases[2] ** powers[2]), INK, 30)
    s.text(612, 68, 'gcd = %d' % g, INK, 28, 'end')

    # Count nodes on [0, 1). The right edge starts the next sweep.
    left, width = 140, 468
    for j in range(g):
        x = left + width * j / g
        s.line(x, 88, x, 193, INK, 3)
        s.text(x, 224, fs(Fraction(j, g)), INK, 24, 'middle')
    s.line(left + width, 88, left + width, 193, SEC, 2, '4 5')
    s.text(left + width, 224, '1', SEC, 24, 'middle')
    for i, base in enumerate(bases):
        y = 101 + 39 * i
        s.text(20, y + 8, '%s = %d' % ('ABC'[i], base), INK, 24)
        s.line(left, y, left + width, y, SEC, 2)
        for j in range(base):
            x = left + width * j / base
            if j * g % base == 0:
                s.dot(x, y, 8)
            else:
                s.circle(x, y, 7, BG, INK, 3)
    return figure('PLATE 67 / A COMMON PRIME', s,
                  NOTE + 'Each row shows the nodes of one standing wave. Filled dots align at 0, 1/3 and 2/3. '
                  'Open dots belong to B alone. The dashed line at 1 starts the next sweep. '
                  'The shared node count is the gcd: here 3, a prime, but a gcd can also be composite.',
                  'Three cubed plus six cubed equals three to the fifth. Waves A, B and C have 3, 6 and 3 nodes '
                  'before the endpoint. All three meet the axis at zero, one third and two thirds.')


# ------------------------------------------------------------------ 69 The Caustic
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
    return figure('PLATE 69 / THE CAUSTIC', s,
                  NOTE + 'Opening keys: a = 7, c = 0. Each tick marks an occupied address on the centre line. '
                  'Before shading, the optical intensity there equals the key count: 127 at address 0 alone for the known rule, '
                  'or one at every address for any of the 126 other rules. Totals count key comparisons across 127 successful lookups, not cell probes.',
                  'The known rule puts all keys at address 0: 8,128 comparisons. One private draw in 127 does the same. '
                  'All other draws fill 127 addresses with one key each: 127 comparisons.')


# ------------------------------------------------------------------ 70 A Second Ruler
def d_renorm():
    s = Svg()
    a = Fraction(7, 10)
    h = Fraction(5, 4)
    b = Fraction(1, 100)
    threshold = Fraction(1, 2) / h
    peak = b * (h - Fraction(1, 2))
    s.text(143, 56, 'a = %s' % fs(a), INK, 20, 'middle')
    for row, spike in enumerate((3, 6, 9, None)):
        y = 96 + row * 41
        s.text(15, y, 'n=%d' % spike if spike else 'limit', SEC, 17)
        s.line(80, y, 268, y, GUIDE, 1.5)
        for j in range(1, 10):
            x = 88 + (j - 1) * 21
            value = a if j == 1 else int(j == spike)
            if value:
                s.line(x, y, x, y - 28 * value, INK, 5)
            else:
                s.dot(x, y, 1.7, SEC)
    s.line(286, 41, 286, 224, GRID)
    s.text(308, 56, 'limit of N', INK, 20)
    left, right, base, top = 389, 600, 188, 83
    corner = left + (right - left) * threshold
    s.text(left - 10, top + 6, '%.4f' % (1 + peak), SEC, 19, 'end')
    s.text(left - 10, base + 6, '1', SEC, 19, 'end')
    s.line(left, top, right, top, GUIDE, 1.5, '4 5')
    s.line(left, base, right, base, SEC, 1.5, '4 5')
    s.poly([(left, base), (corner, base), (right, top)], INK, 3)
    for x, label in ((left, '0'), (corner, fs(threshold)), (right, '1')):
        s.text(x, 217, label, SEC, 19, 'middle')
    s.text(624, 217, 'a', INK, 19, 'end')
    # Mark the same first coordinate as in the sequence at left.
    excess = b * (h * a - Fraction(1, 2))
    x = left + (right - left) * a
    y = base - (base - top) * excess / peak
    s.line(x, y, x, base, SEC, 1.5, '4 4')
    s.dot(x, y, 6)
    return figure('PLATE 70 / A SECOND RULER', s,
                  NOTE + 'The unit spike moves from coordinate 3 to 6 to 9 and beyond. Only the first bar remains in the '
                  'coordinatewise limit. At right, the dashed line is the usual norm of every vector before taking that limit. '
                  'The solid line gives the limit of the new norms as a varies. At a = 7/10 the dot reads %.5f.' % (1 + excess),
                  'A moving spike leaves the first coordinate at seven tenths. The limiting norm stays at one through '
                  'a = 2/5, then rises linearly to 1.0075 at a = 1.')


# ------------------------------------------------------------------ 71 The Vanishing Normal
def d_untwist():
    s = Svg()
    s.line(320, 40, 320, 226, GRID)
    for left, label, p, q, h in ((0, 'KNOT', 2, 5, .25), (320, 'UNKNOT', 1, 2, .45)):
        # Top view of the reconstructed spine. At the inner radii X' and X''
        # are orthogonal; the vertical speed still enters the curvature.
        cx, cy, scale = left + 103, 134, 66
        pts = []
        for i in range(80 * q):
            u = 2 * math.pi * i / (80 * q)
            r = scale * (1 + .25 * math.cos(q * u))
            pts.append((cx + r * math.cos(p * u), cy - r * math.sin(p * u)))
        s.poly(pts, INK, 2.3, True)
        s.circle(cx, cy, .75 * scale, 'none', SEC, 1.3, '3 5')
        for j in range(q):
            angle = p * (2 * j + 1) * math.pi / q
            x = cx + .75 * scale * math.cos(angle)
            y = cy - .75 * scale * math.sin(angle)
            s.circle(x, y, 6, INK, BG, 2)
        kappa = (.25 * q ** 2 - .75 * p ** 2) / ((.75 * p) ** 2 + (h * q) ** 2)
        tx = left + 253
        s.text(tx, 89, label, INK, 21, 'middle')
        s.text(tx, 121, '%d bends' % q, SEC, 18, 'middle')
        s.text(tx, 163, 'kappa', SEC, 18, 'middle')
        s.text(tx, 190, '%.5f' % kappa, INK, 21, 'middle')
    return figure('PLATE 71 / THE VANISHING NORMAL', s,
                  NOTE + 'Look down the axis of each starting curve. The dots touch the dashed circle of radius 3/4. '
                  'The numbers give the initial curvature in space at those dots, including motion out of the page. '
                  'They are not curvatures of the projected lines. These are our reconstructions, before any shortening.',
                  'Top views of the two starting curves. Five marked inner bends on the knot have curvature 0.85246. '
                  'Two on the unknot have curvature 0.18215. Each set starts with equal, nonzero curvature.')


# ------------------------------------------------------------------ 72 The Double Fan
def d_colours():
    s = Svg()
    s.line(16, 134, 624, 134, GRID)
    for row, m in enumerate((10, 11)):
        top = 60 + 103 * row
        bottom = top + 44
        s.text(36, top + 9, str(m), INK, 22, 'middle')
        s.text(36, bottom + 4, 'edges', SEC, 16, 'middle')
        # End squares complete the ladder. The two caps label model members,
        # not extra vertices of the path counted by m.
        s.rect(91, top, 510, 44, 'none', SEC, 2)
        for x, label in ((91, 'A'), (601, 'B')):
            for y, name in ((top, label + "'"), (bottom, label)):
                s.circle(x, y, 16, BG, SEC, 2)
                s.text(x, y + 6, name, INK, 18, 'middle')
        for i in range(m + 1):
            x = 136 + 420 * i / m
            s.line(x, top, x, bottom, SEC, 2)
            s.circle(x, top, 14, BG, INK, 2)
            s.text(x, top + 7, '3' if i % 2 else '7', INK, 20, 'middle')
            colour = 5 if i == 0 else 1 + (i - 1) % 2
            s.dot(x, bottom, 14)
            s.text(x, bottom + 7, str(colour), BG, 20, 'middle')
    return figure('PLATE 72 / THE DOUBLE FAN', s,
                  NOTE + 'The first turn, with 10 or 11 edges on the filled path. Letters are the two pairs of boundary sets. '
                  'The open rail avoids 1, 2 and 5 because the path joined both A and B. On restoring the path, '
                  'the vertex beside A takes 5 from B. The remaining vertices take turns using 1 and 2 from A.',
                  'Two ladders. The open vertices alternate 7 and 3. The filled vertices begin at 5 and alternate 1 and 2, '
                  'ending at 2 for ten edges and 1 for eleven. Each rung joins unlike colours.')


# ------------------------------------------------------------------ 68 Seven Against Seven
def d_flexible_atom():
    s = Svg()
    cuts = (1, 7, 16, 20, 23, 24, 25)
    modulus = 29
    for sign, base in ((-1, 106), (1, 191)):
        counts = [0] * modulus
        for d in cuts:
            for e in cuts:
                counts[(d + sign * e) % modulus] += 1
        hits = sum(count > 0 for count in counts)
        s.text(16, base - 32, 'd - e' if sign < 0 else 'd + e', INK, 21)
        s.text(16, base + 5, '%d/%d' % (hits, modulus), SEC, 20)
        for r, count in enumerate(counts):
            x = 105 + r * 18
            if count:
                for j in range(count):
                    s.dot(x, base - j * 10, 3.6)
            else:
                s.cross(x, base, 4.5, SEC, 2)
            if sign > 0 and r % 4 == 0:
                s.line(x, 119, x, 148, GUIDE, 1.5)
                s.text(x, 222, str(r), SEC, 19, 'middle')
    return figure('PLATE 68 / SEVEN AGAINST SEVEN', s,
                  NOTE + 'Read residues 0 through 28 from left to right. Each dot is one ordered pair of cuts. '
                  'Seven equal pairs stack over zero on subtraction. Crosses mark the sums that never occur: '
                  'zero and the negatives of the seven cuts. Both rows count the same 49 pairs.',
                  'Two histograms modulo 29. Differences reach all residues. Sums miss 0, 4, 5, 6, 9, 13, 22 and 28.')


# ------------------------------------------------------------------ 73 The Order of Silence
def d_bsd_rank():
    s = Svg()
    slots = (160, 246, 332, 418)
    s.text(24, 57, 'Model', SEC, 19)
    for k, x in enumerate(slots):
        s.text(x, 57, 'Slot %d' % k, INK if k == 3 else SEC, 19, 'middle')
    s.text(552, 57, 'Order', SEC, 19, 'middle')
    s.line(16, 68, 624, 68, GRID)
    s.line(480, 39, 480, 190, GRID)

    for y, model, a in ((106, 'x^3', 1), (166, '2x^3', 2)):
        s.text(24, y + 8, model, INK, 24)
        s.line(122, y, 374, y, GUIDE, 1.5)
        for x in slots[:3]:
            s.circle(x, y, 18, BG, SEC, 1.6)
            s.text(x, y + 7, '0', INK, 21, 'middle')
        x, base = slots[3], y + 14
        tip = base - 18 * a
        s.line(x - 15, base, x + 15, base, SEC, 1.5)
        s.line(x, base, x, tip, INK, 3)
        s.dot(x, tip, 4)
        s.text(x + 22, y + 8, str(a), INK, 24)
        s.text(552, y + 8, '3', INK, 24, 'middle')

    s.line(16, 194, 624, 194, GRID)
    s.text(320, 224, 'Same first nonzero slot. Twice the height.', INK, 21, 'middle')
    return figure('PLATE 73 / THE ORDER OF SILENCE', s,
                  NOTE + 'Each slot gives the coefficient of the corresponding power of x, starting with the constant term. '
                  'Both models vanish to order 3 at x = 0. Holding the drawing doubles the leading coefficient from 1 to 2. '
                  'These are illustrative polynomials, not values computed for an elliptic curve.',
                  'The coefficient rows for x cubed and twice x cubed are 0, 0, 0, 1 and 0, 0, 0, 2. '
                  'The mark in slot 3 doubles in height. Both orders are 3.')


def d_mean_faces():
    s = Svg()
    pts = [(0, 0, 0), (10, 0, 0), (0, 10, 0), (0, 0, 10), (10, 10, 10), (1, 2, 3)]
    names = 'OABCDE'

    # Look down a skewed diagonal so the inner point stays off the edges.
    def site(i):
        x, y, z = pts[i]
        return 117 + 8.5 * x - 8.2 * y + 2.9 * z, 214 - 6.9 * x - 6.4 * y - 3 * z

    def counts(ids):
        vertices, edges, faces = set(), set(), 0
        for a in ids:
            for b in ids:
                if b <= a:
                    continue
                for c in ids:
                    if c <= b:
                        continue
                    u, v, w = (pts[b][j] - pts[a][j] for j in range(3))
                    r, t, h = (pts[c][j] - pts[a][j] for j in range(3))
                    normal = (v * h - w * t, w * r - u * h, u * t - v * r)
                    signs = {sum(normal[j] * (pts[d][j] - pts[a][j]) for j in range(3)) > 0
                             for d in ids if d not in (a, b, c)}
                    if len(signs) == 1:
                        vertices.update((a, b, c))
                        edges.update(((a, b), (a, c), (b, c)))
                        faces += 1
        return len(vertices), edges, faces

    rows = []
    for size in (4, 5, 6):
        samples = []
        for mask in range(64):
            ids = [i for i in range(6) if mask & (1 << i)]
            if len(ids) != size:
                continue
            v, edges, f = counts(ids)
            samples.append((v, len(edges), f))
        rows.append((size, len(samples), [str(Fraction(sum(col), len(samples))) for col in zip(*samples)]))
    for a, b in sorted(edges):
        s.line(*site(a), *site(b), GUIDE if 3 in (a, b) else SEC, 1.1)
    offsets = [(10, 5), (8, 4), (0, -10), (10, -3), (-15, 2), (9, 5)]
    for i, (dx, dy) in enumerate(offsets):
        x, y = site(i)
        s.circle(x, y, 3.4, BG if i == 5 else INK, INK)
        s.text(x + dx, y + dy, names[i], INK, 10)
    s.line(238, 42, 238, 222, GRID)
    s.text(259, 52, 'Equal weight for every subset of size n', INK, 11)
    cols = (270, 339, 426, 508, 592)
    for x, label in zip(cols, ('n', 'sets', 'mean V', 'mean E', 'mean F')):
        s.text(x, 82, label, SEC, 10, 'middle')
    s.line(256, 91, 615, 91, GUIDE)
    for j, (size, total, means) in enumerate(rows):
        for x, val in zip(cols, [size, total] + means):
            s.text(x, 111 + j * 24, str(val), INK, 12, 'middle')
    s.line(256, 175, 615, 175, GUIDE)
    s.text(259, 196, 'n = 5: two tetrahedra, four bipyramids', SEC, 11)
    s.text(259, 216, 'All six: E lies inside. V - E + F = 2.', SEC, 10)
    return figure('PLATE 73 / AVERAGE SHELL', s,
                  NOTE + 'The open point E lies inside the full hull. The table averages over all subsets of six fixed sites, '
                  'without replacement. This is a different sampling law from uniform independent draws in a solid.',
                  'A triangular bipyramid with one interior point beside the mean vertex, edge and facet counts for subsets of sizes four to six.')


def d_directed_paths():
    s = Svg()
    pts = []
    for i in range(10):
        theta = (i - (4 if i < 5 else 5)) * 2 * math.pi / 5
        sign = 1 if i < 5 else -1
        pts.append((104 if i < 5 else 317, sign, theta))
    xy = [(cx + sign * 67 * math.cos(t), 131 - sign * 67 * math.sin(t)) for cx, sign, t in pts]

    def arc(a, b, col, w):
        x, y = xy[a]
        u, v = xy[b]
        length = math.hypot(u - x, v - y)
        dx, dy = (u - x) / length, (v - y) / length
        s.arrow(x + 10 * dx, y + 10 * dy, u - 11 * dx, v - 11 * dy, col, w, 6)

    for v in range(10):
        base = 0 if v < 5 else 5
        arc(v, base + (v + 2) % 5, GUIDE, 1)
        arc(v, base + (v + 1) % 5, SEC if v in (4, 9) else INK, 1 if v in (4, 9) else 1.8)
    arc(4, 5, INK, 1.8)
    s.text(210, 116, 'exit', INK, 10, 'middle')
    for i, (x, y) in enumerate(xy):
        s.circle(x, y, 8, BG, INK)
        s.text(x, y + 3.5, str(i), INK, 10, 'middle')
    s.text(210, 223, 'Bold arrows: 0 to 9 without revisiting a vertex', SEC, 10, 'middle')
    s.line(409, 43, 409, 223, GRID)
    s.text(428, 57, 'Two five-site tournaments', INK, 11)
    s.text(428, 78, 'Local steps: +1, +2 mod 5', SEC, 10)
    s.text(428, 108, 'Without 4 -> 5', SEC, 10)
    s.text(428, 127, '5 sites, 4 arcs at most', INK, 11)
    s.text(428, 155, 'With 4 -> 5', SEC, 10)
    s.text(428, 174, '10 sites, 9 arcs at most', INK, 11)
    s.line(428, 189, 613, 189, GUIDE)
    s.text(428, 211, 'Minimum outdegree stays 2', SEC, 10)
    return figure('PLATE 75 / ONE WAY OUT', s,
                  NOTE + 'Each pentagon has one directed edge between every pair of vertices. Removing the exit gives the exceptional case at d = 2. '
                  'Putting it back joins two four-arc paths into a nine-arc path. This is one pair of examples.',
                  'Two regular tournaments on five vertices with a single directed bridge from 4 to 5 and a highlighted path from 0 to 9.')


def d_cayley_min():
    s = Svg()
    marked = {(i, j) for i, j in enumerate((0, 1, 0, 1, 2))}
    for col, cut in enumerate((0, 3, 5)):
        cx = 112 + 208 * col
        if col:
            s.line(cx - 104, 44, cx - 104, 222, GRID)
        name = 'both jumps' if not cut else 'remove +/-' + str(cut)
        s.text(cx, 50, name, SEC, 11, 'middle')
        pts = {}
        for i in range(5):
            a = math.pi * (2 * i / 5 - .5)
            for j in range(3):
                r = (41, 58, 75)[j]
                angle = a + .11 * (j - 1)
                if cut == 3:
                    r = 57 + 20 * math.cos(2 * math.pi * j / 3)
                    angle = a + .43 * math.sin(2 * math.pi * j / 3)
                pts[(3 * i + 5 * j) % 15] = (cx + r * math.cos(angle), 138 + r * math.sin(angle))
        edges = [(v, (v + step) % 15, step) for step in (3, 5) if step != cut for v in pts]
        for v, w, step in edges:
            if not cut and step == 5 and v % 3 == 1:
                x, y = pts[v]
                u, t = pts[w]
                s.path('M%s %s Q%s %s %s %s' % tuple(n(a) for a in
                       (x, y, (x + u) / 2 + .43 * (t - y), (y + t) / 2 - .43 * (u - x), u, t)), SEC)
            else:
                s.line(*pts[v], *pts[w], SEC if step == 5 else GUIDE, 1.1)
        for v, (x, y) in pts.items():
            on = not cut and (v * 2 % 5, v * 2 % 3) in marked
            s.circle(x, y, 3.3 if on else 2.6, INK if on else BG, INK if on else SEC)
        s.text(cx, 224, ('5 independent vertices', '5 triangles', '3 pentagons')[col], INK, 10, 'middle')
    return figure('PLATE 77 / THE TWO CUTS', s,
                  NOTE + 'Add 3 or 5 modulo 15, with each edge usable in both directions. Fill one vertex in each triangle without choosing neighbours on a pentagon. '
                  'Removing either jump disconnects this small graph. It does not exhibit the limiting behaviour in the paper.',
                  'One connected graph with five filled independent vertices, then its five triangles or three pentagons after deleting a generator.')


def d_finite_plane():
    s = Svg()
    tips = (4, 1, 2)
    pts = {7: (121, 149)}
    lines = []
    for i, v in enumerate(tips):
        a = math.pi * (2 * i / 3 + .5)
        dx, dy = 86 * math.cos(a), -86 * math.sin(a)
        pts[v] = (121 + dx, 149 + dy)
        pts[v ^ 7] = (121 - dx / 2, 149 - dy / 2)
        lines.append((tips[(i + 1) % 3], v ^ 7, tips[(i + 2) % 3]))
    lines.extend((v, 7, v ^ 7) for v in tips)
    lines.append(tuple(v ^ 7 for v in tips))
    s.text(121, 48, 'Order two', SEC, 10, 'middle')
    for a, b, c in lines[:-1]:
        s.line(*pts[a], *pts[c], SEC, 1.1)
    s.circle(*pts[7], 43, 'none', INK, 1.5)
    for v, (x, y) in pts.items():
        new = v in lines[-1]
        s.circle(x, y, 8, INK if new else BG, INK)
        s.text(x, y + 3.5, str(v), BG if new else INK, 10, 'middle')
    s.text(121, 221, 'filled = new point', SEC, 10, 'middle')
    s.line(226, 43, 226, 223, GRID)
    order = tips + (7,) + lines[-1]
    s.text(247, 49, 'line', SEC, 10)
    for j, point in enumerate(order):
        s.text(309 + j * 23, 49, str(point), INK, 10, 'middle')
    for i, triple in enumerate(lines):
        y = 67 + 20 * i
        s.text(247, y + 3, ''.join(map(str, sorted(triple))), SEC, 10)
        s.line(298, y, 459, y, GRID)
        for j, point in enumerate(order):
            if point in triple:
                s.circle(309 + j * 23, y, 3.3, INK if j >= 4 else BG, INK)
    s.line(389.5, 56, 389.5, 198, GUIDE, 1, '3 3')
    s.line(242, 177, 459, 177, GUIDE, 1, '3 3')
    s.text(247, 219, '6 x 4 block: original incidences', SEC, 10)
    s.line(476, 43, 476, 223, GRID)
    for j, text in enumerate(('First four points', '6 lines, 12 flags', '', 'Add 3, 6, 5', '6 lines, 18 flags',
                              '', 'Join them by 356', '7 lines, 21 flags')):
        if text:
            s.text(490, 61 + 20 * j, text, INK if not j % 3 else SEC, 11)
    return figure('PLATE 78 / THE SEVENTH THREAD', s,
                  NOTE + 'A flag is a point on a line. Each new point joins two previously disjoint lines. '
                  'The circle is one projective line through 3, 6 and 5. This particular completion does not establish the general embedding theorem.',
                  'Seven numbered points in a triangle and their incidence table. The last three columns and last row complete the Fano plane.')


def d_cycle_excess():
    s = Svg()
    history = [(0, 1), (4, 5), (1, 2), (0, 4), (5, 6), (2, 3),
               (1, 5), (6, 7), (3, 7), (2, 6), (3, 4), (0, 7)]
    adj = [set() for _ in range(8)]
    total = 0
    for step, (a, b) in enumerate(history, 1):
        added = sum(len(adj[i] & adj[b]) for i in adj[a])
        total += added
        adj[a].add(b)
        adj[b].add(a)
        if step not in (9, 10):
            continue
        free = [i for i in range(8) if len(adj[i]) < 3]
        legal = sum(j < i and j not in adj[i] for i in free for j in free)
        left = 38 + 193 * (step - 9)
        s.text(left - 10, 54, 'After edge %d' % step, INK, 11)
        pos = [(left + (i % 4) * 46, 91 + (i // 4) * 61) for i in range(8)]
        for i in range(3):
            if i + 4 in adj[i] and i + 5 in adj[i + 1]:
                s.rect(pos[i][0] + 4, 95, 38, 53, GRID, GUIDE, .7)
        for u, v in history[:step]:
            new = (u, v) == (2, 6)
            s.line(*pos[u], *pos[v], INK if new else SEC, 2.5 if new else 1.2)
        for v, (x, y) in enumerate(pos):
            s.circle(x, y, 4, BG if v in free else INK, INK)
            s.text(x, y + (-11 if v < 4 else 19), str(v), SEC, 10, 'middle')
        s.text(left - 10, 198, '4-cycles: %d  (+%d)' % (total, added), INK)
        s.text(left - 10, 216, 'legal next edges: %d' % legal, SEC, 10)
    s.line(402, 43, 402, 221, GRID)
    s.text(420, 54, 'New edge: 2 to 6', INK, 11)
    s.text(420, 81, 'Old paths of length three', SEC, 10)
    for i in (1, 3):
        s.text(420, 102 + (i - 1) * 10, '2 -- %d -- %d -- 6' % (i, i + 4), INK, 12)
    s.line(420, 137, 610, 137, GUIDE)
    s.text(420, 158, 'Filled: degree cap reached', SEC, 10)
    s.text(420, 181, 'Last edges: 3-4, then 0-7', SEC, 10)
    s.text(420, 210, 'Final count: %d four-cycles' % total, INK, 11)
    return figure('PLATE 79 / A DOUBLE CATCH', s,
                  NOTE + 'Unroll the band just before and after the tenth arrival. The new rung completes two squares at once. '
                  'The last two edges close the band with a half twist. This is one allowed history at degree cap three, not a sample comparison.',
                  'Two ladder drawings with one and three completed squares. The new edge between vertices 2 and 6 closes two old paths.')


def d_closed_walks():
    from itertools import product
    s = Svg()
    x = 12
    counts = {}
    for length in range(1, 6):
        for word in product('RD', repeat=length):
            a, b = 1, 0
            for edge in word:
                if edge == 'R':
                    a, b = 0, 10
                else:
                    a, b = 2*a, 2*b
            fixed = 0 if a else b
            counts[fixed] = counts.get(fixed, 0) + 1
    s.text(20, 49, 'ONE INPUT   /   x = 12', SEC, 10)
    cx, cy = 158, 132
    s.line(21, cy, 294, cy, GUIDE, 1, '3 3')
    for sign, gap, label in ((-1, 10-x, 'R: 10'), (1, x, 'D: 24')):
        tx, ty = cx + sign*14, cy - 4*gap
        s.path('M158 132 C%d 230 %d 62 %d %d' %
               (cx + 165*sign, cx + 125*sign, tx, ty), INK, 1.6)
        s.line(tx, cy, tx, ty, SEC, 1)
        s.circle(tx, ty, 3, BG, INK)
        s.text(cx + sign*97, 76, label, INK, 10, 'middle')
        s.text(cx + sign*86, 198, 'excess %+d' % gap, SEC, 10, 'middle')
    s.dot(cx, cy, 3)
    s.text(cx, 221, 'R needs x >= 10; D needs x <= 0', INK, 11, 'middle')
    s.line(310, 43, 310, 223, GRID)
    s.text(331, 49, 'WORDS OF LENGTH 1 TO 5', SEC, 10)
    for pos, text in ((331, 'fixed'), (411, 'count'), (494, 'test at 12')):
        s.text(pos, 71, text, SEC, 10)
    passing = 0
    for i, (fixed, count) in enumerate(sorted(counts.items())):
        y = 92 + i*18
        ok = x >= fixed if fixed else x <= 0
        if ok:
            passing += count
        s.text(331, y, str(fixed), INK, 11)
        s.text(411, y, str(count), INK, 11)
        s.text(494, y, 'passes' if ok else 'fails', INK if ok else SEC, 11)
    s.line(331, 195, 610, 195, GRID)
    s.text(331, 216, '%d of %d pass at the shared input.' % (passing, sum(counts.values())), INK, 11)
    return figure('PLATE 80 / THE DIVIDED EYE', s,
                  NOTE + 'The two maps in Example 5.2 return 10 and twice the input. A return at or below '
                  'the dashed line passes. The table groups the first 62 nonempty walks by their own fixed '
                  'points; the incompatible one-edge tests rule out a shared input even without the table.',
                  'One reset below the test line and one doubling above it. Of 62 walks, 31 pass at twelve.')


def d_cubic_growth():
    s = Svg()
    bound = 6
    shell, off = [0]*7, [0]*7
    cube = {a**3: a for a in range(-bound, bound+1)}
    ox, oy = 142, 134

    def project(x, y, z):
        return ox + 83*(.8*x - .6*z), oy - 83*(.3*x + math.sqrt(.75)*y + .4*z)

    for k in range(3):
        pts = []
        for j in range(129):
            t = math.pi*j/64
            a, b = math.cos(t), math.sin(t)
            pts.append(project(*((0, a, b), (b, 0, a), (a, b, 0))[k]))
        s.poly(pts, GUIDE, 1)
    for a in range(bound+1):
        for b in range(-bound, bound+1):
            for c in range(-bound, bound+1):
                d = cube.get(-a**3-b**3-c**3)
                if d is None or (a, b, c, d) <= (0, 0, 0, 0):
                    continue
                if math.gcd(math.gcd(a, b), math.gcd(c, d)) != 1:
                    continue
                h = max(map(abs, (a, b, c, d)))
                shell[h] += 1
                paired = -a in (b, c, d)
                off[h] += int(not paired)
                x, y, z = a+b-c-d, a-b+c-d, a-b-c+d
                r = h / (bound * math.sqrt(x*x+y*y+z*z))
                for sign in (-1, 1):
                    t = r*sign
                    px, py = project(x*t, y*t, z*t)
                    if paired:
                        s.dot(px, py, .95, SEC)
                    else:
                        s.circle(px, py, 2.8, BG, INK, 1.1)
    s.text(16, 46, 'PAIRS OF ENDS   /   H <= 6', SEC, 10)
    s.line(265, 43, 265, 224, GRID)
    s.text(285, 49, 'a^3 + b^3 + c^3 + d^3 = 0', INK, 12)
    s.text(285, 72, 'height', SEC, 10)
    for h in range(1, 7):
        x = 363 + 44*(h-1)
        s.text(x, 72, str(h), SEC, 10, 'middle')
        s.text(x, 94, str(shell[h]), INK, 11, 'middle')
        s.text(x, 114, str(off[h]), INK, 11, 'middle')
    s.text(285, 94, 'new', SEC, 10)
    s.text(285, 114, 'off', SEC, 10)
    s.line(285, 128, 618, 128, GRID)
    s.text(285, 149, '%d paired + %d off = %d points' %
           (sum(shell)-sum(off), sum(off), sum(shell)), INK, 12)
    s.text(285, 172, 'Open rings: 3^3 + 4^3 + 5^3 = 6^3', INK, 11)
    s.text(285, 195, 'The 24 orders of (3,4,5,-6) are new.', SEC, 10)
    s.text(285, 216, 'Opposite dots count once, not twice.', SEC, 10)
    return figure('PLATE 81 / THE FOURTH CUBE', s,
                  NOTE + 'Primitive integer coordinates up to overall sign give rational projective points. '
                  'The circles mark the three pair-cancellation planes at the outer radius. The table counts '
                  'exact heights through six on one cubic surface, not an asymptotic estimate.',
                  'Three crossed hoops and a table of primitive points, with the first unpaired family at height six.')


def d_scaling():
    s = Svg()
    x = [[1.10e-34, 1.59e-27, 1], [2.25e-42, 8.23e-10, 1],
         [1.01e-42, 1, 1.11e-8], [1, 3.08e-6, 1.38e-6]]
    r = [.0232, .193, .784, 3.06e-5]
    c = [2.41e-4, .815, .185]
    r = [t/sum(r) for t in r]
    c = [t/sum(c) for t in c]
    v = [2.46, .0189, 1]
    states, errors = [], []
    for k in range(45):
        u = [r[i]/sum(a*b for a, b in zip(row, v)) for i, row in enumerate(x)]
        v = [c[j]/sum(u[i]*x[i][j] for i in range(4)) for j in range(3)]
        x = [[a*u[i]*v[j] for j, a in enumerate(row)] for i, row in enumerate(x)]
        states.append(x)
        errors.append([sum(row)-r[i] for i, row in enumerate(x)])
    s.text(17, 50, 'FOUR ROWS   /   22 FOLDS', SEC, 10)
    ox, oy = 165, 202
    for j in range(23):
        t = (j/22-.5)*2.7
        s.line(ox, oy, ox+137*math.sin(t), oy-137*math.cos(t), GUIDE if j in (0, 22) else GRID)
    for i in range(4):
        peak = max(abs(e[i]) for e in errors)
        pts = []
        for j in range(23):
            t = (j/22-.5)*2.7
            radius = 47 + 26*i + 10*errors[j][i]/peak
            pts.append((ox+radius*math.sin(t), oy-radius*math.cos(t)))
        s.poly(pts, INK if i % 2 else SEC, 1.3)
        for p in (pts[0], pts[-1]):
            s.circle(*p, 2.5, BG, INK)
    s.dot(ox, oy, 3)
    s.text(33, 209, 'k = 1', SEC, 10)
    s.text(247, 209, 'k = 23', SEC, 10)
    s.text(165, 228, 'Signed error, one scale per row', SEC, 10, 'middle')
    s.line(322, 43, 322, 223, GRID)
    s.text(342, 50, 'BDRS   /   rounded 4 x 3 input', SEC, 10)
    s.text(342, 74, 'row', SEC, 10)
    for j, pos in ((0, 485), (22, 610)):
        s.text(pos, 74, 'k = %d' % (j+1), SEC, 10, 'end')
        for i, e in enumerate(errors[j]):
            s.text(pos, 94+i*18, '%+.6f' % e, INK, 11, 'end')
        s.text(pos, 175, '%.6f' % sum(map(abs, errors[j])), INK, 11, 'end')
    for i in range(4):
        s.text(342, 94+i*18, str(i+1), SEC, 11)
    s.line(342, 158, 613, 158, GRID)
    s.text(342, 175, 'L1', SEC, 11)
    gap = sum(abs(a-b) for left, right in zip(states[0], states[22]) for a, b in zip(left, right))
    s.text(342, 201, 'Entrywise gap: %.4e' % gap, INK, 11)
    s.text(342, 222, 'No periodic boundary imposed.', SEC, 10)
    return figure('PLATE 82 / A FAN WITH MEMORY', s,
                  NOTE + 'The four traces flatten the folds into radial deviations. The table subtracts the '
                  'target from each row sum after updates 1 and 23. Rounded data from (4.1) and (4.2) give '
                  'a numerical run; the exact attracting cycle in Theorem 4.1 uses certified data.',
                  'An open fan compares the four signed row errors across 22 updates without joining the ends.')


def d_macdonald():
    from itertools import combinations
    s = Svg()
    words = [''.join('1' if j in ones else '2' for j in range(5)) for ones in combinations(range(5), 2)]

    def stats(w, shape):
        cells = [(r, j) for r, width in enumerate(shape) for j in range(width)]
        fill = dict(zip(cells, w))
        inv = maj = 0
        for (r, j), a in fill.items():
            inv += sum(a > b for (h, k), b in fill.items() if (r == h and k > j) or (h == r+1 and k < j))
            if (r+1, j) in fill and a > fill[r+1, j]:
                inv -= shape[r]-1-j
                maj += 1 + sum(width > j for width in shape[:r])
        return inv, maj

    left, right = (2, 3), (1, 2, 2)
    free = list(range(10))
    for i, word in enumerate(words):
        a, b = stats(word, left)
        j = next(k for k in free if stats(words[k], right) == (b, a))
        free.remove(j)
        y, z = 53 + i*17, 53 + j*17
        ink = INK if i == 3 else GUIDE
        s.path('M249 %d C294 %d 346 %d 391 %d' % (y, y, z, z), ink, 2 if i == 3 else 1)
        for x, v in ((249, y), (391, z)):
            s.dot(x, v, 2, ink)
        if i == 3:
            chosen = j
    for x, shape, index, title in ((25, left, 3, '(3,2)'), (451, right, chosen, '(2,2,1)')):
        word = words[index]
        s.text(x, 52, title + '   /   ' + word, SEC, 11)
        k = 0
        for r, width in enumerate(shape):
            for j in range(width):
                a, b = x+36*j, 66+36*(3-len(shape)+r)
                s.rect(a, b, 36, 36, BG, SEC)
                s.text(a+18, b+22, word[k], INK, 14, 'middle')
                k += 1
        s.text(x, 199, 'inv = %d   maj = %d' % stats(word, shape), INK, 11)
    s.text(320, 229, 'Lexicographic order down both rails', SEC, 10, 'middle')
    return figure('PLATE 83 / A HINGE FOR TEN', s,
                  NOTE + 'The fourth filling, read from the top, trades two inversions for major index two. '
                  'The ten threads use a finite matching by statistics, not the general bijection in the paper.',
                  'The fillings 12221 and 12212 on transposed shapes, linked by the fourth of ten threads.')


def d_jacobson():
    s = Svg()
    m = 4
    order = m + 2
    s.text(19, 49, 'REGULARIZED TAIL   /   cut = 4', SEC, 10)

    def site(t, angle):
        w = (.72 + .28*t)*complex(math.cos(angle), math.sin(angle))
        tail = w**(m+1)
        r = .52 + .67*t + .285*tail.real
        return 141 + 64*r*math.cos(angle), 137 - 58*r*math.sin(angle) - 10*tail.imag

    for j in range(20):
        s.poly([site(k/24, j*math.pi/10) for k in range(25)], GUIDE, 1)
    for j in range(5):
        s.poly([site(j/4, k*math.pi/128) for k in range(257)], INK if j == 4 else SEC, 1)
    s.line(*site(0, 0), *site(1, 0), INK, 1.7)
    s.dot(*site(1, 0), 3.2)
    s.text(239, 126, 'w=1', INK, 10)
    s.line(277, 43, 277, 224, GRID)
    s.text(295, 50, 'w = 4z    /    remove four terms', SEC, 10)
    s.text(295, 73, '(w-1) Bor(tail) = w^%d' % (m+1), INK, 13)
    s.text(295, 94, 'At w = 1 the product is still 1.', INK, 11)
    s.text(295, 113, 'At z = 1/8, Bor(tail) = -1/%d.' % (2**m), SEC, 10)
    s.line(295, 126, 615, 126, GRID)
    s.text(295, 146, 'SEPARATE TOY   /   C[t] modulo t^8', SEC, 10)
    for j in range(8):
        x = 310 + 38*j
        s.circle(x, 168, 5, INK if j >= order else BG, INK if j >= order else GUIDE)
        s.text(x, 190, str(j), SEC, 10, 'middle')
    s.text(295, 216, 'J^%d: %d basis powers left.  J^8 = 0.' % (order, 8-order), INK, 11)
    return figure('PLATE 88 / THE UNBROKEN SPOKE', s,
                  NOTE + 'The shell shows a pole-cleared Borel transform from Section 7. The eight positions '
                  'on the right belong to a different, nilpotent example. In the source algebra a nonzero '
                  'element belongs to every radical power; this does not follow from the finite drawing.',
                  'A five-lobed shell retains its marked tip. A separate ring modulo t to the eighth has two live powers at order six.')


def d_approx_groups():
    s = Svg()
    A = set(range(-8, 9)) - {-1, 1}
    X = [-8, -2, 0, 2, 8]
    two = {a+b for a in A for b in A}
    four = {a+b for a in two for b in two}
    target = 1
    px = lambda z: 100+15*(z+16)
    s.text(22, 52, 'shift', SEC, 10)
    for z in (-16, -8, 0, 1, 8, 16):
        s.line(px(z), 60, px(z), 193, INK if z == target else GRID, 1)
        s.text(px(z), 52, str(z), INK if z == target else SEC, 10, 'middle')
    hits = []
    for j, h in enumerate(X):
        y = 75+21*j
        s.text(51, y, '%+d' % h if h else '0', SEC, 11, 'end')
        s.line(px(h-8), y, px(h+8), y, SEC, 1)
        for a in range(-8, 9):
            x = px(h+a)
            if a not in A:
                s.circle(x, y, 3, BG, SEC, 1)
                continue
            s.line(x, y, x, y-9, INK, 1.3)
            if h+a == target:
                hits.append((h, a))
                s.dot(x, y-9, 4, INK)
    s.text(51, 190, '2A', INK, 11, 'end')
    for z in sorted(two):
        s.dot(px(z), 186, 4 if z == target else 2, INK)
    s.text(22, 220, '1 = ' + ' = '.join('%d + (%d)' % pair for pair in hits), INK, 11)
    s.text(614, 220, '4A = [%d, %d] in Z' % (min(four), max(four)), SEC, 11, 'end')
    return figure('PLATE 90 / FIVE BROKEN COMBS', s,
                  NOTE + 'Each row is a translate of the integers from -8 to 8 with both unit entries removed. '
                  'Open sockets are omissions. This small cover illustrates the definition, not the general structure theorem.',
                  'Five translated combs cover all 33 sums. At 1 the shifts -2 and 8 have teeth.')


def d_heat_law():
    s = Svg()
    # In units of 1/128 the bounds are integers at gamma = 1/2.
    # Site zero appears again on the right to close the periodic stencil.
    s.text(18, 55, '128 U', SEC, 16)
    s.text(620, 55, 'gamma = 1/2', SEC, 16, 'end')
    mean = (10, 16, 10, 4, 10, 16, 10, 4, 10)
    delta = (0, 2, 0, 1, 0, 2, 0, 1, 0)
    def at(i, value):
        return 56 + 66*i, 123 - 6*(value-10)

    for i in range(8):
        for sign in (-1, 1):
            s.line(*at(i, mean[i] + sign*delta[i]),
                   *at(i+1, mean[i+1] + sign*delta[i+1]), SEC, 1.7)
    for i in range(9):
        x, y = at(i, mean[i])
        if delta[i]:
            hi, lo = mean[i] + delta[i], mean[i] - delta[i]
            s.line(x, at(i, hi)[1], x, at(i, lo)[1], GUIDE, 1.5)
            for value in (hi, lo):
                _, v = at(i, value)
                s.circle(x, v, 4, BG, INK, 1.8)
                s.text(x + 12, v + 5, str(value), INK, 15)
        else:
            s.dot(x, y, 4)
            s.text(x, y - 13, '10', INK, 16, 'middle')
        s.text(x, 200, str(i % 8), SEC, 16, 'middle')
    s.line(16, 208, 624, 208, GRID)
    s.text(320, 229, '4 independent signs / 16 equally likely profiles', INK, 16, 'middle')
    return figure('PLATE 91 / FOUR SILENT GATES', s,
                  NOTE + 'One step on eight sites, unrolled with site 0 repeated. Values are multiplied by 128. '
                  'A solid dot means no random increment at an initially empty site, even though heat has arrived. '
                  'Choose one open dot independently at each of the four other sites.',
                  'At gamma one half the even sites all read 10. Sites 1 and 5 give 14 or 18; sites 3 and 7 '
                  'give 3 or 5. The sixteen resulting profiles have equal probability.')


def d_skolem():
    s = Svg()
    terms = [0, -4, 9, 0, -3, 8]
    for i in range(6, 30):
        terms.append(2*terms[i-3]-terms[i-6])
    s.text(22, 51, 'n', SEC, 11)
    s.text(80, 51, 'j =', SEC, 10)
    s.text(599, 51, 'zeros', SEC, 10, 'middle')
    for j in range(10):
        x = 121+47*j
        s.text(x, 51, str(j), SEC, 10, 'middle')
        s.line(x, 61, x, 181, GRID, 1)
    counts = []
    for r in range(3):
        y = 80+42*r
        row = terms[r::3]
        counts.append(row.count(0))
        s.text(22, y+4, ['3j', '3j + 1', '3j + 2'][r], SEC, 12)
        s.line(98, y, 565, y, GUIDE, 1)
        for j, term in enumerate(row):
            x = 121+47*j
            if term:
                s.rect(x-12, y-10, 24, 20, BG, BG, 0)
            else:
                s.circle(x, y, 12, BG, INK, 1.4)
            s.text(x, y+4, str(term), SEC if term else INK, 12, 'middle')
        s.text(599, y+4, str(counts[-1]), INK, 12, 'middle')
    s.line(22, 193, 618, 193, GRID, 1)
    s.text(22, 218, 'a[n+6] = 2a[n+3] - a[n]', SEC, 11)
    s.text(618, 218, '%d zeros in 0 <= n <= 29' % sum(counts), INK, 11, 'end')
    return figure('PLATE 92 / THREE ZERO SPINES', s,
                  NOTE + 'An integer recurrence through index 29, with zero terms circled. '
                  'This finite illustration does not certify a last zero. The draft proposes a proof that awaits independent review.',
                  'Ten circled zeros on the first row and one each at indices 13 and 29 on the two other rows.')


def d_convex_k():
    s = Svg()
    pts = [(i, i * i) for i in range(-2, 3)] + [(.5, 2)]

    def turn(a, b, c):
        x, y = pts[a]
        u, v = pts[b]
        w, z = pts[c]
        return (u - x) * (z - y) - (v - y) * (w - x)

    def crosses(a, b, c, d):
        return turn(a, b, c) * turn(a, b, d) < 0 and turn(c, d, a) * turn(c, d, b) < 0

    hits = []
    for a in range(3):
        for b in range(a + 1, 4):
            for c in range(b + 1, 5):
                for d in range(c + 1, 6):
                    for edges in ((a, b, c, d), (a, c, b, d), (a, d, b, c)):
                        if crosses(*edges):
                            hits.append(edges)
                            break
    fixed = sum(5 not in e for e in hits)
    s.text(24, 49, 'Six sites at h = 2', SEC, 10)
    s.text(259, 49, 'One lifted leaf', SEC, 10)
    for panel, ox in enumerate((118, 350)):
        xy = [(ox + 38 * x, 210 - 35 * y) for x, y in pts]
        if not panel:
            s.line(xy[5][0], 60, xy[5][0], 216, SEC, .8, '3 3')
            for a in range(6):
                for b in range(a):
                    s.line(*xy[a], *xy[b], SEC if a == 5 else GUIDE, 1)
        else:
            s.poly([xy[j] for j in (0, 1, 2, 5)], SEC, 1.3, True)
            s.line(*xy[0], *xy[2], INK, 1.3)
            s.line(*xy[1], *xy[5], INK, 1.3)
            f = turn(1, 5, 0) / (turn(1, 5, 0) - turn(1, 5, 2))
            u = xy[0][0] + f * (xy[2][0] - xy[0][0])
            v = xy[0][1] + f * (xy[2][1] - xy[0][1])
            s.circle(u, v, 4, BG, INK, 1.4)
            s.poly([(u + 5, v + 3), (365, 184), (389, 184)], SEC, .9)
            s.text(379, 202, '(-5/8, 5/4)', INK, 10, 'middle')
        for i, (x, y) in enumerate(xy):
            if panel and i in (3, 4):
                continue
            s.circle(x, y, 3.5, INK if i == 5 else BG, INK)
            s.text(x + (10 if i == 5 else -10), y - 6, 'ABCDEP'[i], INK, 10, 'middle')
    s.line(234, 42, 234, 222, GRID)
    s.line(444, 42, 444, 222, GRID)
    s.text(461, 52, 'A to E: (i, i^2)', SEC, 11)
    s.text(461, 70, 'P = (1/2, 2)', INK, 11)
    s.text(461, 97, 'Four-site subsets', SEC, 11)
    for i, (label, value) in enumerate((('fixed convex', fixed), ('convex with P', len(hits) - fixed),
                                        ('one inside', 15 - len(hits)))):
        s.text(461, 118 + 19 * i, label, SEC, 10)
        s.text(608, 118 + 19 * i, str(value), INK, 11, 'end')
    s.line(461, 170, 608, 170, GUIDE)
    s.text(461, 191, '%d crossing pairs' % len(hits), INK, 11)
    s.text(461, 210, '15 sets tested', SEC, 10)
    return figure('PLATE 93 / CROSSING LEAVES', s,
                  NOTE + 'At height 2 the diagonals AC and BP meet strictly inside both segments. '
                  'Each convex four-site set contributes exactly one crossing pair. This count concerns the displayed placement, not an optimum.',
                  'Six points joined in pairs, one isolated convex quadrilateral and a tally of five fixed and six moving convex sets.')


def d_denjoy():
    s = Svg()
    left, right, top, bottom = 23, 307, 43, 203
    s.poly([(left, bottom), (165, top), (right, bottom)], SEC, 1.6)
    s.line(left, bottom, right, bottom, INK, 3)
    for share in (.25, .75):
        x = left + (right - left) * share
        s.line(165, top, x, bottom, GUIDE, 1.4, '4 4')
        s.circle(x, bottom, 5, BG, INK, 2)
        s.text(x, 227, '1/4' if share < .5 else '3/4', INK, 17, 'middle')
    pts = []
    for j in range(7):
        z = 8 / (8 + 2 ** j)
        share = .25 if j % 2 else .75
        x = 165 + (right - left) * (share - .5) * (1 - z)
        pts.append((x, bottom - (bottom - top) * z))
    s.poly(pts, INK, 1.8)
    for j, (x, y) in enumerate(pts):
        s.circle(x, y, 4, BG if j % 2 else INK, INK, 1.6)
    s.line(326, 42, 326, 225, GRID)
    s.text(348, 61, 'n', SEC, 18)
    s.text(468, 61, 'x/(x+y)', SEC, 18, 'middle')
    s.text(610, 61, 'z', SEC, 18, 'end')
    for j, height in enumerate(('8/9', '4/5', '2/3', '1/2', '1/3', '1/5', '1/9')):
        y = 85 + 22 * j
        s.text(348, y, str(j), INK, 17)
        s.text(468, y, '1/4' if j % 2 else '3/4', INK, 17, 'middle')
        s.text(610, y, height, INK, 17, 'end')
    return figure('PLATE 94 / TWO ENDS, ONE EDGE', s,
                  NOTE + 'Seven successive positions of one strand, without the depth of the joins. '
                  'Solid points are even iterates and open points are odd. The two larger rings on the '
                  'bottom edge are limits, never visits. The table gives barycentric height z.',
                  'A descending zigzag alternates between two rays. Height falls from 8/9 to 1/9 in six steps. '
                  'The rays end at one quarter and three quarters of a single boundary edge.')


def d_energy_surface():
    s = Svg()
    # Both transverse frames use 42 pixels per unit. A and B label
    # the same two vectors before and after the return, not flow time.
    for x in (102, 325):
        s.line(x - 66, 134, x + 66, 134, GUIDE, 1.4)
        s.line(x, 43, x, 225, GUIDE, 1.4)
        s.circle(x, 134, 42, 'none', SEC, 1.6, '4 4' if x == 325 else None)
        s.dot(x, 134, 2.5)
    s.arrow(181, 134, 246, 134, INK, 2, 8)
    s.text(213, 114, 's = 1', INK, 18, 'middle')
    pts = []
    for i in range(128):
        t = 2 * math.pi * i / 128
        pts.append((325 - 21 * math.cos(t), 134 + 84 * math.sin(t)))
    s.poly(pts, INK, 2.2, True)
    for x, y, label, tx, ty in ((144, 134, 'A', 157, 125), (102, 92, 'B', 114, 84),
                                (304, 134, 'A', 285, 122), (325, 218, 'B', 339, 223)):
        s.circle(x, y, 4.5, INK, BG, 1)
        s.text(tx, ty, label, INK, 18)
    s.line(411, 43, 411, 225, GRID)
    s.text(430, 65, 'ONE RETURN', SEC, 19)
    s.text(430, 103, 'A: -1/2', INK, 21)
    s.text(430, 133, 'B: -2', INK, 21)
    s.line(430, 151, 612, 151, GRID)
    s.text(430, 180, 'Trace: -5/2', SEC, 18)
    s.text(430, 210, 'Area ratio: 1', SEC, 18)
    return figure('PLATE 95 / THE RETURN SLEEVE', s,
                  NOTE + 'One transverse disk before and after the model circuit at s = 1. The dashed circle '
                  'repeats the input scale. Both marked vectors reverse. One halves in length and the other '
                  'doubles, preserving area. This is a local linear example, not the constructed hypersurface.',
                  'A on the right of a circle returns to the left at half radius. B at the top returns to the '
                  'bottom at twice the radius. The output ellipse has the same area as the circle.')


def d_steiner():
    s = Svg()
    x = 3
    stems, twigs = (x, 8 - x), ((1, 3, 6), (5, 2, 1))
    choices = []
    for mask in range(8):
        pick = [(mask >> j) & 1 for j in range(3)]
        cost = sum(stems[i] for i in set(pick)) + sum(twigs[i][j] for j, i in enumerate(pick))
        choices.append((cost, ''.join('LR'[i] for i in pick)))
    best, route = min(choices)
    local = ''.join('LR'[min(range(2), key=lambda i: stems[i] + twigs[i][j])] for j in range(3))
    root = (177, 192)
    for side, hx in enumerate((96, 258)):
        s.line(*root, hx, 127, INK, 1.6)
        s.text((177 + hx) / 2 + (11 if side else -11), 170, str(stems[side]), INK, 11, 'middle')
        for j, cost in enumerate(twigs[side]):
            tx = hx + (j - 1) * 57
            on = route[j] == 'LR'[side]
            s.line(hx, 127, tx, 66, INK if on else GUIDE, 1.6 if on else 1)
            s.text((hx + tx) / 2 + (-10 if j == 0 else 10), 98, str(cost), SEC, 10, 'middle')
            s.circle(tx, 66, 5, INK if on else BG, INK)
            s.text(tx, 51, 'ABC'[j], INK, 11, 'middle')
        s.circle(hx, 127, 3, BG, INK)
        s.text(hx + (14 if side else -14), 132, 'LR'[side], SEC, 11, 'middle')
    s.dot(*root, 4)
    s.text(177, 216, 'required root', SEC, 10, 'middle')
    s.line(347, 42, 347, 223, GRID)
    s.text(370, 52, 'Representatives in A, B, C order', SEC, 11)
    for i, (price, picks) in enumerate(sorted(choices, key=lambda row: row[1])):
        tx, ty = 370 + 127 * (i // 4), 78 + 21 * (i % 4)
        col = INK if price == best else SEC
        s.text(tx, ty, picks, col, 11)
        s.text(tx + 71, ty, str(price), col, 11, 'end')
        if price == best:
            s.line(tx, ty + 4, tx + 71, ty + 4, INK)
    s.line(370, 159, 610, 159, GUIDE)
    s.text(370, 180, '%s: 3 + 5 + 1 + 2 + 1 = %d' % (route, best), INK, 11)
    s.text(370, 206, 'Separate picks: %s costs %d' %
           (local, next(c for c, r in choices if r == local)), SEC, 10)
    return figure('PLATE 96 / PAID ONCE', s,
                  NOTE + 'At left stem cost 3, the best tree takes A on the left and B and C on the right. '
                  'Selecting the nearest representative of each group gives a more expensive union. The table enumerates one small tree exactly.',
                  'A rooted tree with two forks and six terminals. Three filled terminals cover A, B and C at total cost twelve.')


def d_hyperfiniteness():
    s = Svg()

    def wheel(cx, k):
        def at(i, r):
            a = math.pi * i / 5
            return cx + r * math.sin(a), 128 - r * math.cos(a)

        total = 0
        for d in (3, 1):
            for i in range(10):
                live = i < k and (i + d) % 10 < k
                total += int(live)
                path = []
                for j in range(49):
                    t = j / 48
                    bow = -29 if d == 3 else 10
                    r = 64 + math.sin(math.pi * t) * (bow + (9 if d == 3 else 3) * (1 - 2 * t))
                    path.append(at(i + t * d, r))
                s.poly(path, INK if live else GUIDE, 1.55 if live else .8)
                if live:
                    s.circle(*path[24], 2.5, BG, INK, 1.3)
        for i in range(10):
            x, y = at(i, 64)
            s.circle(x, y, 3.5, INK if i < k else BG, INK if i < k else SEC, 1.1)
            x, y = at(i, 84)
            s.text(x, y + 3, str(i), INK if i < k else SEC, 10, 'middle')
        s.text(cx, 126, 'k = %d' % k, INK, 11, 'middle')
        s.text(cx, 140, '%d edges' % total, SEC, 10, 'middle')
        return total

    a, b = wheel(108, 5), wheel(313, 6)
    s.line(416, 42, 416, 221, GRID)
    s.text(435, 53, 'Two sheets of K5', INK, 11)
    s.text(435, 73, 'even pins    0 2 4 6 8', SEC, 10)
    s.text(435, 89, 'odd mates    5 7 9 1 3', SEC, 10)
    s.text(435, 108, 'No edge joins mates.', SEC, 10)
    s.line(435, 120, 619, 120, GRID)
    s.text(435, 139, 'Maximum vs. 6k/5', INK, 11)
    for i, m in enumerate((a, b)):
        k = i + 5
        s.text(435, 159 + 17 * i, 'k = %d     %d %s %.1f' %
               (k, m, '>' if 5 * m > 6 * k else '=', 6 * k / 5), INK, 11)
    s.dot(439, 197, 3)
    s.text(451, 200, 'selected vertex', SEC, 10)
    s.circle(439, 214, 2.5, BG, INK, 1.3)
    s.text(451, 217, 'internal edge', SEC, 10)
    return figure('PLATE 101 / FROSTWHEEL', s,
                  NOTE + 'One fixed double lift of K5. Pins 0 through 4 span six edges. Pin 5 adds '
                  'two more, to 2 and 4. This finite threshold does not describe a tower of random lifts.',
                  'Two ten-pin weaves compare the densest five- and six-vertex subsets of the same double lift.')


def d_bayes_modes():
    s = Svg()
    m, horizon = 5, 6
    unit = 2 ** (m * (m + 1) // 2 + horizon)
    clean = unit // 2 ** (m * (m + 1) // 2)
    immediate, later = clean, clean // 2 ** horizon
    odd, even = clean + immediate + later, clean + later
    s.text(20, 49, 'Prefix %s1' % ('10' * (m - 1)), INK, 11)
    s.text(20, 66, 'Raw weights in units of 1/%d' % unit, SEC, 10)
    s.path('M44 140 C95 140 98 96 162 96', SEC, 1.3)
    s.path('M44 140 C95 140 98 169 162 169', INK, 1.6)
    s.path('M162 169 C211 169 203 134 262 134', SEC, 1.3)
    s.path('M162 169 C211 169 203 203 262 203', INK, 1.6)
    s.dot(44, 140, 3.3)
    s.dot(162, 169, 3.3)
    s.circle(162, 96, 3.3, BG, SEC, 1.4)
    s.circle(262, 134, 3.3, BG, SEC, 1.4)
    s.dot(262, 203, 3.3)
    s.text(44, 127, str(odd), INK, 11, 'middle')
    s.text(89, 111, '1', SEC)
    s.text(89, 168, '0', INK)
    s.text(162, 187, str(even), INK, 11, 'middle')
    s.text(174, 100, '11 now: %d' % immediate, SEC, 11)
    s.text(274, 138, '11 later: %d' % later, SEC, 10)
    s.text(274, 207, 'clean: %d' % clean, INK, 10)
    s.text(20, 221, 'One source symbol remains after bit 10.', SEC, 10)
    s.line(360, 42, 360, 222, GRID)
    s.text(380, 49, 'Clean share across the leaf', INK, 11)
    for i, total in enumerate((odd, even)):
        y = 99 + 80 * i
        p = clean / total
        s.text(380, y - 21, 'bit %d' % (2 * m - 1 + i), SEC, 10)
        s.text(614, y - 21, '%d/%d = %.2f%%' % (clean, total, 100 * p), INK, 10, 'end')
        x = 380 + 234 * p
        s.rect(380, y - 6, 234, 12, BG, SEC, 1)
        s.rect(380, y - 6, x - 380, 12, INK, INK, 1)
        s.line(x, y - 11, x, y + 11, INK, 1.2)
        s.dot(x, y + 11, 2)
        s.text(380, y + 25, '0', SEC, 10)
        s.text(497, y + 25, '1/2', SEC, 10, 'middle')
        s.text(614, y + 25, '1', SEC, 10, 'end')
    return figure('PLATE 102 / THE DOUBTING FERN', s,
                  NOTE + 'The finite tree stops at six source symbols. After nine alternating bits, '
                  'reading zero removes the immediate escape of weight 64. One unit can still escape '
                  'later. These two conditional probabilities do not separate convergence modes.',
                  'A weighted fork and two leaf cross sections compare clean shares of 64/129 and 64/65.')


def d_longest_paths():
    s = Svg()
    s.text(118, 47, 'G  /  26 vertices', SEC, 11, 'middle')
    s.text(361, 47, 'G[A]  /  12 vertices', SEC, 11, 'middle')
    s.text(548, 47, 'G[B]  /  14 vertices', SEC, 11, 'middle')
    s.line(232, 42, 232, 224, GRID)
    s.line(465, 42, 465, 224, GRID)
    hub = (118, 130)
    left = []
    for b in range(5):
        row = []
        for j in range(5):
            a = -math.pi / 2 - 4 * math.pi * b / 5 - .245 * (j - 2)
            r = 30 + 11 * j + 9 * math.sin(math.pi * j / 4)
            pt = (hub[0] + r * math.cos(a), hub[1] + r * math.sin(a))
            s.line(*hub, *pt, GUIDE, .85)
            row.append(pt)
        s.poly(row, SEC, 1.2)
        left.append(row)
    s.poly(left[0][::-1] + [hub] + left[1], INK, 2.4)
    s.dot(*hub, 3.5)
    for b, row in enumerate(left):
        for pt in row:
            s.circle(*pt, 2.7, INK if b < 2 else BG, INK if b < 2 else SEC, 1)

    # After eleven transfers the first blade has three inner pins,
    # all the others two. Retain even the spokes outside the trace.
    pivot = (264, 130)
    for b in range(5):
        y = 70 + 30 * b
        count = 3 if b == 0 else 2
        a = [(340 + 42 * j, y) for j in range(count)]
        other = [(510 + 38 * j, y) for j in range(5 - count)]
        for j in range(1, count):
            x = a[j][0]
            lane = y - 8 * j
            s.path('M264 130 L313 %d H%d Q%d %d %d %d' % (lane, x - 14, x, lane, x, y), GUIDE, .9)
        s.poly([pivot, (313, y)] + a, INK if b < 2 else SEC, 2.3 if b < 2 else 1)
        s.poly(other, INK if b == 4 else SEC, 2.3 if b == 4 else 1)
        for pt in a:
            s.circle(*pt, 3.4, INK if b < 2 else BG, INK if b < 2 else SEC, 1.1)
        for pt in other:
            s.circle(*pt, 3.4, INK if b == 4 else BG, INK if b == 4 else SEC, 1.1)
    s.dot(*pivot, 3.7)
    s.text(118, 223, '5 + 1 + 5 = 11', INK, 12, 'middle')
    s.text(361, 223, '3 + 1 + 2 = 6', INK, 12, 'middle')
    s.text(548, 223, 'max = 3', INK, 12, 'middle')
    return figure('PLATE 103 / THE SPLIT PINWHEEL  /  FEED 11', s,
                  NOTE + 'Bold paths count vertices. A simple path can use the hub only once, so it can visit at most two blades. After the split, the two longest arms at the hub have three and two pins. Without the hub the longest remaining chain has three. Both counts meet the bound of six in this example.',
                  'A five-blade graph with an eleven-vertex path. Its two induced parts have longest paths on six and three vertices.')


def d_modal_paths():
    s = Svg()
    s.text(160, 50, 'two added edges  /  4 gaps', SEC, 11, 'middle')
    s.text(480, 50, 'add 4 -> 1  /  2 gaps left', SEC, 11, 'middle')
    s.line(320, 43, 320, 220, GRID)

    def arch(c, closed):
        # Unroll a four-step return from 4: +1, +1, +3, +3.
        # Half of its two-step alternative is present on both sides.
        x0, x1 = c - 111, c + 111
        s.path('M%d 184 C%d 44 %d 44 %d 184' % (x0, x0, x1, x1), SEC, 1.5)
        for j, world in enumerate((4, 5, 6, 1, 4)):
            t = j / 4
            x = x0 + 222 * t * t * (3 - 2 * t)
            y = 184 - 420 * t * (1 - t)
            s.dot(x, y, 3.6)
            s.text(x + (-14, -13, 0, 13, 14)[j], y + (4, -3, -10, -3, 4)[j],
                   str(world), INK, 12, 'middle')
        if closed:
            s.path('M%d 184 Q%d 133 %d 133' % (x0, c - 65, c), INK, 2.2)
            s.text(c - 61, 135, '+5', INK, 10, 'middle')
        else:
            s.cross(c - 61, 144, 5, SEC, 1.5)
            s.text(c - 61, 130, 'no +5', SEC, 10, 'middle')
        s.path('M%d 133 Q%d 133 %d 184' % (c, c + 65, x1), INK, 2.2)
        s.circle(c, 133, 4, BG, INK, 1.5)
        s.text(c, 120, '1', INK, 12, 'middle')
        s.text(c + 61, 135, '+3', INK, 10, 'middle')
        s.text(c, 181, '4 -> 1 -> 4' if closed else '4 cannot return in 2', INK, 11, 'middle')
        s.text(c, 216, '30 of 32 pairs covered' if closed else '28 of 32 pairs covered', SEC, 11, 'middle')

    arch(160, False)
    arch(480, True)
    return figure('PLATE 104 / TWO STEPS HOME', s,
                  NOTE + 'Read each arch from left to right. Both feet are world 4. Adding the edge from 4 to 1 completes a two-step return for 4 and also for 1. The counts refer to ordered endpoint pairs across the entire eight-world frame, not to individual walks or to the finite model theorem.',
                  'The walk from 4 through 5, 6 and 1 back to 4 acquires a shortcut through 1. Two of four missing returns are repaired.')


def d_gilbert_howie():
    s = Svg()
    a = lambda z: (26*z+1) % 37
    b = lambda z: 34*z % 37
    steps = [lambda z: 12*z % 37, lambda z: 10*(z-1) % 37, b, b, b, a, b, a]
    names = ['b^-1', 'a^-1', 'b', 'b', 'b', 'a', 'b', 'a']

    def walk(z):
        path = [z]
        for op in steps:
            path.append(op(path[-1]))
        return path

    path = walk(1)
    s.text(26, 51, 'G7   /   a(z) = 26z + 1     b(z) = 34z     mod 37', INK, 12)
    s.text(614, 51, 'rightmost first', SEC, 10, 'end')
    for k, z in enumerate(path):
        x = 40+70*k
        if k:
            s.arrow(x-53, 108, x-18, 108, SEC, 1, head=5)
            s.text(x-35, 90, names[k-1], SEC, 10, 'middle')
        s.circle(x, 108, 15, BG, INK, 1.3)
        s.text(x, 112, str(z), INK, 12, 'middle')
        s.text(x, 145, str(k), SEC, 10, 'middle')
    s.path('M24 108 H17 V163 H623 V108 H616', GUIDE, 1)
    s.rect(249, 153, 142, 20, BG, BG, 0)
    s.text(320, 167, 'same residue', INK, 11, 'middle')
    s.line(26, 185, 614, 185, GRID, 1)
    cubes = sum(a(a(a(z))) == z for z in range(37))
    closed = sum(walk(z)[-1] == z for z in range(37))
    s.text(26, 212, 'Fixed by a^3: %d / 37' % cubes, SEC, 11)
    s.text(614, 212, 'Fixed by a b a b^3 a^-1 b^-1: %d / 37' % closed, SEC, 11, 'end')
    return figure('PLATE 105 / NINEFOLD LOCK', s,
                  NOTE + 'Follow the second relator from 1 in an affine image of G7. At step seven b fixes zero. '
                  'This drawing does not establish the order of the presented group or model G4.',
                  'Eight operations modulo 37 take 1 through 12, 36, 3, 28, 27, 0 and 0 back to 1.')


def d_thin_flows():
    s = Svg()
    # The midpoint of each cubic is the arithmetic midpoint in x.
    # Choose the two control heights to set the band thickness there.
    def vault(y):
        c = n((4 * y - 116) / 3)
        return 'M32 116 C75 %s 265 %s 308 116' % (c, c)

    for y in (61, 75, 89, 135, 149, 163, 177):
        s.path(vault(y), SEC if y in (75, 149) else INK, 1.1, dash='3 3' if y <= 149 and y >= 135 else None)
    for y in (68, 82, 142, 156, 170):
        s.circle(170, y, 3, BG if y == 142 else INK, INK, 1.2)
    s.path(vault(205), SEC, 1.2)
    s.arrow(185, 204, 156, 204, INK, 1.3)
    s.arrow(146, 75, 157, 75, INK, 1.2, 5)
    s.arrow(146, 163, 157, 163, INK, 1.2, 5)
    s.dot(32, 116, 4)
    s.dot(308, 116, 4)
    s.text(18, 120, 's', INK, 12)
    s.text(319, 120, 't', INK, 12)
    s.text(170, 50, 'reset  /  capacity 2', SEC, 10, 'middle')
    s.text(170, 115, 'ordinary  /  capacity 3', SEC, 10, 'middle')
    s.text(170, 224, 'market return 4', SEC, 10, 'middle')
    s.line(340, 43, 340, 224, GRID)
    s.text(359, 54, 'inflow 4  /  both prices 1', INK, 12)
    for x, label in ((359, 'trader'), (495, 'budget'), (554, 'on s'), (612, 'on t')):
        s.text(x, 84, label, SEC, 10, 'start' if x == 359 else 'end')
    s.line(359, 91, 615, 91, GUIDE)
    for i, (name, budget, src, sink) in enumerate((
            ('reset', 2, 2, 0), ('ordinary', 3, 2, 1), ('return', 4, 0, 4))):
        y = 111 + 22 * i
        s.text(359, y, name)
        for x, val in ((495, budget), (554, src), (612, sink)):
            s.text(x, y, str(val), INK, 11, 'end')
    s.line(359, 165, 615, 165, GUIDE)
    s.text(359, 184, 'supply value', SEC)
    s.text(554, 184, '4', INK, 11, 'end')
    s.text(612, 184, '5', INK, 11, 'end')
    s.text(359, 215, 'Open bead: 1 spent back on t.', SEC, 10)
    return figure('PLATE 106 / THE CLEARING GATE', s,
                  NOTE + 'At equal prices the ordinary trader can spend two units on the source and one on the sink. The return trader spends four on the sink, clearing both goods. Only the two forward arcs carry traffic. This is one fixed configuration, not an equilibrium over time.',
                  'Two parallel arcs carry two units each. The ordinary trader retains one unit of its budget for the sink. Spending matches supply values of four and five.')


def d_four_spheres():
    s = Svg()
    # Section Z = 0 in the stereographic coordinates, one unit = 46 px.
    cx, cy, scale = 154, 134, 46
    d = .75
    r = math.sqrt(1 + d*d)
    for dx, dy in ((1, 0), (0, -1), (-1, 0), (0, 1)):
        x, y = cx + scale*d*dx, cy + scale*d*dy
        s.circle(x, y, scale*r, 'none', SEC, 1.7)
        s.cross(x, y, 3.5, INK, 1.6)
    # Two axial pairs meet at unit radius. The other four pairs have
    # one point on each side of the centre along a diagonal.
    for j in range(4):
        phi = j * math.pi / 2
        s.dot(cx + scale*math.cos(phi), cy - scale*math.sin(phi), 3.5)
        a = phi + math.pi / 4
        h = d / math.sqrt(2)
        for rho in (math.sqrt(1 + h*h) + h, math.sqrt(1 + h*h) - h):
            s.dot(cx + scale*rho*math.cos(a), cy - scale*rho*math.sin(a), 3.5)
    s.line(294, 42, 294, 226, GRID)
    s.text(320, 60, 'Slice at Z = 0', INK, 21)
    s.text(320, 91, 'Centre offset: 3/4', SEC, 18)
    s.text(320, 116, 'Image radius: 5/4', SEC, 18)
    s.line(320, 133, 612, 133, GRID)
    s.cross(328, 157, 4, INK, 1.8)
    s.text(347, 163, '4 centres', INK, 18)
    s.dot(328, 185, 3.5)
    s.text(347, 191, '6 pairs x 2 cuts', INK, 18)
    s.text(320, 219, 'Both poles off slice', SEC, 17)
    return figure('PLATE 107 / FOUR EQUATORS', s,
                  NOTE + 'A flat slice through the four stereographic images for d = 3/4. Each pair of spheres '
                  'shares a circle that crosses this slice twice. The two points common to all four spheres '
                  'are above and below the slice. Only the round metric is used.',
                  'Four circles with centres three quarters of a unit from the origin and radii five quarters. '
                  'Twelve dots mark the intersections of the six pairs of circles.')


def d_brocard():
    s = Svg()
    rows = []
    for k in range(4, 9):
        q = math.factorial(k) // 4
        a = math.isqrt(q)
        m = 2 * a + 1
        rows.append((k, q, a, m, a * (a + 1) - q))

    for cx, (k, q, a, m, short) in zip((101, 283), rows[1:3]):
        cy, unit = 130, 142 / m
        s.text(cx, 49, '%d! + 1 = %d' % (k, 4 * q + 1), INK, 11, 'middle')
        for side in range(4):
            def at(i, j):
                x, y = (i - .5) * unit, (j + .5) * unit
                for _ in range(side):
                    x, y = -y, x
                return cx + x, cy - y

            b = a + 1
            for i in range(1, b):
                s.line(*at(i, 0), *at(i, a), GRID, .8)
            for j in range(1, a):
                s.line(*at(0, j), *at(b, j), GRID, .8)
            outline = [(0, 0), (b, 0)]
            if short:
                outline.extend(((b, a - 1), (b - short, a - 1)))
                s.poly([at(b, a - 1), at(b, a), at(b - short, a)], SEC, .8, dash='2 2')
                for i in range(b - short, b):
                    s.cross(*at(i + .5, a - .5), 1.6, INK, .9)
            outline.extend(((b - short, a), (0, a)))
            s.poly([at(i, j) for i, j in outline], INK if side % 2 else SEC, 1.1, True)
        s.rect(cx - unit / 2, cy - unit / 2, unit, unit, INK, INK, .6)
        s.text(cx, 222, '%d x %d, %d short' % (m, m, 4 * short), SEC, 10, 'middle')

    s.line(375, 43, 375, 223, GRID)
    s.text(392, 51, 'One vane: q = n! / 4', INK, 11)
    s.text(392, 69, 'a = floor(sqrt(q)),  m = 2a + 1', SEC, 10)
    for x, name in zip((403, 456, 513, 555, 611), ('n', 'q', 'a(a+1)', 'm', 'short')):
        s.text(x, 95, name, SEC, 10, 'end')
    s.line(392, 102, 612, 102, GUIDE)
    for i, (k, q, a, m, short) in enumerate(rows):
        for x, val in zip((403, 456, 513, 555, 611), (k, q, a * (a + 1), m, short)):
            s.text(x, 119 + 17 * i, str(val), INK if not short else SEC, 11, 'end')
    s.line(392, 196, 612, 196, GUIDE)
    s.text(392, 215, 'm^2 - (n! + 1) = 4 x short', INK, 11)
    return figure('PLATE 110 / ONE TILE LEFT', s,
                  NOTE + 'Four rectangles turn around one solid cell. At n = 5 each has 30 tiles. '
                  'At n = 6 each has 180 tiles for 182 places; crosses mark the eight vacancies. '
                  'The table checks only n = 4 through 8, not the general classification in the paper.',
                  'A complete 11 by 11 pinwheel next to a 27 by 27 pinwheel with two missing cells at each corner, and five factorial checks.')


def d_birkhoff():
    s = Svg()
    cx, cy, radius = 139, 134, 91
    s.circle(cx, cy, radius, 'none', INK, 2.2)
    s.circle(cx, cy, radius / 2, 'none', GUIDE, 1.4, '3 4')
    # Labels are return numbers. Only the first rotation is shown as an
    # arc; this is a plan of the section, not a flattened flow trajectory.
    def at(deg, r):
        a = math.radians(deg)
        return cx + r * math.cos(a), cy - r * math.sin(a)

    s.dot(cx, cy, 2.2, SEC)
    s.line(cx, cy, *at(0, radius / 2), GUIDE, 1.4)
    s.line(cx, cy, *at(144, radius / 2), GUIDE, 1.4)
    s.poly([at(i, 32) for i in range(0, 137, 4)], INK, 2)
    s.arrow(*at(136, 32), *at(144, 32), INK, 2, 7)
    for j in range(5):
        angle = 144 * j % 360
        x, y = at(angle, radius / 2)
        s.circle(x, y, 5, INK if j <= 1 else BG, INK, 2)
        x, y = at(angle, 68)
        s.text(x, y + 6, '0,5' if not j else str(j), INK, 18, 'middle')

    s.line(261, 42, 261, 226, GRID)
    s.text(288, 62, 'ONE DISK / FIVE RETURNS', SEC, 19)
    s.text(288, 99, 'Time per return: 2 pi', INK, 21)
    s.text(288, 130, 'Advance: 144 degrees', INK, 21)
    s.line(288, 148, 616, 148, GRID)
    s.text(288, 178, '5 x 144 = 720 degrees', INK, 21)
    s.text(288, 211, 'Two turns back to 0', SEC, 19)
    return figure('PLATE 112 / THE FIFTH LANDING', s,
                  NOTE + 'Plan view of one projected return disk. The outer circle is a periodic orbit. '
                  'Starting at 0, read the numbered hits on the dashed circle. The arrow gives the first angular '
                  'advance, not the path in space. The fifth return coincides with the start in this example.',
                  'Return numbers around the disk counterclockwise from the right: 0 and 5 together, then 3, 1, 4, 2. '
                  'Each return advances 144 degrees in time 2 pi.')


def d_anarchy():
    s = Svg()
    leaves = 8
    pairs = leaves * (leaves - 1) // 2
    price = 1.5
    hub = (169, 196)
    ports = [(36 + 38 * j, 131) for j in range(leaves)]
    for span in range(1, leaves):
        for j in range(leaves - span):
            x, y = ports[j]
            r = span * 19
            h = 82 * span / 7
            outer = span == leaves - 1
            s.path('M%s %s A%s %s 0 0 1 %s %s' % (n(x), n(y), n(r), n(h), n(x + 2 * r), n(y)),
                   INK if outer else GUIDE, 1.7 if outer else .8, dash='5 3' if outer else '2 3')
    for j, pt in enumerate(ports):
        outer = j in (0, leaves - 1)
        s.line(*hub, *pt, INK if outer else SEC, 2.2 if outer else 1)
        s.circle(*pt, 3.6, INK if outer else BG, INK, 1.2)
    s.dot(*hub, 4)
    s.text(169, 218, 'hub buys 8 links', SEC, 11, 'middle')
    s.text(27, 146, 'A', INK, 11, 'middle')
    s.text(311, 146, 'B', INK, 11, 'middle')
    s.line(332, 43, 332, 224, GRID)
    s.text(352, 54, '9 players  /  link price 1.5', SEC, 11)
    for x, label in ((476, 'links'), (542, 'hops'), (614, 'total')):
        s.text(x, 80, label, SEC, 10, 'end')
    s.line(352, 87, 616, 87, GUIDE)
    rows = [('star', leaves, 2 * leaves + 4 * pairs),
            ('clique', leaves + pairs, leaves * (leaves + 1))]
    for j, (label, links, hops) in enumerate(rows):
        y = 106 + 21 * j
        s.text(352, y, label)
        s.text(476, y, str(links), INK, 11, 'end')
        s.text(542, y, str(hops), INK, 11, 'end')
        s.text(614, y, n(links * price + hops), INK, 12, 'end')
    s.line(352, 138, 616, 138, GUIDE)
    s.text(352, 159, 'If A buys the arch to B', SEC, 11)
    s.text(352, 181, 'A pays     1.5 - 1 = +0.5', INK, 12)
    s.text(352, 201, 'All pay    1.5 - 2 = -0.5', INK, 12)
    s.text(352, 224, '28 such savings: 140 - 14 = 126', SEC, 11)
    return figure('PLATE 113 / A FARE FOR TWO', s,
                  NOTE + 'Solid links form the star. Each dashed arch is a possible purchase. The outer one saves a hop for A and another for B, but only one buyer gets to deduct a hop from the price. The strict star costs 10/9 of optimum here. This finite comparison does not establish the unbounded result.',
                  'Eight spokes and twenty-eight possible links between leaves. At price 1.5 the star costs 140 and the optimal clique costs 126.')


def d_four_ranks():
    s = Svg()
    ballots = ('ADEB', 'BDEC', 'CDEA')
    names = 'ABCDE'

    def row_loss(k, rival, x):
        p = [Fraction(35 - x, 105)] * 3 + [Fraction(x, 35), Fraction(0)]
        total = Fraction(0)
        for ballot in ballots:
            order = ballot[:k]
            r = order.find(rival)
            below = order[r + 1:] if r >= 0 else ''
            prob = sum((p[i] for i, b in enumerate(names)
                        if b != rival and (b in below or b not in order)), Fraction(0))
            total += prob / (r + 1 if r >= 0 else k + 1)
        return total / 3

    s.text(21, 53, 'Three ballots', INK, 11)
    s.text(21, 72, 'rank', SEC, 10)
    for j in range(4):
        x = 65 + j * 25
        s.text(x, 72, str(j + 1), SEC, 10, 'middle')
        for i, ballot in enumerate(ballots):
            s.text(x, 98 + 23 * i, ballot[j], INK if j == 3 else SEC, 12, 'middle')
    s.rect(129, 82, 22, 69, 'none', INK, 1)
    s.text(21, 180, 'D gets x/35', INK, 11)
    s.text(21, 198, 'A,B,C split the rest', SEC, 10)
    s.text(21, 216, 'E gets zero', SEC, 10)
    s.line(170, 42, 170, 222, GRID)
    for i, (k, x) in enumerate(((3, 5), (4, 7))):
        cx = 287 + i * 219
        s.text(cx, 52, '%d ranks, x = %d' % (k, x), INK, 11, 'middle')
        loss = [row_loss(k, a, x) for a in names]
        peak = max(loss)
        radius = 318 * float(peak)
        arc = [(cx + radius * math.sin(j / 48), 168 - radius * math.cos(j / 48)) for j in range(-52, 53)]
        s.poly(arc, GUIDE, 1)
        for j, value in enumerate(loss):
            a = (j - 2) * .49
            dx, dy = math.sin(a), -math.cos(a)
            r = 318 * float(value)
            u, v = cx + dx * r, 168 + dy * r
            s.line(cx, 168, u, v, SEC, 1.2)
            s.circle(u, v, 3.1, INK if value == peak else BG, INK)
            s.text(cx + dx * (radius + 13), 171 + dy * (radius + 13), names[j], SEC, 10, 'middle')
        s.dot(cx, 168, 2.3)
        s.text(cx, 195, 'peak = %s' % peak, INK, 11, 'middle')
        s.text(cx, 214, 'E = %s' % loss[4], SEC, 10, 'middle')
    return figure('PLATE 114 / THE FOURTH FOLD', s,
                  NOTE + 'Hide or reveal the boxed column. At each balance point four rivals meet the outer arc. '
                  'The three-place profile is from Section 2.3; the cyclic fourth choices are an illustrative completion. These two losses are profile-specific.',
                  'Three ballots and two fans showing losses of two sevenths at three ranks and four fifteenths at four ranks, each at its own lottery.')


def d_cheng_yau():
    s = Svg()
    s.text(20, 48, 'Plan at a = 0', INK, 11)
    s.text(292, 48, 'z^4 + v^2 = h', SEC, 11, 'end')
    s.line(310, 40, 310, 222, GRID)
    cx, cy, scale = 148, 137, 73
    s.line(57, cy, 240, cy, GUIDE, 1)
    s.line(cx, 55, cx, 220, GUIDE, 1)
    s.text(246, cy + 4, 'z', SEC)
    s.text(cx + 7, 62, 'v', SEC)
    for k in range(5):
        h = 2 ** (-k)
        r, b = h ** .25, h ** .5
        ink = INK if k in (0, 4) else GUIDE
        pts = []
        for i in range(160):
            t = math.pi * i / 80
            c = math.cos(t)
            pts.append((cx + scale * r * c, cy - scale * b * math.sin(t) * math.sqrt(1 + c * c)))
        s.poly(pts, ink, 1.4 if k in (0, 4) else .8, True)
        for sign in (-1, 1):
            s.dot(cx + sign * scale * r, cy, 2, ink)
            s.dot(cx, cy + sign * scale * b, 2, ink)
    s.dot(cx, cy, 2.6)
    s.line(221, 137, 240, 93, SEC, .8)
    s.text(244, 96, 'h = 1', SEC, 10)
    s.poly([(cx, cy + scale / 4), (200, 203), (223, 203)], SEC, .8)
    s.text(227, 207, 'h = 1/16', SEC, 10)
    s.text(328, 48, 'Contact through the pin', INK, 11)
    s.text(618, 48, 'L = diag(0,1)', SEC, 10, 'end')
    ox, oy, dx, dy = 374, 175, 211, 105
    s.axes(ox, oy, dx + ox + 15, oy - dy - 10)
    s.text(363, 73, '1', SEC, 10, 'end')
    s.text(363, oy - dy / 16 + 3, '1/16', SEC, 10, 'end')
    for h in (1, 1 / 16):
        s.line(ox, oy - dy * h, ox + dx * h ** .25, oy - dy * h, GUIDE, 1, '3 3')
    for power, ink in ((2, SEC), (4, INK)):
        s.poly([(ox + dx * i / 96, oy - dy * (i / 96) ** power) for i in range(97)], ink, 1.6)
        x = ox + dx * (1 / 16) ** (1 / power)
        s.line(x, oy - dy / 16, x, oy + 4, ink, 1)
        s.dot(x, oy - dy / 16, 2.5, ink)
        s.text(x, 191, '1/%d' % (4 if power == 2 else 2), ink, 10, 'middle')
    s.dot(ox, oy, 2.5)
    s.dot(ox + dx, oy - dy, 2.5)
    s.text(ox, 191, '0', SEC, 10, 'middle')
    s.text(ox + dx, 191, '1', SEC, 10, 'middle')
    s.text(496, 113, 'v^2', SEC, 11, 'end')
    s.text(570, 141, 'z^4', INK)
    s.text(328, 218, 'At h = 1/16:  |z| = 1/2  or  |v| = 1/4  on axes', SEC, 10)
    return figure('PLATE 115 / A QUARTIC KISS / TWO ORDERS OF CONTACT', s,
                  NOTE + 'In a real slice of the local model, lowering the cut from 1 to 1/16 halves '
                  'the quartic radius and quarters the quadratic radius. The Levi form on the complex '
                  'tangent space loses one direction at the pin.',
                  'Nested level curves and two axial profiles show fourth and second order contact at the origin.')


def d_bernstein():
    s = Svg()
    s.line(320, 40, 320, 226, GRID)
    for cx, a in ((160, 0), (480, .75)):
        s.text(cx, 58, 'a = 0' if not a else 'a = 3/4', INK, 21, 'middle')
        # Superimpose the two diagonal profiles using x as the horizontal
        # coordinate. In both panels the common height 1/4 is at y = 135.
        for sign in ((1, -1) if a else (1,)):
            pts = []
            for j in range(81):
                x = (j - 40) / 40
                pts.append((cx + 126 * x, 135 - 44 * (.5 * x + sign * a * x * x)))
            if a:
                s.line(*pts[0], *pts[-1], SEC, 2, '6 4')
            s.poly(pts, INK, 2.5)
            for x, y in (pts[0], pts[-1]):
                s.dot(x, y, 3.5)
        if a:
            s.line(cx, 135 - 44 * a, cx, 135 + 44 * a, INK, 2)
            for sign in (-1, 1):
                s.circle(cx, 135 + sign * 44 * a, 5, BG, INK, 2)
        s.dot(cx, 135, 4)
        s.text(cx, 222, 'Gap = 0' if not a else 'Gap = 3/2', INK, 20, 'middle')
    return figure('PLATE 116 / THE SPLIT MIDPOINT', s,
                  NOTE + 'Two cuts of f(x,y) = 1/4 + x/2 + axy along y = x and y = -x, superimposed against x '
                  'from -1 to 1. The solid profiles share the central dot. The open circles mark the midpoints '
                  'of the dashed chords. On the affine graph both cuts and both chords coincide in this view.',
                  'For a = 0 the two profiles give one inclined line. For a = 3/4 the two parabolas touch at '
                  'height 1/4 while their chord midpoints sit at heights 1 and -1/2, a distance of 3/2 apart.')


def d_automaton():
    s = Svg()
    word = '110111010110'
    names = 'SABCDF'
    rules = {'0': ('S', 'B', 'D', 'D', '', ''),
             '1': ('SA', 'BC', 'D', '', 'F', '')}
    k = 8
    counts = [{'S': 1}]
    edges = [[]]
    for bit in word[:k + 1]:
        layer, links = {}, []
        for q, count in counts[-1].items():
            for r in rules[bit][names.index(q)]:
                layer[r] = layer.get(r, 0) + count
                links.append((q, r))
        counts.append(layer)
        edges.append(links)
    win = [set() for _ in range(k + 1)]
    win[k].add('F')
    for i in range(k, 0, -1):
        win[i - 1] = {q for q, r in edges[i] if r in win[i]}

    def pos(i, q):
        return 46 + 45 * i, 68 + 28 * names.index(q)

    for q in names:
        x, y = pos(0, q)
        s.text(20, y + 4, q, SEC, 11)
        s.line(x, y, pos(k, q)[0], y, GRID, .8, '2 4')
    for i in range(k + 1):
        x, y = pos(i, 'S')
        s.text(x, 49, word[i - 1] if i else '-', INK if i else SEC, 11, 'middle')
        s.line(x, 56, x, 218, GUIDE if i == k else GRID, 1)
    for i in range(1, k + 1):
        for q, r in edges[i]:
            x0, y0 = pos(i - 1, q)
            x1, y1 = pos(i, r)
            on = r in win[i]
            s.path('M%d %d C%d %d %d %d %d %d' % (x0, y0, x0 + 17, y0, x1 - 17, y1, x1, y1),
                   INK if on else SEC, 1.9 if on else .85)
    for i in range(k + 1):
        for q, count in counts[i].items():
            x, y = pos(i, q)
            ink = INK if q in win[i] else SEC
            if q == 'F':
                s.circle(x, y, 10, BG, ink, 1)
                s.circle(x, y, 7.5, BG, ink, 1)
            if count > 1:
                s.dot(x, y - 3, 1.9, ink)
                s.dot(x, y + 3, 1.9, ink)
            else:
                s.dot(x, y, 2.9 if q in win[i] else 2.3, ink)
    s.line(430, 40, 430, 223, GRID)
    s.text(446, 49, 'After %d bits' % k, INK, 11)
    for j, q in enumerate(names):
        x = 455 + 30 * j
        s.text(x, 72, q, SEC, 10, 'middle')
        s.text(x, 89, str(counts[k].get(q, 0)), INK, 12, 'middle')
    s.line(446, 100, 621, 100, GUIDE)
    s.text(446, 118, '%d states, %d runs' % (len(counts[k]), sum(counts[k].values())), SEC)
    s.text(446, 136, '%d runs end at F' % counts[k]['F'], INK)
    s.text(446, 157, 'S - A - B - D - F', INK, 10)
    s.text(446, 172, 'S - A - C - D - F', INK, 10)
    s.line(446, 184, 621, 184, GUIDE)
    s.text(446, 201, 'Next bit: %s' % word[k], SEC)
    s.text(446, 218, '%d runs end at F' % counts[k + 1].get('F', 0), INK)
    return figure('PLATE 117 / THE FORKED FAN / ONE COLUMN PER BIT', s,
                  NOTE + 'Read from left to right. The bright runs wait at S for four bits, fork at A '
                  'and meet at D. Two dots indicate two runs at one state. The next zero leaves F empty. '
                  'This is a direct traversal, not the randomized algorithm in the paper.',
                  'The prefix 11011101 has two accepting runs through a six-state automaton. Appending zero rejects.')


def d_additive_basis():
    s = Svg()
    bases = [((1, 0), (1, 2)), ((0, 1), (2, 1)), ((1, 1), (0, 2)), ((2, 0), (2, 2))]
    chosen = [v for v, _ in bases]
    counts = [[0] * 9 for _ in range(2)]
    for mask in range(16):
        terms = [v for i, v in enumerate(chosen) if mask & (1 << i)]
        x = sum(a for a, b in terms) % 3
        y = sum(b for a, b in terms) % 3
        counts[mask // 8][3 * y + x] += 1

    s.text(22, 51, 'Four bases over F_3', INK, 11)
    for x, title in zip((22, 58, 119, 176), ('bit', 'take', 'leave', 'det')):
        s.text(x, 77, title, SEC, 10)
    s.line(22, 85, 197, 85, GUIDE)
    for i, ((a, b), (c, d)) in enumerate(bases):
        y = 104 + i * 23
        s.text(22, y, str(1 << i), SEC)
        s.text(58, y, '(%d,%d)' % (a, b), INK)
        s.text(119, y, '(%d,%d)' % (c, d), SEC)
        s.text(185, y, str((a * d - b * c) % 3), INK, 11, 'middle')
    s.line(22, 184, 197, 184, GUIDE)
    s.text(22, 204, 'determinants modulo 3', SEC, 10)
    s.line(216, 42, 216, 221, GRID)

    for stage, cx in enumerate((318, 536)):
        s.text(cx, 51, ('First 8 subsets', 'All 16 subsets')[stage], INK, 11, 'middle')
        total = 0
        for i in range(3):
            u, v = cx + 48 * (i - 1), 128 - 43 * (i - 1)
            s.line(cx - 48, v, cx + 48, v, GUIDE)
            s.line(u, 85, u, 171, GUIDE)
            s.text(u, 199, str(i), SEC, 10, 'middle')
            s.text(cx - 76, v + 3, str(i), SEC, 10, 'middle')
        s.text(cx + 74, 199, 'x', SEC, 10)
        s.text(cx - 76, 67, 'y', SEC, 10, 'middle')
        for j, first in enumerate(counts[0]):
            value = first + stage * counts[1][j]
            total += int(value > 0)
            u, v = cx + 48 * (j % 3 - 1), 128 - 43 * (j // 3 - 1)
            s.circle(u, v, 13, BG, INK if value else SEC, 1, None if value else '3 3')
            if stage and not first:
                s.circle(u, v, 16.5, 'none', INK, 1.2)
            s.text(u, v + 4, str(value), INK if value else SEC, 12, 'middle')
        s.text(cx, 222, '%d / 9 sites' % total, INK, 11, 'middle')
    s.arrow(392, 128, 439, 128, SEC, 1.1)
    s.text(415, 109, 'add copy', SEC, 9, 'middle')
    s.text(415, 149, '+ (2,0)', INK, 10, 'middle')
    return figure('PLATE 118 / NINE LANDINGS', s,
                  NOTE + 'Each number counts subsets, including the empty one at (0,0). '
                  'Adding the shifted copy keeps the original eight sums and supplies eight more. '
                  'Double rings mark the two newly reached sites. This is one choice of four bases in dimension two, not the general argument.',
                  'Four ordered bases and two three by three arrays of subset counts. The shift by (2,0) fills (2,0) and (0,2).')


def d_turan():
    s = Svg()
    eps = Fraction(20, 10**9)
    wx, wq, ws = 3 * eps, 152 * eps, Fraction(1, 2) - 316 * eps
    eta = 389 * eps / (2 * ws)
    gain = 6 * wx**3
    loss = 3 * ws * (eta * wq)**2
    ratio = float(loss / gain)
    top, base = 71, 191

    def point(i, t, direction=0):
        angle = 2 * math.pi * (i + 2 * direction * t) / 3
        radius = 92 * (1 + .07 * math.sin(2 * math.pi * t))
        return (137 + radius * math.sin(angle),
                base + (top - base) * t + 12 * math.cos(angle))

    s.text(20, 47, 'SIX ORDERS  /  THREE SLOTS', SEC, 10)
    for i in range(3):
        s.line(*point(i, 0), *point(i, 1), GUIDE)
        for d in (-1, 1):
            path = [point(i, j / 96, d) for j in range(97)]
            s.poly(path, INK if d == 1 else SEC, 1.2)
            s.arrow(*path[11], *path[15], INK if d == 1 else SEC, 1, 5)
    for t in (0, .5, 1):
        p = [point(i, t) for i in range(3)]
        s.poly(p, GUIDE, 1, True)
        for i, (x, y) in enumerate(p):
            s.dot(x, y, 2.4)
            if t == 0:
                s.text(x, y + 17, 'X%d' % (i + 1), INK, 10, 'middle')
    collar = [point(i, ratio) for i in range(3)]
    s.poly(collar, INK, 1.4, True, 'none', '4 3')
    for x, y in collar:
        s.circle(x, y, 3.8, BG, INK, 1.3)
    y = base - (base - top) * ratio
    s.line(259, top, 259, base, GUIDE)
    s.line(259, top, 259, y, INK, 2.2)
    for h, label in ((top, 'G'), (y, 'L'), (base, '0')):
        s.line(252, h, 266, h, INK, 1.3)
        s.text(273, h + 4, label, INK, 11)
    s.text(273, (top + y) / 2 + 3, 'gap', SEC, 9)
    s.line(309, 42, 309, 222, GRID)
    s.text(326, 49, 'SOURCE   /   every integer k >= 5', SEC, 10)
    s.text(326, 69, 'pi(K_k^3) > 1 - 4/(k-1)^2', INK, 13)
    s.text(326, 86, 'k = 4 remains open.', SEC, 10)
    s.line(326, 98, 616, 98, GRID)
    s.text(326, 115, 'k = 5   /   epsilon = 20 x 10^-9', SEC, 10)
    for i, (label, term) in enumerate((('G  added', gain), ('L  lost', loss), ('G-L', gain - loss))):
        row = 137 + 19 * i
        s.text(326, row, label, INK, 11)
        s.text(431, row, '%.6f x 10^-21' % float(term * 10**21), INK, 11)
    s.text(326, 199, 'Collar height L/G = %.4f' % ratio, SEC, 10)
    s.text(326, 218, 'Expected edge fraction = 3/4 + (G-L)', INK, 11)
    return figure('PLATE 119 / A MARGIN OF ICE', s,
                  NOTE + 'Six paths represent the six orders of the added triple of classes, not six edges '
                  'on a finite vertex set. The dashed collar compares the loss with the gain in the source '
                  'construction for k = 5. The strict density bound for all k >= 5 is the source theorem; '
                  'the drawing does not establish clique exclusion or the limit.',
                  'Six rising strands, a dashed loss collar below the gain mark, and the positive difference at k = 5.')


def d_permanent():
    from itertools import permutations, combinations
    s = Svg()
    rows = ((1, 1, 1, 0, 0), (1, -1, -1, 1, 0), (0, 1, 1, -1, 1))
    teeth = ('345', '145', '135', '134', '234', '123', '235', '125', '124', '245')
    reach = [min(sum(any(r[j] for r in group) for j in range(5))
                 for group in combinations(rows, k)) for k in (1, 2, 3)]
    s.text(20, 50, 'TEN COLUMN CHOICES   /   x = -1', SEC, 10)
    base, unit = 134, 16
    for k in range(-2, 5):
        y = base - unit * k
        s.line(35, y, 362, y, SEC if k == 0 else GRID, 1)
        s.text(27, y + 3, str(k), SEC, 9, 'end')
    live = 0
    for i, label in enumerate(teeth):
        x = 54 + 32 * i
        products = [rows[0][a] * rows[1][b] * rows[2][c]
                    for a, b, c in permutations(int(d) - 1 for d in label)]
        total = sum(products)
        live += int(total != 0)
        for sign in (1, -1):
            count = products.count(sign)
            if not count:
                continue
            y = base - sign * unit * count
            s.path('M%d %d Q%d %d %d %d Q%d %d %d %d Z' %
                   (x, base, x - 16, (base + y) // 2, x, y,
                    x + 16, (base + y) // 2, x, base), SEC, 1, BG)
            for j in range(1, count):
                h = base - sign * unit * j
                s.line(x - 5, h, x + 5, h, GUIDE, 1)
        if total:
            s.line(x, base, x, base - unit * total, INK, 1.6)
            s.dot(x, base - unit * total, 2.6)
        else:
            s.circle(x, base, 3.2, BG, INK, 1.3)
        s.text(x, 187, label, SEC, 10, 'middle')
        s.text(x, 205, str(total), INK, 11, 'middle')
    s.text(20, 225, 'Signed products above / below; dot = sum, ring = zero.', SEC, 9)
    s.line(380, 43, 380, 222, GRID)
    s.text(398, 50, 'ROWS   /   columns 1 through 5', SEC, 10)
    s.path('M411 63 H405 V126 H411 M584 63 H590 V126 H584', SEC)
    for i, row in enumerate(rows):
        for j, w in enumerate(row):
            s.text(427 + 35 * j, 78 + 20 * i, str(w), INK if w else GUIDE, 12, 'middle')
    s.text(398, 147, 'Min reach: %d, %d, %d' % tuple(reach), SEC, 10)
    s.text(398, 165, 'Required:  1, 3, 5', SEC, 10)
    s.text(398, 189, '135:  -1 + 1 = 0', INK, 11)
    s.text(398, 205, '145:   1 survives', INK, 11)
    s.text(398, 225, '%d of 10 permanents are nonzero.' % live, SEC, 10)
    return figure('PLATE 120 / COUNTERPLUME', s,
                  NOTE + 'At x = -1, the ten teeth show the signed products for all choices of three columns. '
                  'The two products on 135 cancel, while 145 has one nonzero product. The reach test covers '
                  'all seven nonempty row sets of this matrix only. The source theorem is an existence result '
                  'over fields of characteristic zero.',
                  'Ten paired quills and a three by five matrix. Seven permanents are nonzero at x = -1.')


# ------------------------------------------------------------------ Three Ants, One Hem
ANT_STEPS = ((0, 1), (1, 0), (0, -1), (-1, 0))


def ant_walk(seed, skip, count):
    """Run one seed. Return (x, y, heading on entry, left turn) for count steps after the first skip."""
    west, north = seed['upperLeft']
    black = {(west + col, north - row) for row, mask in enumerate(seed['rows'])
             for col in range(seed['width']) if int(mask, 16) >> col & 1}
    x, y, heading = seed['start']
    h, size, out = 'NESW'.index(heading), len(black), []
    for t in range(skip + count):
        left = (x, y) in black
        if t >= skip:
            out.append((x, y, h, left))
        black ^= {(x, y)}
        h = (h + (-1 if left else 1)) % 4
        x, y = x + ANT_STEPS[h][0], y + ANT_STEPS[h][1]
    return size, out


def d_langton_ant():
    import json
    from pathlib import Path
    s = Svg()
    lap = 2488
    seeds = json.loads(Path(__file__).with_name('langton_seeds.json').read_text(encoding='utf-8'))
    rows, held, late = [], [], []
    for seed in seeds.values():
        size, walk = ant_walk(seed, 0, lap)
        held.append([w[3] for w in walk])
        if seed['delay']:
            walk = ant_walk(seed, seed['delay'], lap)[1]
        else:
            path = walk
        late.append([w[3] for w in walk])
        rows.append((size, seed['delay']))
    together = sum(len(set(t)) == 1 for t in zip(*held))
    after = sum(len(set(t)) == 1 for t in zip(*late))

    # Two pixels per cell puts the midpoint of every cell edge on a whole pixel.
    ox, oy, seen, d, pen = 150, 132, set(), [], None
    for x, y, h, left in path:
        g = (h + (-1 if left else 1)) % 4
        (a, b), (u, v) = ANT_STEPS[h], ANT_STEPS[g]
        p, q = (ox + 2 * x - a, oy - 2 * y + b), (ox + 2 * x + u, oy - 2 * y - v)
        arc = (x, y, frozenset((p, q)))
        if arc in seen:
            continue
        seen.add(arc)
        if p != pen:
            d.append('M%d %d' % p)
        d.append('a1 1 0 0 %d %d %d' % (not left, q[0] - p[0], q[1] - p[1]))
        pen = q
    s.path(''.join(d), INK, 1.1)

    s.line(272, 42, 272, 222, GRID)
    s.text(420, 50, 'black squares', SEC, 11, 'end')
    s.text(612, 50, 'own steps before lap 0', SEC, 11, 'end')
    s.line(292, 62, 612, 62, GRID)
    for y, (size, delay) in zip((92, 132, 172), rows):
        s.text(420, y, str(size), INK, 22, 'end')
        s.text(612, y, format(delay, ','), INK, 22, 'end')
    s.line(292, 188, 612, 188, GRID)
    s.text(292, 207, 'Next %s turns agree' % format(after, ','), INK, 13)
    s.text(292, 224, 'Clocks started together: %d agree' % together, SEC, 11)
    return figure('PLATE 108 / THREE ANTS, ONE HEM', s,
                  NOTE + 'The 741-square board makes the next 2,488 turns shown here. The 385- and 487-square boards make '
                  'the same turns after 17,542 and 18,487 steps of their own. If all three clocks start together, only 649 '
                  'of those turns agree across the three boards. The browser compares eight laps, not the infinite walk.',
                  'One square lap drawn from 2,488 quarter-circles. Beside it a table gives the delays: 741 black squares, '
                  '0 steps; 385, 17,542 steps; 487, 18,487 steps.')


# ------------------------------------------------------------------ Back by Twelve
def d_sha_av():
    s = Svg()
    steps, columns = (12, 24, 36, 48), (200, 310, 420, 530)
    s.text(24, 56, 'Step', SEC, 13)
    for k, x in zip(steps, columns):
        s.text(x, 56, str(k), SEC, 13, 'middle')
    s.line(16, 66, 624, 66, GRID)
    for y, label, orders in ((96, 'C12 x C4', (12, 4)), (160, 'C48', (48,))):
        s.text(24, y + 6, label, INK, 17)
        s.line(columns[0], y, columns[-1], y, GUIDE)
        size = math.prod(orders)
        for k, x in zip(steps, columns):
            # k kills gcd(k, m) classes in a cyclic group of order m.
            back = math.prod(math.gcd(k, m) for m in orders)
            full = back == size
            s.circle(x, y, 20, INK if full else BG, INK if full else SEC, 1.4)
            s.text(x, y + 6, str(back), BG if full else INK, 17, 'middle')
    s.line(16, 194, 624, 194, GRID)
    s.text(24, 217, '48 classes in both groups', INK, 13)
    s.text(616, 217, 'Filled: all 48 at zero', SEC, 11, 'end')
    return figure('PLATE 123 / BACK BY TWELVE', s,
                  NOTE + 'Each circle gives the number of classes back at zero after that many steps. Both groups have 48 '
                  'classes. In C12 x C4 the first common return is step 12. In C48 it is step 48. These are model groups, '
                  'not Tate-Shafarevich groups computed from a variety.',
                  'At steps 12, 24, 36 and 48, C12 x C4 has 48, 48, 48 and 48 classes at zero. C48 has 12, 24, 12 and 48.')


# ------------------------------------------------------------------ Its Own Reflection
def d_elliptic_rh():
    s = Svg()
    X = lambda re: 150 + 130 * float(re)
    gap = Fraction(3, 8)
    s.text(620, 43, 'sum', SEC, 10, 'end')
    for m, y in zip(range(1, 5), (56, 94, 132, 170)):
        c = Fraction(m + 1, 2)
        a, b = c - gap, c + gap
        s.text(24, y + 6, 'm = %d' % m, INK, 17)
        s.line(X(a) + 7, y, X(b) - 7, y, GUIDE)
        s.line(X(c), y - 12, X(c), y + 12, INK, 2)
        for re, dx, anchor in ((a, -13, 'end'), (b, 13, 'start')):
            s.circle(X(re), y, 7, BG, INK, 1.5)
            s.text(X(re) + dx, y + 4, fs(re), SEC, 12, anchor)
        s.text(620, y + 6, fs(a + b), INK, 17, 'end')
    s.line(X(0), 196, X(3.5), 196, SEC)
    for j in range(8):
        x = X(j / 2)
        s.line(x, 192, x, 200, SEC)
        s.text(x, 212, fs(Fraction(j, 2)), INK if 2 <= j <= 5 else SEC, 11, 'middle')
    s.text(24, 212, 'Re(s)', SEC, 11)
    s.text(24, 230, 'Open circles are test points, not zeros.', SEC, 11)
    return figure('PLATE 124 / ITS OWN REFLECTION', s,
                  NOTE + 'For the m-th symmetric power the line is Re(s) = (m + 1)/2. Each row places a test pair 3/8 to '
                  'either side. The two real parts add to m + 1. The open circles are test points, not zeros of an L-function.',
                  'Four rows for m = 1 to 4 on one ruler. The centres are 1, 3/2, 2 and 5/2, and the sums of the mirrored '
                  'pairs are 2, 3, 4 and 5.')


# ------------------------------------------------------------------ The Fixed Pair
def quadric_points(n, form):
    """Projective points of form = zw over the field with 2^n elements, 1 <= n <= 4."""
    q, modulus = 1 << n, (0, 0b11, 0b111, 0b1011, 0b10011)[n]

    def mul(a, b):
        r = 0
        while b:
            if b & 1:
                r ^= a
            a, b = a << 1, b >> 1
            if a & q:
                a ^= modulus
        return r

    # zw = c has 2q - 1 solutions for c = 0 and q - 1 for every other c.
    affine = sum(q - 1 if form(mul, x, y) else 2 * q - 1 for x in range(q) for y in range(q))
    return (affine - 1) // (q - 1)


def d_tate_divisors():
    s = Svg()
    columns = (250, 350, 450, 560)
    s.text(24, 56, 'Field', SEC, 13)
    for n, x in enumerate(columns, 1):
        s.text(x, 56, 'F%d' % 2 ** n, SEC, 13, 'middle')
    s.line(16, 66, 624, 66, GRID)
    for y, label, action, form in (
            (92, 'x^2 + xy + y^2 = zw', 'families swap over F2, F8', lambda mul, x, y: mul(x, x) ^ mul(x, y) ^ mul(y, y)),
            (160, 'xy = zw', 'families fixed', lambda mul, x, y: mul(x, y))):
        s.text(24, y - 2, label, INK, 13)
        s.text(24, y + 14, action, SEC, 11)
        s.text(24, y + 30, 'fixed rank', SEC, 11)
        for n, x in enumerate(columns, 1):
            q = 2 ** n
            count = quadric_points(n, form)
            # N = q^2 + tq + 1; an involution of trace t on two classes fixes a space of dimension (2 + t)/2.
            trace = (count - q * q - 1) // q
            s.text(x, y, str(count), INK, 22, 'middle')
            s.text(x, y + 26, str((2 + trace) // 2), SEC, 16, 'middle')
    s.line(16, 134, 624, 134, GRID)
    s.line(16, 200, 624, 200, GRID)
    s.text(24, 220, 'Large: points. Small: rank of the fixed classes.', SEC, 11)
    return figure('PLATE 125 / THE FIXED PAIR', s,
                  NOTE + 'The first row counts points on x^2 + xy + y^2 = zw. Frobenius swaps its two families of lines over '
                  'F2 and F8 and fixes each family over F4 and F16. The second row counts points on xy = zw, where each '
                  'family is fixed over all four fields. The small numbers give the rank of the fixed classes, not the '
                  'number of classes. These quadrics are classical examples, not a test of the general theorem.',
                  'Over F2, F4, F8 and F16 the first quadric has 5, 25, 65 and 289 points, and its fixed classes have rank '
                  '1, 2, 1 and 2. The second has 9, 25, 81 and 289 points, and its fixed classes have rank 2 each time.')
