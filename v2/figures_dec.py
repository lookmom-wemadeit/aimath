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
