#!/usr/bin/env python3
"""Browser-study illustrations for the pre2026 batch, 640x240 monochrome SVG figures.

Each d_<id>() returns one <figure class="paper-fig"> built with tools/paper_diagrams.py primitives. Numbers are
computed here from the stated finite objects. ASCII only; no raw TeX.
"""
import math
from paper_diagrams import Svg, figure, INK, SEC, GRID, GUIDE, BG, BORDER, n

NOTE = 'Illustration for this browser study, not a source figure. '


# ------------------------------------------------------------------ 01 Continued fractions
def d_ramanujan_machine():
    s = Svg()
    A = [2, 1, 2, 1, 1, 4, 1, 1, 6]
    p1, q1, p2, q2 = 1, 0, 0, 1
    cv = []
    for a in A:
        p, q = a * p1 + p2, a * q1 + q2
        p2, q2, p1, q1 = p1, q1, p, q
        cv.append((p, q))
    f = {pq: pq[0] / pq[1] for pq in cv}
    lo, hi = f[(8, 3)], f[(11, 4)]
    v197, e = f[(19, 7)], math.e
    assert lo < v197 < e < hi
    # top: number line 2.60 .. 2.80
    X0, X1, Y1 = 48, 592, 78
    px = lambda v: X0 + (v - 2.6) / 0.2 * (X1 - X0)
    s.line(X0, Y1, X1, Y1, SEC)
    for t in (2.6, 2.65, 2.7, 2.75, 2.8):
        s.line(px(t), Y1 - 3, px(t), Y1 + 3, SEC)
        s.text(px(t), Y1 - 8, '%.2f' % t, SEC, 9, 'middle')
    for v, lab, dy in ((lo, '8/3', 18), (hi, '11/4', 18)):
        s.dot(px(v), Y1, 3)
        s.text(px(v), Y1 + dy, lab, INK, 10, 'middle')
    s.dot(px(e), Y1, 3.2)
    s.text(px(e), Y1 + 18, 'e', INK, 10, 'middle')
    # magnify [8/3, 11/4]
    Y2 = 170
    qx = lambda v: X0 + (v - lo) / (hi - lo) * (X1 - X0)
    s.line(px(lo), Y1 + 24, X0, Y2 - 22, GUIDE, 1, '2 3')
    s.line(px(hi), Y1 + 24, X1, Y2 - 22, GUIDE, 1, '2 3')
    s.line(X0, Y2, X1, Y2, SEC)
    s.text(320, 124, 'magnified: 8/3 to 11/4', SEC, 10, 'middle')
    s.line(qx(lo), Y2 - 4, qx(lo), Y2 + 4, SEC)
    s.line(qx(hi), Y2 - 4, qx(hi), Y2 + 4, SEC)
    s.text(qx(lo), Y2 + 17, '8/3', INK, 10, 'middle')
    s.text(qx(hi), Y2 + 17, '11/4', INK, 10, 'middle')
    s.dot(qx(v197), Y2, 3.2)
    s.text(qx(v197) - 4, Y2 - 9, '19/7', INK, 10, 'end')
    s.rect(qx(e) - 3, Y2 - 3, 6, 6, INK, INK, 1)
    s.text(qx(e) + 6, Y2 - 9, 'e', INK, 10)
    s.line(qx(v197), Y2 + 14, qx(e), Y2 + 14, INK, 1.2)
    s.text((qx(v197) + qx(e)) / 2, Y2 + 28, 'e - 19/7 = %.4f' % (e - v197), SEC, 10, 'middle')
    s.text(X0, 222, '8/3 = %.4f < 19/7 = %.4f < e = %.4f < 11/4 = %.4f' % (lo, v197, e, hi), SEC, 10)
    return figure('PLATE 01 / CONTINUED FRACTIONS', s,
                  NOTE + 'Convergents of e = [2; 1, 2, 1, 1, 4, ...] alternate below and above e, so each pair brackets it; '
                  'the lower strip magnifies the interval from 8/3 to 11/4 to place 19/7.',
                  'Number line with 8/3, e and 11/4 and a magnified interval that places 19/7 just below e')


# ------------------------------------------------------------------ 02 Slope and signature
def d_deepmind_knots():
    s = Svg()
    s.text(28, 53, 'Natural slope = Re(lambda / mu)', INK)
    s.text(28, 75, 'B = c x volume / (injectivity radius)^3', SEC)
    s.text(612, 53, 'Absolute gap <= B', INK, 11, 'end')
    s.text(612, 75, 'Trial gap / B = k/2', SEC, 11, 'end')
    s.line(50, 139, 590, 139, GUIDE, 1, '3 4')
    s.line(140, 139, 500, 139, INK, 2)
    for k in range(-3, 4):
        x = 320 + 90 * k
        allowed = abs(k) <= 2
        s.line(x, 126, x, 152, INK if abs(k) == 2 else SEC)
        if allowed:
            s.dot(x, 139, 3.5)
        else:
            s.cross(x, 139, 5, INK, 1.5)
        s.text(x, 171, '%g' % (k / 2), INK, 11, 'middle')
    for x, name in ((140, '2 sigma - B'), (320, '2 sigma'), (500, '2 sigma + B')):
        s.text(x, 112, name, INK, 11, 'middle')
    s.text(320, 201, 'Signed trial gap = natural slope - 2 sigma', INK, 11, 'middle')
    s.text(320, 220, 'Crosses are outside the bound, not observed knots.', SEC, 11, 'middle')
    return figure('PLATE 02 / SLOPE AND SIGNATURE', s,
                  NOTE + 'The solid interval includes both endpoints. At k = 2 the trial gap equals B; at k = 3 it exceeds B by half a radius. No knot measurements are assumed.',
                  'Seven hypothetical signed gaps in units of the bound, with five inside or on the permitted interval')


# ------------------------------------------------------------------ 05 Global descent
def d_meta_lyapunov():
    s = Svg()
    a = 0.15
    t1 = 2 * math.pi
    v1 = math.exp(-2 * a * t1)
    # left: section V = x^2 along the x axis
    X0, Y0, W, H = 60, 200, 100, 140
    px = lambda x: X0 + 110 + x * W
    py = lambda v: Y0 - v * H
    s.line(X0, Y0, X0 + 220, Y0, SEC)
    s.text(X0, 46, 'section y = 0: V = x^2', INK, 10)
    s.poly([(px(-1 + 2 * i / 48), py((-1 + 2 * i / 48) ** 2)) for i in range(49)], INK, 1.5)
    for v, lab in ((1.0, 'V = 1'), (v1, 'V = e^(-2at), t = 2pi')):
        r = math.sqrt(v)
        s.line(px(-1) - 6, py(v), px(1) + 6, py(v), GUIDE, 1, '3 3')
        s.dot(px(-r), py(v), 2.8)
        s.dot(px(r), py(v), 2.8)
        s.line(px(-r), py(v), px(-r), Y0, GRID)
        s.line(px(r), py(v), px(r), Y0, GRID)
    s.text(px(1) + 10, py(1.0) + 3, 'V = 1', SEC, 9)
    s.text(px(1) + 10, py(v1) + 3, 'V = %.3f' % v1, SEC, 9)
    s.text(px(0), Y0 + 15, 'a = 0.15, two rings', SEC, 10, 'middle')
    # right: time trace
    RX0, RY0, RW, RH = 378, 200, 220, 140
    tx = lambda t: RX0 + t / (4 * math.pi) * RW
    ty = lambda v: RY0 - v * RH
    s.axes(RX0, RY0, RX0 + RW + 6, RY0 - RH - 6)
    s.text(RX0, 46, 'time trace V(t) = e^(-2at)', INK, 10)
    s.poly([(tx(4 * math.pi * i / 80), ty(math.exp(-2 * a * 4 * math.pi * i / 80))) for i in range(81)], INK, 1.5)
    for tt, lab in ((0, '0'), (2 * math.pi, '2pi'), (4 * math.pi, '4pi')):
        s.line(tx(tt), RY0, tx(tt), RY0 + 4, SEC)
        s.text(tx(tt), RY0 + 15, lab, SEC, 9, 'middle')
    for v in (0.5, 1.0):
        s.line(RX0 - 3, ty(v), RX0, ty(v), SEC)
        s.text(RX0 - 6, ty(v) + 3, '%.1f' % v, SEC, 9, 'end')
    # tangent at t = 0 with slope -2a
    s.line(tx(0), ty(1), tx(3.0), ty(1 - 2 * a * 3.0), SEC, 1.2, '4 3')
    s.text(tx(3.0) + 8, ty(1 - 2 * a * 3.0) + 3, 'slope -2a = %.2f' % (-2 * a), SEC, 10)
    s.dot(tx(t1), ty(v1), 3)
    s.dot(tx(0), ty(1), 3)
    s.text(tx(t1) + 6, ty(v1) - 8, 'V = %.3f' % v1, INK, 10)
    s.text(RX0 + RW / 2, 226, 'dV/dt = -2aV along the path', SEC, 10, 'middle')
    return figure('PLATE 05 / GLOBAL DESCENT', s,
                  NOTE + 'For the linear toy x = e^(-at) cos t, y = e^(-at) sin t / sqrt 2, the level V = x^2 + 2y^2 shrinks as e^(-2at): '
                  'a section through two levels beside the decay curve and its tangent at t = 0.',
                  'Parabolic section with two level lines beside an exponential decay trace with a tangent at the start')


# ------------------------------------------------------------------ 07 Prime stair
def d_gauss_pnt():
    s = Svg()
    powers = {}
    for p in range(2, 32):
        if all(p % d for d in range(2, math.isqrt(p) + 1)):
            v = p
            while v <= 31:
                powers[v] = p
                v *= p
    px = lambda t: 60 + 26 * (t - 10)
    py = lambda e: 87 - 19 * e
    s.text(22, 49, 'psi(t) - t', INK)
    s.text(610, 49, 'Dots: primes     Forks: higher powers', SEC, 11, 'end')
    for e in (0, -2, -4, -6):
        s.line(px(10), py(e), px(31), py(e), SEC if e == 0 else GRID)
        s.text(49, py(e) + 4, str(e), SEC, 11, 'end')
    psi = sum(math.log(p) for v, p in powers.items() if v <= 10)
    path = [(px(10), py(psi - 10))]
    for v in sorted(powers):
        if v <= 10:
            continue
        p = powers[v]
        x = px(v)
        path.append((x, py(psi - v)))
        psi += math.log(p)
        y = py(psi - v)
        path.append((x, y))
        if p == v:
            s.dot(x, y, 2.4)
        else:
            s.poly([(x - 5, y - 7), (x, y), (x + 5, y - 7)], INK, 1.5)
            s.text(x, y - 13, 'ln %d' % p, INK, 10, 'middle')
        s.text(x, 225, str(v), SEC, 11, 'middle')
    s.poly(path, INK, 1.6)
    s.text(px(10), 225, '10', SEC, 11, 'middle')
    return figure('PLATE 07 / THE PRIME STAIR', s,
                  NOTE + 'From 10 to 31, seven primes and three higher powers contribute. The jumps at 16, 25 and 27 weigh ln 2, ln 5 and ln 3. At 31 the signed error is %.3f.' % (psi - 31),
                  'Chebyshev error from 10 to 31, with the three higher prime powers marked separately')


# ------------------------------------------------------------------ 08 Contact collar
def d_rl_kissing15():
    s = Svg()
    r = 28
    cy = 138

    def ring(cx, m):
        for k in range(m):
            a = 2 * math.pi * k / m + math.pi / 2
            s.circle(cx + 2 * r * math.cos(a), cy - 2 * r * math.sin(a), r, 'none', SEC, 1.2)
        s.circle(cx, cy, r, 'none', INK, 1.5)

    c6, c7 = 160, 470
    ring(c6, 6)
    ring(c7, 7)
    # equilateral contact triangle O, C0, C1 for n = 6
    pts = [(c6, cy)]
    for k in (0, 1):
        a = 2 * math.pi * k / 6 + math.pi / 2
        pts.append((c6 + 2 * r * math.cos(a), cy - 2 * r * math.sin(a)))
    s.poly(pts, INK, 1.8, True)
    for x, y in pts:
        s.dot(x, y, 2.5)
    a0 = math.pi / 2
    s.path('M %s %s A 16 16 0 0 0 %s %s' % (n(c6 + 16 * math.cos(a0)), n(cy - 16 * math.sin(a0)),
                                            n(c6 + 16 * math.cos(a0 + math.pi / 3)), n(cy - 16 * math.sin(a0 + math.pi / 3))), INK, 1.2)
    s.text(c6 - 24, cy - 24, '60', INK, 10, 'end')
    # seven: highlight the overlap of two neighbours
    for k in (0, 1):
        a = 2 * math.pi * k / 7 + math.pi / 2
        s.circle(c7 + 2 * r * math.cos(a), cy - 2 * r * math.sin(a), r, 'none', INK, 1.8)
    s.text(c6, 44, 'n = 6: touching, chord = 2', INK, 10, 'middle')
    s.text(c7, 44, 'n = 7: overlap, chord = %.3f' % (4 * math.sin(math.pi / 7)), INK, 10, 'middle')
    s.text(c6, 226, 'sides 2, 2, 2: equilateral, 60 deg at centre', SEC, 10, 'middle')
    s.text(c7, 226, '4 sin(pi/7) < 2 by %.3f' % (2 - 4 * math.sin(math.pi / 7)), SEC, 10, 'middle')
    s.line(320, 44, 320, 230, GRID)
    return figure('PLATE 08 / THE CONTACT COLLAR', s,
                  NOTE + 'Unit disks round a unit disk touch exactly when the outer centres, two apart from the middle, are also two apart from each other: '
                  'that is the equilateral triangle at n = 6. Seven outer disks must overlap. Planar picture only.',
                  'Six unit disks around a seventh forming an equilateral contact triangle beside seven overlapping disks')


# ------------------------------------------------------------------ 09 Seven hundred problems
def d_gemini_erdos700():
    s = Svg()
    counts = (700, 212, 200, 63, 13, 2)
    names = ('flagged', 'graded', 'technical', 'meaningful', 'autonomous')
    other = ('unflagged', 'ambiguous', 'flawed', 'vacuous', 'other meaningful')
    s.text(22, 50, 'Retained / prior count', SEC)
    s.text(319, 50, 'Each bar resets to 100%', SEC, 11, 'middle')
    s.text(462, 50, 'Remainder', SEC)
    for j, name in enumerate(names):
        n, take = counts[j:j + 2]
        y = 72 + 29 * j
        s.text(22, y + 4, '%s %d/%d' % (name, take, n), INK)
        s.rect(194, y - 6, 250, 12, 'none', SEC)
        s.rect(194, y - 6, 250 * take / n, 12, INK, INK)
        s.text(462, y + 4, '%d %s' % (n - take, other[j]), INK)
    s.text(22, 221, 'Other meaningful: 2 partial + 4 rediscoveries + 5 literature identifications.', SEC)
    return figure('PLATE 09 / SEVEN HUNDRED PROBLEMS', s,
                  NOTE + 'The denominator changes at each stage. Of 212 flagged responses, 12 were ambiguous. Of the 200 definitively graded, 13 were meaningful and 2 were autonomous solutions in the detailed v3 breakdown.',
                  'Five conditional shares from 700 attempts to two autonomous solutions with the remainder at each stage')


# ------------------------------------------------------------------ 10 Eight and twenty-four
def d_gauss_viazovska():
    s = Svg()
    s.text(24, 46, 'integer roots: C(8,2) = 28 position pairs, 4 sign choices each', INK, 10)
    for k in range(28):
        s.rect(24 + k * 19, 54, 15, 15, 'none', SEC, 1)
    s.text(24, 88, '28 x 4 = %d' % (28 * 4), INK, 11)
    s.text(150, 88, '(1,1,0,0,0,0,0,0): 1 + 1 = 2', SEC, 10)
    s.line(24, 98, 616, 98, GRID)
    s.text(24, 116, 'half roots: signs (+-1/2) in 8 places, even number of minus', INK, 10)
    for k in range(8):
        hot = k == 7
        s.rect(24 + k * 40, 124, 32, 22, 'none' if not hot else GRID, SEC, 1)
        s.text(24 + k * 40 + 16, 139, '+-' if not hot else 'fix', INK if not hot else SEC, 10, 'middle')
    s.text(350, 133, 'seven free signs, last one fixed', SEC, 10)
    s.text(24, 166, '2^7 = %d' % (2 ** 7), INK, 11)
    s.text(150, 166, '(1/2, ..., 1/2): 8 x 1/4 = 2', SEC, 10)
    s.line(24, 178, 616, 178, GRID)
    s.text(24, 202, '%d + %d = %d roots' % (28 * 4, 2 ** 7, 28 * 4 + 2 ** 7), INK, 12)
    s.text(24, 220, 'every root has squared length 2; projections to 3-space are shadows', SEC, 10)
    return figure('PLATE 10 / EIGHT AND TWENTY-FOUR', s,
                  NOTE + 'Counting the 240 roots of E8: 28 position pairs with four sign choices give 112 integer vectors, '
                  'and seven free signs give 128 half-integer vectors; both kinds have squared length 2. Dimension 24 is not drawn.',
                  'Two rows of boxes counting 28 times 4 integer roots and 2 to the 7 half-integer roots')


# ------------------------------------------------------------------ 12 Two colours, five pins
def d_alphaevolve_ramsey():
    s = Svg()
    R = 66
    cy = 138
    vx = lambda cx, i: cx + R * math.cos(math.pi / 2 + 2 * math.pi * i / 5) * 1.0
    vy = lambda i: cy - R * math.sin(math.pi / 2 + 2 * math.pi * i / 5)

    def k5(cx, extra=None):
        for i in range(5):
            for j in range(i + 1, 5):
                d = (j - i) % 5
                if d in (1, 4):
                    s.line(vx(cx, i), vy(i), vx(cx, j), vy(j), INK, 1.8)
                else:
                    s.line(vx(cx, i), vy(i), vx(cx, j), vy(j), SEC, 1.2, '4 3')
        if extra:
            extra()
        for i in range(5):
            s.circle(vx(cx, i), vy(i), 7, BG, INK, 1.4)
            s.text(vx(cx, i), vy(i) + 3.5, str(i + 1), INK, 10, 'middle')

    c1, c2 = 150, 470

    def spokes():
        for i in range(5):
            s.line(c2, cy, vx(c2, i), vy(i), GUIDE, 1)
        s.poly([(c2, cy), (vx(c2, 0), vy(0)), (vx(c2, 1), vy(1))], INK, 2.4, True)

    k5(c1)
    k5(c2, spokes)
    s.text(c1, 40, 'K5: cycle solid, diagonals dashed', INK, 10, 'middle')
    s.text(c1, 226, 'no triangle in one style (R(3,3) = 6)', SEC, 10, 'middle')
    # sixth pin, mask 0: every spoke solid
    s.circle(c2, cy, 8, INK, INK, 1)
    s.text(c2, cy + 3.5, '6', BG, 10, 'middle')
    cnt = sum(1 for i in range(5) for j in range(i + 1, 5) if (j - i) % 5 in (1, 4))
    s.text(c2, 40, 'pin 6, mask 0: all spokes solid', INK, 10, 'middle')
    s.text(c2, 226, 'triangle 6-1-2 all solid; %d such triangles' % cnt, SEC, 10, 'middle')
    s.line(320, 44, 320, 230, GRID)
    return figure('PLATE 12 / TWO COLOURS FIVE PINS', s,
                  NOTE + 'The pentagon and its star colour the ten edges of K5 with no one-colour triangle. '
                  'A sixth pin with all spokes solid closes a solid triangle on every cycle edge, giving five. The page checks all 32 masks.',
                  'Five pins joined by a solid cycle and dashed diagonals beside a sixth pin with a highlighted solid triangle')


# ------------------------------------------------------------------ 13 One unit apart
def d_openai_unit_distance():
    s = Svg()
    A = 34
    rt = math.sqrt(3) / 2

    def pos(cx, cy, q, r):
        return cx + A * (q + r / 2), cy - A * r * rt

    def hexd(q, r):
        return max(abs(q), abs(r), abs(q + r))

    # left: centre and its six neighbours, a radius-two patch around it
    cx, cy = 150, 136
    for r in range(-2, 3):
        for q in range(-2, 3):
            if hexd(q, r) <= 2:
                x, y = pos(cx, cy, q, r)
                s.dot(x, y, 2.2, SEC)
    s.circle(cx, cy, A, 'none', INK, 1.6)
    nb = [(1, 0), (-1, 0), (0, 1), (0, -1), (1, -1), (-1, 1)]
    for q, r in nb:
        x, y = pos(cx, cy, q, r)
        s.line(cx, cy, x, y, INK, 1)
        s.dot(x, y, 3.2, INK)
        assert q * q + q * r + r * r == 1
    s.dot(cx, cy, 3.6, INK)
    s.text(cx, 40, 'centre (0,0): 6 unit neighbours', INK, 10, 'middle')
    s.text(cx, 226, 'unit circle meets six pins', SEC, 10, 'middle')
    # right: the corner (6,0) of the radius-six patch
    ex, ey = 470, 136
    inside = 0
    for dr in range(-2, 3):
        for dq in range(-2, 3):
            if hexd(dq, dr) > 2:
                continue
            q, r = 6 + dq, dr
            x, y = pos(ex, ey, dq, dr)
            if hexd(q, r) <= 6:
                s.dot(x, y, 2.2, SEC)
            else:
                s.circle(x, y, 2.4, 'none', GUIDE, 1)
    s.circle(ex, ey, A, 'none', INK, 1.6)
    for q, r in nb:
        x, y = pos(ex, ey, q, r)
        if hexd(6 + q, r) <= 6:
            s.line(ex, ey, x, y, INK, 1)
            s.dot(x, y, 3.2, INK)
            inside += 1
    s.dot(ex, ey, 3.6, INK)
    assert inside == 3
    s.text(ex, 40, 'corner (6,0): 3 unit neighbours', INK, 10, 'middle')
    s.text(ex, 226, 'hollow pins lie outside the patch', SEC, 10, 'middle')
    s.line(320, 44, 320, 230, GRID)
    return figure('PLATE 13 / ONE UNIT APART', s,
                  NOTE + 'On the triangular lattice, offsets with dq^2 + dq dr + dr^2 = 1 are the six unit neighbours; '
                  'at a corner of the radius-six hexagonal patch only three remain. A finite lattice count, not the source argument.',
                  'A unit circle through six lattice neighbours beside a patch corner with three neighbours')


# ------------------------------------------------------------------ 14 Sequence and proof
def d_deepmind_erdos_oeis():
    s = Svg()
    for x, name, total, solved in ((24, 'Erdos', 353, 9), (330, 'OEIS', 492, 44)):
        s.text(x, 50, '%s: %d / %d reported' % (name, solved, total), INK)
        for row in range(math.ceil(total / 100)):
            y = 65 + 24 * row
            length = min(100, total - 100 * row)
            s.rect(x, y, length * 2.3, 14, 'none', SEC)
            if row == 0:
                s.rect(x, y, solved * 2.3, 14, INK, INK)
            for c in range(10, length, 10):
                s.line(x + 2.3 * c, y, x + 2.3 * c, y + 14, BG if row == 0 and c < solved else SEC)
            s.text(x + 242, y + 11, str(length), SEC)
        s.text(x, 199, '%d + %d = %d' % (solved, total - solved, total), INK)
    s.text(24, 222, 'One full row = 100 statements. Filled portions count reported successes.', SEC)
    return figure('PLATE 14 / SEQUENCE AND PROOF', s,
                  NOTE + 'The Erd\u0151s and OEIS totals are independent. The authors report Lean-checked proofs; these bars count outcomes and do not verify the statements or proofs.',
                  'Separate tally sheets for nine of 353 Erdos problems and 44 of 492 OEIS conjectures')


# ------------------------------------------------------------------ 15 Sixty-four corners
def d_borsuk_63():
    s = Svg()
    V = {'A': (90, 184), 'B': (250, 184), 'C': (178, 150), 'D': (170, 54)}
    solid = [('A', 'B'), ('A', 'D'), ('B', 'D')]
    dashed = [('C', 'A'), ('C', 'B'), ('C', 'D')]
    for p, q in solid:
        s.line(V[p][0], V[p][1], V[q][0], V[q][1], INK, 1.8)
    for p, q in dashed:
        s.line(V[p][0], V[p][1], V[q][0], V[q][1], SEC, 1.2, '4 3')
    for k, (x, y) in V.items():
        s.dot(x, y, 3.4, INK)
    s.text(78, 198, 'e1', INK, 10, 'end')
    s.text(262, 198, 'e2', INK, 10)
    s.text(184, 166, 'e3', INK, 10)
    s.text(182, 52, 'e4', INK, 10)
    s.text(170, 222, '4 vertices, 6 edges, all sqrt 2', SEC, 10, 'middle')
    s.text(170, 40, 'n + 1 = 4 points in n = 3', INK, 10, 'middle')
    s.line(310, 44, 310, 230, GRID)
    # two points and a smaller ball
    ax, bx, py = 380, 560, 120
    s.line(ax, py, bx, py, SEC, 1)
    s.dot(ax, py, 3.4, INK)
    s.dot(bx, py, 3.4, INK)
    s.text(ax, py + 20, 'P', INK, 10, 'middle')
    s.text(bx, py + 20, 'Q', INK, 10, 'middle')
    s.text(520, py - 8, 'distance sqrt 2', SEC, 10, 'middle')
    s.circle(ax + 26, py, 66, 'none', INK, 1.5, '4 3')
    s.text(ax + 26, py - 78, 'ball of diameter < sqrt 2', INK, 10, 'middle')
    s.text(468, 202, 'a smaller-diameter part holds at most one corner,', SEC, 10, 'middle')
    s.text(468, 218, 'so this baseline needs one part per corner', SEC, 10, 'middle')
    return figure('PLATE 15 / SIXTY-FOUR CORNERS', s,
                  NOTE + 'The analogue in three dimensions: a tetrahedron has four corners all sqrt 2 apart, so a part of smaller diameter holds one. '
                  'The page draws the 64-corner simplex baseline in 63 dimensions, not a counterexample.',
                  'Tetrahedron with six equal edges and two points at the diameter distance with a smaller ball around one')


def d_net_constructions():
    s = Svg()
    s.text(20, 50, '8 + 8 LEAVES', INK, 11)
    s.text(340, 50, 'SAME 19 VERTICES', INK, 11)
    s.line(320, 43, 320, 225, BORDER)
    for side in (-1, 1):
        hub = 160 + side * 51
        s.line(hub, 126, 160, 141, SEC, 1.2)
        for j in range(8):
            a = (j - 3.5) * .39
            x, y = hub + side * 73 * math.cos(a), 126 + 62 * math.sin(a)
            s.line(hub, 126, x, y, INK if not j else SEC, 3 if not j else 1)
            s.dot(x, y, 3.1 if not j else 2.2)
        s.circle(hub, 126, 5, BG, INK, 1.8)
        s.text(hub, 109, 'h', INK, 11, 'middle')
    s.dot(160, 141, 3)
    s.text(160, 160, '2', INK, 11, 'middle')
    s.text(160, 209, 'leaf = 1    h = sqrt(10)', INK, 11, 'middle')
    s.text(160, 225, 'two heavy edges form a matching', SEC, 10, 'middle')
    s.text(340, 71, 'k moved    leaves    lambda + 2', SEC, 11)
    bound = 1 + math.sqrt(18)
    def pos(score):
        return 501 + 98 * (score - 5.14) / .34
    for j, k in enumerate((0, 1, 2, 3)):
        y = 92 + j * 24
        score = 2 + math.sqrt(9 + math.sqrt(1 + k * k))
        s.text(354, y + 4, str(k), INK, 11)
        s.text(418, y + 4, '%d : %d' % (8 + k, 8 - k), INK, 11, 'middle')
        s.text(462, y + 4, '%.3f' % score, INK, 11)
        s.line(501, y, 611, y, GRID, 1)
        s.line(pos(bound), y, pos(score), y, SEC, 1.7)
        s.dot(pos(score), y, 2.7)
    s.line(pos(bound), 80, pos(bound), 179, INK, 1, '3 3')
    s.text(340, 199, 'dashed: 1 + sqrt(18) = 5.243 ...', INK, 11)
    s.text(340, 221, 'Below for k = 0, 1; above from k = 2.', SEC, 10)
    return figure('PLATE 02 / A LEAF IN TRANSIT', s,
                  NOTE + 'The browser varies a tree with the score of the 19-vertex example in Section 2.2. '
                  'Here the vertex labels at left are eigenvector weights. The four scores at right are rounded.',
                  'Two eight-leaf stars share a neighbour. Moving a second leaf takes the score above the conjectured bound.')


def d_murmurations():
    s = Svg()
    primes = (7, 11, 13, 17, 19, 23, 29, 31, 41, 47, 53, 59)
    pairs = (((-1, 3, -4, 6, 2, 6, -6, -4, -9, 3, -3, 12),
              (-4, 4, -2, 2, 4, 4, -2, -8, -6, 4, 6, -4)),
             ((-1, -5, -2, 0, 0, 2, 6, -4, -9, -9, 1, 8),
              (0, 3, -5, -3, -2, -1, -6, -1, 5, 4, -5, -12)))
    s.text(18, 51, 'TWO OBSERVATIONS PER RANK', INK, 11)
    s.text(285, 51, 'bar: pair   dot: mean', SEC, 10)
    s.line(423, 41, 423, 225, BORDER)
    s.text(442, 51, 'COLUMN 7     p = 29', INK, 11)
    s.text(18, 222, 'p', INK, 11)
    for r, (a, b) in enumerate(pairs):
        zero = 94 + 74 * r
        s.text(18, zero + 4, 'r%d' % r, INK, 11)
        s.line(44, zero, 407, zero, GRID)
        pts = []
        for j, prime in enumerate(primes):
            x = 55 + 31 * j
            y1, y2 = zero - 2.85 * a[j], zero - 2.85 * b[j]
            pts.append((x, (y1 + y2) / 2))
            s.line(x, y1, x, y2, SEC)
            for y in (y1, y2):
                s.line(x - 3, y, x + 3, y, SEC)
            if not r:
                s.text(x, 222, str(prime), INK if j == 6 else SEC, 10, 'middle')
        s.poly(pts, SEC, .85)
        for j, (x, y) in enumerate(pts):
            s.dot(x, y, 2.3)
            if j == 6:
                s.circle(x, y, 6, 'none', INK)
        s.text(442, zero - 10, ('r0   37B, 40A', 'r1   37A, 43A')[r], SEC, 11)
        s.text(442, zero + 10, ('(-6 - 2) / 2 = -4', '(6 - 6) / 2 = 0')[r], INK, 12)
    s.text(442, 220, 'mean gap: -4', INK, 11)
    return figure('PLATE 04 / PINIONS', s,
                  NOTE + 'A separate four-curve sample from the 1997 tables, not a plot from the study. '
                  'Each baseline is zero. Columns follow the selected primes in order, not at numerical spacing.',
                  'Two rank groups, each with a pair of observed coefficients and their mean at twelve primes. At 29 the means are minus four and zero.')


def d_ribbons():
    s = Svg()
    span, radius, inset = .91, .598, .457
    half = math.sqrt(radius ** 2 - inset ** 2)
    extent = math.acos(-inset / radius)
    cx, cy, scale = 224, 130, 101
    s.text(19, 50, 'FRONT   /   HALF A TURN AT CENTRE', INK, 11)
    for side in (-1, 1):
        arc = []
        for i in range(97):
            a = extent * (i / 48 - 1)
            arc.append((cx + scale * side * (span + inset + radius * math.cos(a)),
                        cy - scale * radius * math.sin(a)))
        s.poly(arc, INK, 1.55)
        x = cx + side * scale * span
        s.line(x, cy - scale * half, x, cy + scale * half, SEC, 1, '3 3')
        for h in (-1, 1):
            s.dot(x, cy + h * scale * half, 2)
    def hem(i, side):
        t = i / 240
        f = math.sin(math.pi * t) ** 2
        y = .51 * math.sin(2 * math.pi * t) * f + side * half * math.cos(math.pi * f)
        return (cx + scale * span * (2 * t - 1), cy - scale * y)
    for start, end in ((0, 56), (64, 176), (184, 240)):
        s.poly([hem(i, -1) for i in range(start, end + 1)], INK, 1.5)
    s.poly([hem(i, 1) for i in range(241)], INK, 1.5)
    for i, name, shift in ((60, 'A', -1), (180, 'B', 1)):
        x, y = hem(i, 1)
        s.line(x, y + shift * 12, x, y + shift * 31, SEC, .85)
        s.text(x, y + shift * 42 + 3, name, INK, 11, 'middle')
    s.text(224, 222, 'dashes: seams     gaps: lower hem passes behind', SEC, 10, 'middle')
    s.line(442, 42, 442, 225, BORDER)
    s.text(462, 50, 'SECTION AT A', INK, 11)
    s.line(463, 127, 610, 127, GUIDE, 1, '3 3')
    s.line(494, 82, 494, 172, INK, 1.8)
    for y, label in ((82, 'z = +w'), (172, 'z = -w')):
        s.dot(494, y, 3)
        s.text(509, y + 4, label, INK, 11)
    s.text(509, 119, 'z = 0', SEC, 10)
    s.text(462, 202, 'w = half-width', SEC, 10)
    s.text(462, 222, 'separation = 2w', INK, 11)
    return figure('PLATE 06 / TWO FALSE KISSES', s,
                  NOTE + 'This elementary browser example joins two disks along one band. '
                  'A and B are crossings of the projected boundary only. The resulting unknot is not a knot identified by the paper.',
                  'The two free edges of a band cross in the front drawing at one quarter and three quarters. A section separates the edges in depth.')


def d_patternboost():
    s = Svg()
    layers = (
        ((0, 4, 2, 8, 32, 16, 1),),
        ((4, 6, 5, 12, 20, 36), (2, 34), (8, 10, 24), (32, 40), (16, 18, 48), (1, 5, 3, 9, 17)),
        ((6, 14, 22), (36, 38), (20, 52), (12, 28, 44), (34, 42), (10, 26), (24, 56),
         (40, 41), (48, 49), (18, 50), (17, 25), (9, 13), (3, 7, 11), (5, 37, 21)),
        ((14, 30), (22, 54), (38, 46), (52, 53), (28, 60), (44, 45), (42, 43), (26, 58),
         (56, 58), (41, 57), (49, 57), (50, 51), (25, 29), (13, 15), (11, 27), (7, 39), (37, 33), (21, 23)),
        ((30, 62), (54, 55), (46, 62), (53, 61), (60, 62), (45, 61), (43, 35, 59), (58, 59),
         (57, 59), (51, 19, 59), (29, 31), (15, 47), (27, 31), (39, 55), (33, 35), (23, 19)),
        ((62, 63), (61, 63), (35,), (59, 63), (19,), (31, 63), (47, 63), (55, 63)),
        ((63,),))
    xy = {}
    for h, layer in enumerate(layers):
        x = 50 + 90 * h
        s.text(x, 50, 'hop %d' % h, SEC, 10, 'middle')
        s.text(x, 223, '%d' % len(layer), INK, 12, 'middle')
        for j, row in enumerate(layer):
            xy[row[0]] = (x, 135 + 7 * (j - (len(layer) - 1) / 2))
        s.text(x, xy[layer[0][0]][1] - 11, format(layer[0][0], '06b'), INK, 10, 'middle')
    for layer in layers[:-1]:
        for row in layer:
            x, y = xy[row[0]]
            for dest in row[1:]:
                a, b = xy[dest]
                s.line(x, y, a, b, SEC, .72)
    s.poly([xy[layer[0][0]] for layer in layers], INK, 2.1)
    for layer in layers:
        for j, row in enumerate(layer):
            x, y = xy[row[0]]
            if j:
                s.dot(x, y, 1.9)
            else:
                s.circle(x, y, 3.2, BG, INK, 1.6)
    s.line(22, 207, 618, 207, BORDER)
    return figure('PLATE 09 / SIX STITCHES', s,
                  NOTE + 'A new layout of the Appendix F graph. Bottom numbers count vertices at each distance from 000000. '
                  'The heavy route attains six hops. Distances from one root alone do not certify the diameter.',
                  'Seven columns hold 1, 6, 14, 18, 16, 8 and 1 vertices. The top route joins opposite six-bit labels with six single-coordinate changes.')
