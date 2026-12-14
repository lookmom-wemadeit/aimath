#!/usr/bin/env python3
"""Browser-study illustrations for the pre2026 batch (11 plates), 640x240 monochrome SVG figures.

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
    x0, x1, y0, y1 = 40, 340, 62, 188
    s.rect(x0, y0, x1 - x0, y1 - y0, 'none', SEC, 1)
    s.text(x0, 46, 'tube unrolled: length t by angle psi', INK, 10)
    for k in range(1, 4):
        yy = y0 + (y1 - y0) * k / 4
        s.line(x0, yy, x1, yy, GRID)
    xm = (x0 + x1) / 2
    s.line(x0, y1, x1, y1, GUIDE, 1, '4 3')
    # k = 0 seam (dashed) and k = 2 seam
    s.line(x0, y1 - 0.2 * (y1 - y0), x1, y1 - 0.2 * (y1 - y0), GUIDE, 1, '4 3')
    s.text(x1 + 4, y1 - 0.2 * (y1 - y0) + 3, 'k=0', SEC, 9)
    s.line(x0, y1, xm, y0, INK, 1.8)
    s.line(xm, y1, x1, y0, INK, 1.8)
    s.text(x1 + 4, y0 + 8, 'k=2', INK, 9)
    s.text(x0, y1 + 14, 't = 0', SEC, 9)
    s.text(x1, y1 + 14, 't = 2 pi', SEC, 9, 'end')
    s.text(x0 - 6, y0 + 4, '2pi', SEC, 9, 'end')
    s.text(x0 - 6, y1 + 4, '0', SEC, 9, 'end')
    s.text(xm, 216, 'left edge = right edge (frame closed)', SEC, 10, 'middle')
    s.text(xm, 230, 'seam winds k turns across the roll', SEC, 10, 'middle')
    # crossing detail
    cx, cy = 480, 130
    s.line(430, cy + 52, 530, cy - 52, INK, 2.6)
    s.line(530, cy + 52, cx + 10, cy + 8, SEC, 2.6)
    s.line(cx - 10, cy - 8, 430, cy - 52, SEC, 2.6)
    s.arrow(512, cy - 34, 528, cy - 50, INK, 1.2, 5)
    s.arrow(448, cy - 34, 432, cy - 50, SEC, 1.2, 5)
    s.text(536, cy - 46, 'over', INK, 10)
    s.text(424, cy - 46, 'under', SEC, 10, 'end')
    s.text(cx, 52, 'diagram crossing', INK, 10, 'middle')
    s.text(cx, 206, 'sign = + if cross(over, under) > 0', SEC, 10, 'middle')
    s.text(cx, 222, 'lk = half the sum of signs', SEC, 10, 'middle')
    return figure('PLATE 02 / SLOPE AND SIGNATURE', s,
                  NOTE + 'The tube cut open is a rectangle with its ends identified; a seam of k turns is k diagonals. '
                  'The crossing sign rule gives the seam-core linking number, which is frame winding, not the knot signature.',
                  'Unrolled tube rectangle with a seam winding twice and a signed crossing detail')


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
    pr = [p for p in range(2, 40) if all(p % d for d in range(2, int(p ** 0.5) + 1))]
    pi = lambda x: sum(1 for p in pr if p <= x)
    X0, X1 = 70, 580
    px = lambda x: X0 + (x - 10) / 21 * (X1 - X0)
    py = lambda c: 206 - (c - 3.5) * 19
    s.axes(X0, 206, X1 + 10, 48)
    for c in range(4, 12):
        s.line(X0 - 3, py(c), X0, py(c), SEC)
        s.text(X0 - 7, py(c) + 3, str(c), SEC, 9, 'end')
    for x in (10, 15, 20, 25, 30):
        s.line(px(x), 206, px(x), 210, SEC)
        s.text(px(x), 222, str(x), SEC, 9, 'middle')
    jumps = [p for p in pr if 10 < p <= 31]
    assert len(jumps) == 7
    pts = [(px(10), py(pi(10)))]
    for p in jumps:
        pts.append((px(p), py(pi(p) - 1)))
        pts.append((px(p), py(pi(p))))
    pts.append((px(31), py(pi(31))))
    s.poly(pts, INK, 1.8)
    for p in jumps:
        s.dot(px(p), py(pi(p)), 2.6)
    s.poly([(px(10 + 21 * i / 60), py((10 + 21 * i / 60) / math.log(10 + 21 * i / 60))) for i in range(61)], SEC, 1.3, dash='4 3')
    x = 29
    est = x / math.log(x)
    s.line(px(x), py(pi(x)), px(x), py(est), INK, 2.2)
    s.line(px(x) - 4, py(est), px(x) + 4, py(est), INK, 1.2)
    s.text(px(x) - 8, py(pi(x)) - 8, 'pi(29) = %d' % pi(x), INK, 10, 'end')
    s.text(px(x) + 8, py(est) + 16, 'x/ln x = %.2f' % est, SEC, 10)
    s.text(px(x) + 8, (py(pi(x)) + py(est)) / 2 + 3, 'gap %.2f' % (pi(x) - est), INK, 10)
    s.text(X0 + 6, 52, 'solid: pi(x) jumps at 11, 13, 17, 19, 23, 29, 31', INK, 10)
    s.text(X0 + 6, 66, 'dashed: x / ln x', SEC, 10)
    return figure('PLATE 07 / THE PRIME STAIR', s,
                  NOTE + 'The prime counting staircase from 10 to 31 has seven jumps; the dashed curve is x / ln x, '
                  'and the vertical bar at 29 is pi(29) minus its estimate. A numerical picture, not a statement about a proof.',
                  'Prime counting staircase from 10 to 31 with a smooth estimate curve and the gap at 29')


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
    bx, bw, gp = 24, 80, 6
    for b in range(7):
        x = bx + b * (bw + gp)
        hot = b == 3
        s.rect(x, 40, bw, 26, 'none', INK if hot else SEC, 1.8 if hot else 1)
        s.text(x + bw / 2, 57, '%d-%d' % (100 * b + 1, 100 * b + 100), INK if hot else SEC, 10, 'middle')
    g0, cell = 70, 12
    gy = 104
    s.line(bx + 3 * (bw + gp), 66, g0, gy, GUIDE, 1, '2 3')
    s.line(bx + 3 * (bw + gp) + bw, 66, g0 + 10 * cell, gy, GUIDE, 1, '2 3')
    for r in range(10):
        for c in range(10):
            hot = r == 4 and c == 6
            s.rect(g0 + c * cell, gy + r * cell, cell, cell, INK if hot else 'none', INK if hot else GRID, 1)
    s.rect(g0, gy + 4 * cell, 10 * cell, cell, 'none', INK, 1.4)
    s.text(g0 - 6, gy + 4 * cell + 10, 'r=4', SEC, 9, 'end')
    s.text(g0 + 6 * cell + cell / 2, gy - 4, 'c=6', SEC, 9, 'middle')
    i = 347
    k = i - 1
    b, r, c = k // 100, (k % 100) // 10, k % 10
    assert (b, r, c) == (3, 4, 6)
    tx = 232
    s.text(tx, 112, 'bank b = 3 holds 301-400 (fourth group)', INK, 10)
    s.text(tx, 132, 'i - 1 = 346 = 3 x 100 + 4 x 10 + 6', INK, 10)
    s.text(tx, 152, 'leaf r = 4: fifth leaf', SEC, 10)
    s.text(tx, 168, 'slot c = 6: seventh slot', SEC, 10)
    s.text(tx, 188, 'i = 100b + 10r + c + 1 = %d' % (100 * b + 10 * r + c + 1), INK, 10)
    s.text(tx, 212, 'an ordinal, not a problem number', SEC, 10)
    return figure('PLATE 09 / SEVEN HUNDRED PROBLEMS', s,
                  NOTE + 'Seven banks of one hundred ordinals; the fourth bank is enlarged as ten leaves of ten slots. '
                  'Ordinal 347 decodes to bank 4, leaf 5, slot 7 counting from one. It numbers positions only.',
                  'Seven blocks of one hundred with the fourth enlarged as a ten by ten grid and cell 347 marked')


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
    a = [i ** 3 for i in range(5)]
    rows = [a]
    for _ in range(3):
        rows.append([rows[-1][i + 1] - rows[-1][i] for i in range(len(rows[-1]) - 1)])
    assert rows[1] == [1, 7, 19, 37] and rows[2] == [6, 12, 18] and rows[3] == [6, 6]
    pitch, x0 = 70, 100
    ys = [66, 108, 150, 192]
    names = ['a = i^3', 'D', 'D^2', 'D^3']
    for r, row in enumerate(rows):
        s.text(24, ys[r] + 4, names[r], SEC, 10)
        for i, v in enumerate(row):
            x = x0 + (i + r / 2) * pitch
            hot = r == 3
            s.text(x, ys[r] + 4, str(v), INK if r in (0, 3) else SEC, 13 if hot else 12, 'middle')
            if r < 3:
                xc = x0 + (i + (r + 1) / 2) * pitch
                if i < len(rows[r + 1]):
                    xp0 = x0 + (i + r / 2) * pitch
                    xp1 = x0 + (i + 1 + r / 2) * pitch
                    s.line(xp0 + 6, ys[r] + 10, xc - 6, ys[r + 1] - 12, GUIDE, 1)
                    s.line(xp1 - 6, ys[r] + 10, xc + 6, ys[r + 1] - 12, GUIDE, 1)
    s.rect(x0 + 1.5 * pitch - 28, ys[3] - 15, pitch + 56, 26, 'none', INK, 1.4)
    s.text(410, 70, 'each entry: right neighbour', INK, 10)
    s.text(410, 84, 'minus left neighbour', INK, 10)
    s.text(410, 114, 'row d is the constant d!', SEC, 10)
    s.text(410, 130, 'here d = 3: 6, 6, ...', SEC, 10)
    s.text(410, 160, 'row d + 1 is all zero', SEC, 10)
    s.text(410, 196, '3! = %d' % math.factorial(3), INK, 12)
    return figure('PLATE 14 / SEQUENCE AND PROOF', s,
                  NOTE + 'Forward differences of the cubes 0, 1, 8, 27, 64 shrink by one entry per row until the third row is constant at 3! = 6. '
                  'A worked sequence example, not a proof method from the source.',
                  'Triangular table of cubes with successive differences ending in a constant row of six')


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
