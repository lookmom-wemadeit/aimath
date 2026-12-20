"""v2 nov batch: one 640x240 monochrome figure per study, drawn from the finite objects the plates compute.

Each d_<id>() returns a self-contained <figure class="paper-fig"> built with tools/paper_diagrams.
"""
import math
from paper_diagrams import Svg, figure, INK, SEC, GRID, GUIDE, BG, BORDER, n

NOTE = 'Illustration for this browser study, not a source figure. '


# ------------------------------------------------------------------ 43 aaronson_ambainis
def d_aaronson_ambainis():
    s = Svg()
    W = [4, 2, 1, 1, 1, 1, 1]
    base, bx0, sc = 188, 46, 26
    s.text(40, 52, 'weights w_i over 11', SEC, 10)
    s.line(36, base, 290, base, SEC, 1)
    for k, w in enumerate(W):
        x = bx0 + k * 34
        s.rect(x, base - sc * w, 18, sc * w, INK if k == 0 else 'none', INK if k == 0 else SEC, 1)
        s.text(x + 9, base - sc * w - 6, str(w), INK if k == 0 else SEC, 10, 'middle')
        s.text(x + 9, base + 14, 'x%d' % (k + 1), INK if k == 0 else SEC, 10, 'middle')
    s.text(40, 226, 'f = (4x1+2x2+x3+x4+x5+x6+x7)/11', SEC, 10)
    # a matched pair differing only in x1, other six bits all +1
    rest = sum(W[1:])
    f_lo, f_hi = (rest - W[0]) / 11.0, (rest + W[0]) / 11.0
    ax, y0, y1 = 400, 205, 55
    ys = lambda v: y0 - (y0 - y1) * v
    s.line(ax, y0, ax, y1 - 6, SEC, 1)
    for v, lab in ((0, '0'), (0.5, '1/2'), (1, '1')):
        s.line(ax - 4, ys(v), ax, ys(v), SEC, 1)
        s.text(ax - 8, ys(v) + 3, lab, SEC, 10, 'end')
    s.dot(ax, ys(f_lo), 4)
    s.dot(ax, ys(f_hi), 4)
    s.line(ax, ys(f_lo), ax, ys(f_hi), INK, 1.4)
    s.arrow(ax + 36, ys(f_lo), ax + 36, ys(f_hi), INK, 1.4)
    s.line(ax + 8, ys(f_lo), ax + 36, ys(f_lo), GUIDE, 1, '2 3')
    s.line(ax + 8, ys(f_hi), ax + 36, ys(f_hi), GUIDE, 1, '2 3')
    s.text(ax + 46, ys((f_lo + f_hi) / 2) + 4, 'df = %d/11' % (2 * W[0]), INK, 11)
    s.text(ax + 10, ys(f_hi) - 8, 'x1=+1: %d/11' % (rest + W[0]), SEC, 10)
    s.text(ax + 10, ys(f_lo) + 16, 'x1=-1: %d/11' % (rest - W[0]), SEC, 10)
    s.text(330, 226, 'other six bits matched', SEC, 10)
    s.text(500, 140, 'influence', SEC, 10)
    s.text(500, 158, '(df/2)^2=(%d/11)^2' % W[0], INK, 11)
    s.text(500, 176, '= %d/121' % (W[0] ** 2), INK, 11)
    return figure('PLATE 43 / INFLUENTIAL COORDINATE / ONE FLIPPED SIGN',
                  s,
                  'Fig. 43. Seven weights of one sign-weighted sum, and one pair of sign vectors differing only in x1 with the other six bits '
                  'set to +1. The flip moves the sum by 8/11, so the squared half-difference is 16/121. A worked example of an influence, '
                  'not the Aaronson-Ambainis theorem.',
                  'Bar chart of seven weights and a vertical value axis with two points three elevenths and one, joined by an arrow of length eight elevenths')


# ------------------------------------------------------------------ 44 navier_stokes
def d_navier_stokes():
    s = Svg()
    L, ox, oy = 76, 50, 206  # cell side, plan origin (bottom-left)
    sx = lambda X: ox + L * X / math.pi
    sy = lambda Y: oy - L * Y / math.pi
    for i in range(3):
        s.line(ox + i * L, oy, ox + i * L, oy - 2 * L, GRID if i == 1 else SEC, 1)
        s.line(ox, oy - i * L, ox + 2 * L, oy - i * L, GRID if i == 1 else SEC, 1)
    for ci in range(2):
        for cj in range(2):
            sg = -1 if (ci + cj) & 1 else 1
            for c in (0.3, 0.6, 0.9):
                half = math.pi / 2 - math.asin(c)
                pts = []
                for k in range(24):
                    low = k < 12
                    tau = math.pi * ((k + 0.5) if low else (23 - k + 0.5)) / 12
                    X = math.pi / 2 - half * math.cos(tau)
                    Y0 = math.asin(c / math.sin(X))
                    pts.append((sx(ci * math.pi + X), sy(cj * math.pi + (Y0 if low else math.pi - Y0))))
                s.poly(pts, INK, 1, True)
                a, b = (pts[5], pts[6]) if sg > 0 else (pts[18], pts[17])
                s.arrow(a[0], a[1], b[0], b[1], INK, 1, 4)
            s.text(sx(ci * math.pi + math.pi / 2), sy(cj * math.pi + math.pi / 2) + 4, '+' if sg > 0 else '-', SEC, 11, 'middle')
    s.text(ox + L, 226, 'nodal lines at x = pi and y = pi', SEC, 10, 'middle')
    # amplitude insets: exp(-t/4) at t = 0 and t = 4
    bx, by, bh = 290, 205, 120
    s.text(bx, 52, 'amplitude exp(-t/4)', SEC, 10)
    s.line(bx - 6, by, bx + 140, by, SEC, 1)
    for k, t in enumerate((0, 4)):
        a = math.exp(-t / 4.0)
        x = bx + 20 + k * 60
        s.rect(x, by - bh * a, 28, bh * a, INK if k == 0 else 'none', INK, 1)
        s.text(x + 14, by + 14, 't=%d' % t, SEC, 10, 'middle')
        s.text(x + 14, by - bh * a - 6, '%.3f' % a, INK, 10, 'middle')
    s.text(450, 90, 'psi = sin x sin y e^(-t/4)', INK, 10)
    s.text(450, 108, 'unforced, 2D, nu = 1/8', SEC, 10)
    s.text(450, 126, 'contours psi = 0.3, 0.6, 0.9', SEC, 10)
    s.text(450, 144, 'plan fixed; height decays', SEC, 10)
    s.text(450, 170, 'not the 3D result', SEC, 10)
    return figure('PLATE 44 / UNFORCED VORTICES / TAYLOR-GREEN CELLS',
                  s,
                  'Fig. 44. Four counter-rotating cells of the unforced two-dimensional Taylor-Green flow with three streamline contours each and '
                  'arrowheads for the flow direction. The amplitude falls from 1 at t = 0 to 0.368 at t = 4. An exact classical example, not the three-dimensional result.',
                  'Periodic square split into four cells with nested closed streamlines turning in opposite directions and two amplitude bars')


# ------------------------------------------------------------------ 45 grh_anthropic
def d_grh_anthropic():
    s = Svg()
    t = 5.0
    terms = []
    re = im = 0.0
    sums = [(0.0, 0.0)]
    for k in range(4):
        m = 2 * k + 1
        a = (-1) ** k * m ** -0.5
        ph = -t * math.log(m)
        dx, dy = a * math.cos(ph), a * math.sin(ph)
        re += dx
        im += dy
        terms.append((m, (-1) ** k, m ** -0.5, math.degrees(ph) % 360))
        sums.append((re, im))
    xs = [p[0] for p in sums]
    ys = [p[1] for p in sums]
    sc = 150 / max(max(xs) - min(xs), max(ys) - min(ys))
    cx = 70 - min(xs) * sc
    cy = 130 + (max(ys) + min(ys)) / 2 * sc
    pt = lambda p: (cx + p[0] * sc, cy - p[1] * sc)
    s.line(36, cy, 290, cy, GRID, 1)
    s.line(cx, 44, cx, 226, GRID, 1)
    s.text(286, cy - 6, 'Re', SEC, 10, 'end')
    s.text(cx + 6, 52, 'Im', SEC, 10)
    for k in range(4):
        a, b = pt(sums[k]), pt(sums[k + 1])
        s.arrow(a[0], a[1], b[0], b[1], INK, 1.6, 6)
        s.dot(b[0], b[1], 2.5)
        s.text(b[0] + 6, b[1] - 6, 'P%d' % (k + 1), SEC, 10)
    s.dot(*pt(sums[0]), 2.5)
    s.text(36, 226, 'partial sums at t = 5', SEC, 10)
    x0 = 330
    s.text(x0, 54, 'k  denom  sign  modulus  phase', SEC, 10)
    s.line(x0, 60, 620, 60, GRID)
    for k, (m, sg, a, ph) in enumerate(terms):
        y = 82 + k * 20
        s.text(x0, y, str(k), INK, 11)
        s.text(x0 + 30, y, str(m), INK, 11)
        s.text(x0 + 84, y, '+' if sg > 0 else '-', INK, 11)
        s.text(x0 + 130, y, '%.3f' % a, INK, 11)
        s.text(x0 + 200, y, '%d deg' % round(ph), INK, 11)
    s.line(x0, 160, 620, 160, GRID)
    s.text(x0, 180, 'S = sum (-1)^k (2k+1)^(-1/2 - i t), k < 64', INK, 10)
    s.text(x0, 198, 'finite truncation; not the exact function', SEC, 10)
    s.text(x0, 214, 'a small modulus is not a zero', SEC, 10)
    return figure('PLATE 45 / AN L-SERIES IN PROFILE / ALTERNATING ODD TERMS',
                  s,
                  'Fig. 45. The first four terms of the alternating odd series at height t = 5 on the line Re s = 1/2, drawn head to tail in the complex plane, '
                  'with each term modulus and phase. The plate sums 64 terms; this is a finite truncation and not the exact L-function.',
                  'Four arrows laid head to tail in the complex plane and a table of denominators one three five seven with signs moduli and phases')


# ------------------------------------------------------------------ 46 vp_neq_vnp
def d_vp_neq_vnp():
    s = Svg()
    perms = [(0, 1, 2), (1, 2, 0), (2, 0, 1), (1, 0, 2), (0, 2, 1), (2, 1, 0)]
    names = ['identity', '3-cycle', '3-cycle', 'swap 12', 'swap 23', 'swap 13']
    d = 1
    perm_tot = det_tot = 0
    x0 = 36
    s.text(x0, 52, 'permutation   cells hit   product   sign', SEC, 10)
    s.line(x0, 58, 420, 58, GRID)
    for i, p in enumerate(perms):
        y0 = 66 + i * 27
        inv = sum(1 for a in range(3) for b in range(a + 1, 3) if p[a] > p[b])
        sg = -1 if inv & 1 else 1
        fixed = sum(1 for r in range(3) if p[r] == r)
        prod = d ** fixed
        perm_tot += prod
        det_tot += sg * prod
        s.text(x0, y0 + 16, names[i], INK, 10)
        for r in range(3):
            for c in range(3):
                bx, by = x0 + 100 + c * 8, y0 + 2 + r * 8
                s.rect(bx, by, 7, 7, INK if p[r] == c else 'none', GUIDE, 1)
        s.text(x0 + 180, y0 + 16, 'd^%d' % fixed if fixed else '1', INK, 11)
        s.text(x0 + 252, y0 + 16, '+' if sg > 0 else '-', INK, 11)
    s.line(x0, 232 - 14, 420, 232 - 14, GRID)
    bx = 460
    s.text(bx, 60, 'permanent = d^3 + 3d + 2', INK, 11)
    s.text(bx, 80, 'determinant = d^3 - 3d + 2', INK, 11)
    s.text(bx, 108, 'at d = 1', SEC, 10)
    for k, (lab, v) in enumerate((('permanent', perm_tot), ('determinant', det_tot))):
        y = 128 + k * 36
        s.rect(bx, y, 12 * v + 2, 16, INK if v else 'none', INK, 1)
        s.text(bx + 12 * v + 10, y + 12, '%s %d' % (lab, v), INK, 11)
    s.text(bx, 214, 'no circuit bound follows', SEC, 10)
    return figure('PLATE 46 / DETERMINANT VS PERMANENT / SIX PRODUCTS',
                  s,
                  'Fig. 46. The six permutations of a 3 x 3 matrix with diagonal d and off-diagonal 1. At d = 1 every product is 1, so the permanent is 6 '
                  'while the odd permutations cancel the even ones in the determinant, giving 0. A small finite calculation, not a circuit lower bound.',
                  'Table of six three by three permutation patterns with products and signs, and two bars for permanent six and determinant zero at d equal one')


# ------------------------------------------------------------------ 47 quantum_ip
def d_quantum_ip():
    s = Svg()
    th = math.radians(30)
    ox, oy, R = 150, 190, 130
    s.line(ox - 100, oy, ox + 110, oy, GRID, 1)
    s.line(ox, oy + 8, ox, oy - 150, GRID, 1)
    s.text(ox + 6, oy - 154, '|0>', SEC, 10)
    s.text(ox + 112, oy + 4, '|1>', SEC, 10)
    s.arrow(ox, oy, ox, oy - R, INK, 1.6, 7)
    tx, ty = ox + R * math.sin(th), oy - R * math.cos(th)
    s.arrow(ox, oy, tx, ty, INK, 1.6, 7)
    s.text(ox - 8, oy - R / 2, 'out', SEC, 10, 'end')
    s.text(tx + 6, ty + 4, 'return', SEC, 10)
    s.line(tx, ty, ox, ty, GUIDE, 1, '3 3')
    s.line(tx, ty, tx, oy, GUIDE, 1, '3 3')
    s.text(ox - 6, ty + 4, 'cos', SEC, 10, 'end')
    s.text(tx + 4, oy + 14, 'sin', SEC, 10)
    r = 54
    n_ = 16
    pts = [(ox + r * math.sin(th * k / n_), oy - r * math.cos(th * k / n_)) for k in range(n_ + 1)]
    s.poly(pts, SEC, 1)
    s.text(ox + 12, oy - 62, '30 deg', SEC, 10)
    p0, p1 = math.cos(th) ** 2, math.sin(th) ** 2
    bx, L = 350, 220
    s.text(bx, 64, 'squared projections', SEC, 10)
    for k, (lab, p) in enumerate((('outcome 0', p0), ('outcome 1', p1))):
        y = 84 + k * 46
        s.rect(bx, y, L, 20, 'none', GUIDE, 1)
        s.rect(bx, y, L * p, 20, INK if k == 0 else SEC, INK, 1)
        s.text(bx, y - 5, lab, SEC, 10)
        s.text(bx + L + 8, y + 14, '%.3f' % p, INK, 11)
    s.text(bx, 190, 'cos^2 + sin^2 = %.3f + %.3f = 1' % (p0, p1), INK, 11)
    s.text(bx, 210, 'one measured round, not a proof system', SEC, 10)
    return figure('PLATE 47 / RETURN CHANNEL / ONE ROTATED QUBIT',
                  s,
                  'Fig. 47. A vertical |0> state sent out and returned rotated by 30 degrees, with its two amplitude projections and the squared '
                  'probabilities 0.75 and 0.25. One round illustrates measurement and is not a complexity-class inclusion.',
                  'Vertical arrow and an arrow rotated thirty degrees with dashed projections, and two bars of length three quarters and one quarter')


# ------------------------------------------------------------------ 48 strassen_euclidean
def d_strassen_euclidean():
    s = Svg()
    a = 4
    ra, r3 = a, 3
    # two unfolding blocks
    s.text(36, 52, 'two flattenings of T, a = 4', SEC, 10)
    for k, (lab, rows, rk, y) in enumerate((('mode 1', a, ra, 66), ('mode 2', 3, r3, 130))):
        h = 10 * rows
        s.rect(36, y, 150, h, 'none', INK, 1)
        for i in range(rows):
            s.line(36, y + 10 * i, 186, y + 10 * i, GRID, 1)
        s.text(196, y + h / 2 + 4, '%s rank %d' % (lab, rk), INK, 11)
    s.text(36, 190, 'third flattening: rank 3a = %d' % (3 * a), SEC, 10)
    s.text(36, 208, 'tensor square: ranks (%d, 9)' % (a * a), SEC, 10)
    ox, oy, u = 360, 202, 32
    s.axes(ox, oy, ox + 6 * u + 14, oy - 3.4 * u - 6)
    for kx in range(7):
        s.line(ox + kx * u, oy, ox + kx * u, oy + 4, SEC, 1)
        s.text(ox + kx * u, oy + 15, str(kx), SEC, 10, 'middle')
    for ky in range(4):
        s.line(ox - 4, oy - ky * u, ox, oy - ky * u, SEC, 1)
        s.text(ox - 8, oy - ky * u + 3, str(ky), SEC, 10, 'end')
    la, l3 = math.log2(ra), math.log2(r3)
    px, py = ox + la * u, oy - l3 * u
    qx, qy = ox + 2 * la * u, oy - 2 * l3 * u
    for X, Y in ((px, py), (qx, qy)):
        s.line(X, Y, X, oy, GUIDE, 1, '2 3')
        s.line(X, Y, ox, Y, GUIDE, 1, '2 3')
    s.arrow(ox, oy, px, py, INK, 1.6, 7)
    s.arrow(ox, oy, qx, qy, SEC, 1.4, 7, '4 3')
    s.dot(px, py, 3)
    s.dot(qx, qy, 3)
    s.text(px + 8, py + 14, '(%.0f, %.3f)' % (la, l3), INK, 10)
    s.text(qx - 8, qy - 8, '(%.0f, %.3f)' % (2 * la, 2 * l3), INK, 10, 'end')
    s.text(ox + 6 * u + 20, oy + 3, 'log2 a', SEC, 10)
    s.text(ox + 6, oy - 3.4 * u - 6, 'log2 3', SEC, 10)
    s.text(360, 56, 'Euclidean length %.3f, doubled %.3f' % (math.hypot(la, l3), 2 * math.hypot(la, l3)), SEC, 10)
    s.text(360, 70, 'coordinate sketch, not the spectrum', SEC, 10)
    return figure('PLATE 48 / EUCLIDEAN SPECTRUM / TWO FLATTENING RANKS',
                  s,
                  'Fig. 48. For a = 4 the first two flattening ranks are 4 and 3, so the log-rank point is (2, 1.585); the tensor square gives ranks 16 and 9 and '
                  'the doubled point (4, 3.170). A coordinate sketch of one example, not the full asymptotic spectrum.',
                  'Two matrix blocks with rank four and rank three and a coordinate plane with an arrow to the point two and one point five eight five and a dashed arrow to its double')


# ------------------------------------------------------------------ 49 omega_nine_fourths
def d_omega_nine_fourths():
    s = Svg()
    ox, oy, ux, uy = 60, 206, 34, 7
    K = 8
    s.axes(ox, oy, ox + K * ux + 10, oy - 24 * uy - 8)
    for k in range(K + 1):
        s.line(ox + k * ux, oy, ox + k * ux, oy + 4, SEC, 1)
        s.text(ox + k * ux, oy + 15, str(k), SEC, 10, 'middle')
    for l in range(0, 25, 3):
        s.line(ox - 4, oy - l * uy, ox, oy - l * uy, SEC, 1)
        s.text(ox - 8, oy - l * uy + 3, str(l), SEC, 10, 'end')
    s.text(ox + K * ux + 10, oy + 30, 'k = log2 n', SEC, 10, 'end')
    s.text(ox + 8, 34, 'log2 cost', SEC, 10)
    # staircase floor(9k/4)
    pts = [(ox, oy)]
    for level in range(1, 9 * K // 4 + 1):
        x = ox + 4 * level * ux / 9
        pts.extend(((x, oy - (level - 1) * uy), (x, oy - level * uy)))
    s.poly(pts, GUIDE, 1)
    s.line(ox, oy, ox + K * ux, oy - 2.25 * K * uy, INK, 1.8)
    s.line(ox, oy, ox + K * ux, oy - 3 * K * uy, SEC, 1.2, '5 4')
    cx = ox + 4 * ux
    s.line(cx, oy, cx, oy - 12 * uy, GUIDE, 1, '2 3')
    s.dot(cx, oy - 9 * uy, 3.4)
    s.dot(cx, oy - 12 * uy, 3, BG)
    s.circle(cx, oy - 12 * uy, 3, BG, SEC, 1.2)
    s.text(cx + 8, oy - 9 * uy + 14, '(4, 9)', INK, 10)
    s.text(cx + 8, oy - 12 * uy - 6, '(4, 12)', SEC, 10)
    tx = 360
    s.text(tx, 62, 'n = 2^4 = 16', INK, 11)
    s.text(tx, 82, 'model cost n^(9/4) = 2^9 = 512', INK, 11)
    s.text(tx, 102, 'cubic comparator 2^12 = 4096', SEC, 11)
    s.line(tx, 114, 620, 114, GRID)
    s.text(tx, 134, 'solid slope 9/4: four input', SEC, 10)
    s.text(tx, 148, 'doublings against nine output', SEC, 10)
    s.text(tx, 162, 'doublings; shared stops at k = 4, 8', SEC, 10)
    s.text(tx, 190, 'a model exponent, not a runtime', SEC, 10)
    s.text(tx, 204, 'measurement or a settled optimum', SEC, 10)
    return figure('PLATE 49 / NINE FOURTHS / FOUR TICKS, NINE RISERS',
                  s,
                  'Fig. 49. Log-log scale for n = 2^k: the slope-9/4 model line with its staircase of whole levels, and a dashed cubic comparator. At k = 4 the model '
                  'reaches 2^9 = 512 against 2^12. A scale model of one proposed exponent, not a measurement.',
                  'Plot of log cost against k with a solid line of slope nine fourths, a staircase under it and a dashed steeper line, with the points four nine and four twelve marked')


# ------------------------------------------------------------------ 50 polygon_vc6
def d_polygon_vc6():
    s = Svg()
    u, ox, oy = 21, 40, 224
    X = lambda px: ox + u * px
    Y = lambda py: oy - u * py
    s.poly([(X(0), Y(0)), (X(8), Y(0)), (X(8), Y(2)), (X(2), Y(2)), (X(2), Y(8)), (X(0), Y(8))], INK, 1.4, True)
    ex = 2.3
    s.dot(X(ex), Y(1), 3.4)
    s.text(X(ex) + 6, Y(1) + 14, 'eye (2.3, 1)', SEC, 10)
    s.line(X(3), Y(1), X(1), Y(3), GUIDE, 1, '4 3')
    s.text(X(3) + 4, Y(1) - 4, '(3, 1)', SEC, 10)
    bits = ''
    for j in range(3, 9):
        x2 = ex - (ex - 1) / (j - 1.0)
        vis = ex <= (2 * j - 3) / (j - 2)
        bits += '1' if vis else '0'
        if vis:
            s.line(X(ex), Y(1), X(1), Y(j), INK, 1)
            s.dot(X(1), Y(j), 2.8)
        else:
            s.line(X(ex), Y(1), X(x2), Y(2), SEC, 1)
            s.line(X(x2), Y(2), X(1), Y(j), GUIDE, 1, '2 3')
            s.circle(X(1), Y(j), 2.8, BG, SEC, 1)
        s.text(X(1) - 8, Y(j) + 4, str(j), SEC, 10, 'end')
    s.dot(X(2), Y(2), 2.2, SEC)
    s.text(X(2) + 5, Y(2) - 5, '(2, 2)', SEC, 10)
    tx = 330
    s.text(tx, 56, 'target (1, j) seen when', SEC, 10)
    s.text(tx, 72, 'x <= (2j - 3)/(j - 2)', INK, 11)
    s.line(tx, 80, 620, 80, GRID)
    s.text(tx, 96, 'j   threshold   at x = 2.3', SEC, 10)
    for q, j in enumerate(range(3, 9)):
        thr = '3' if j == 3 else '%d/%d' % (2 * j - 3, j - 2)
        y = 116 + q * 18
        s.text(tx, y, str(j), INK, 11)
        s.text(tx + 34, y, thr, INK, 11)
        s.text(tx + 120, y, 'seen' if bits[q] == '1' else 'blocked', INK if bits[q] == '1' else SEC, 11)
    s.text(tx, 232, 'one sweep gives 7 sets, not all 64', SEC, 10)
    return figure('PLATE 50 / SIX SIGHTLINES / L-SHAPED POLYGON',
                  s,
                  'Fig. 50. Plan of the L-shaped polygon with an eye at (2.3, 1): rays to the pins (1, j) for j = 3 to 8, the grazing segment from (3, 1) to (1, 3) '
                  'through the corner, and the ray toward (1, 6) clipped at the wall. A worked example of visibility, not the VC-dimension proof.',
                  'L-shaped polygon with an eye in the horizontal arm, three solid rays to pins in the vertical arm and three rays clipped at the wall')


# ------------------------------------------------------------------ 51 strongly_poly_lp
def d_strongly_poly_lp():
    s = Svg()
    u, ox, oy = 38, 60, 206
    X = lambda px: ox + u * px
    Y = lambda py: oy - u * py
    V = [(0, 0), (4, 0), (4, 2), (2, 4), (0, 4)]
    xh = 0.0
    while xh < 4.0:
        top = min(4.0, 6 - xh)
        s.line(X(xh), Y(0), X(xh), Y(top), GRID, 1)
        xh += 0.2
    s.poly([(X(a), Y(b)) for a, b in V], INK, 1.6, True)
    s.line(X(1.4), Y(4.6), X(4.6), Y(1.4), SEC, 1.2, '6 4')
    s.arrow(X(3), Y(3), X(3) + 34 * math.cos(math.pi / 4), Y(3) - 34 * math.sin(math.pi / 4), INK, 1.6, 7)
    s.text(X(3) + 28, Y(3) - 30, 'c', INK, 11)
    for a, b in V:
        s.dot(X(a), Y(b), 2.5)
    s.dot(X(4), Y(2), 4)
    s.dot(X(2), Y(4), 4)
    s.text(X(4) + 8, Y(2) + 4, '(4, 2)', INK, 10)
    s.text(X(2) - 8, Y(4) - 8, '(2, 4)', INK, 10, 'end')
    s.text(X(0), 226, 'x + y <= 6 cuts the square [0,4]^2', SEC, 10)
    tx = 360
    c = math.cos(math.pi / 4)
    s.text(tx, 56, 'objective c = (cos 45, sin 45)', SEC, 10)
    s.line(tx, 64, 620, 64, GRID)
    s.text(tx, 80, 'corner    c . v', SEC, 10)
    best = max(c * a + c * b for a, b in V)
    for q, (a, b) in enumerate(V):
        v = c * a + c * b
        y = 100 + q * 20
        top = abs(v - best) < 1e-9
        s.text(tx, y, '(%d, %d)' % (a, b), INK if top else SEC, 11)
        s.text(tx + 90, y, '%.3f' % v, INK if top else SEC, 11)
        if top:
            s.text(tx + 160, y, 'tied maximum', INK, 10)
    s.line(tx, 206, 620, 206, GRID)
    s.text(tx, 222, 'geometry of one polygon, not a solver', SEC, 10)
    return figure('PLATE 51 / SUPPORTING LINE / PENTAGON AT 45 DEGREES',
                  s,
                  'Fig. 51. The pentagon [0,4]^2 cut by x + y <= 6 with the supporting line x + y = 6 touching (4, 2) and (2, 4) at once when the objective points at 45 degrees; '
                  'both corners score 4.243. Geometry of one polygon, not a proposed solver.',
                  'Hatched pentagon with a dashed line along its slanted edge and an arrow normal to it, with corner scores listed beside it')


# ------------------------------------------------------------------ 52 poly_hirsch_disproof
def d_poly_hirsch_disproof():
    s = Svg()
    N = 6
    # BFS over the prism graph from bottom corner 0
    dist = {(0, 0): 0}
    queue = [(0, 0)]
    for v in queue:
        L, i = v
        for w in (((L), (i + 1) % N), ((L), (i - 1) % N), (1 - L, i)):
            if w not in dist:
                dist[w] = dist[v] + 1
                queue.append(w)
    diam = max(dist.values())
    x0, dx, yb, yt = 70, 78, 182, 98
    px = lambda i: x0 + i * dx
    for i in range(N):
        s.line(px(i), yb, px(i), yt, GRID, 1)
    for L, y in ((0, yb), (1, yt)):
        s.line(px(0), y, px(N - 1), y, SEC, 1)
    # wrap marks: edge between corner N-1 and corner 0 on each ring
    for y in (yb, yt):
        s.path('M%s %s Q%s %s %s %s' % (n(px(N - 1)), n(y), n(px(N - 1) + 36), n(y), n(px(N - 1) + 36), n(y + 16 if y == yb else y - 16)), SEC, 1, 'none', '3 3')
        s.path('M%s %s Q%s %s %s %s' % (n(px(0)), n(y), n(px(0) - 36), n(y), n(px(0) - 36), n(y + 16 if y == yb else y - 16)), SEC, 1, 'none', '3 3')
    m = N // 2
    s.poly([(px(i), yb) for i in range(0, m + 1)] + [(px(m), yt)], INK, 2.6)
    s.line(px(0), yb, px(m), yt, GUIDE, 1.2, '5 4')
    for L, y in ((0, yb), (1, yt)):
        for i in range(N):
            on = (L == 0 and i <= m) or (L == 1 and i == m)
            s.circle(px(i), y, 10, INK if on else BG, INK if on else SEC, 1.2)
            s.text(px(i), y + 4, str(dist[(L, i)]), BG if on else INK, 11, 'middle')
    s.text(px(0) - 36, yb + 30, 'wrap', SEC, 10, 'middle')
    s.text(px(N - 1) + 36, yb + 30, 'wrap', SEC, 10, 'middle')
    s.text(x0, 58, 'hexagonal prism unrolled; numbers are edge distances from bottom corner 0', SEC, 10)
    s.text(x0, 228, 'solid: shortest path of %d edges   dashed: straight chord through the solid' % diam, SEC, 10)
    s.text(px(m) + 18, yt - 18, 'top corner %d: distance %d = floor(n/2)+1' % (m, diam), INK, 10)
    return figure('PLATE 52 / THE LONG WAY ROUND / PRISM GRAPH DISTANCES',
                  s,
                  'Fig. 52. The hexagonal prism graph unrolled as a ladder, with distances from one bottom corner by breadth-first search. The farthest corner is the top vertex three steps around, '
                  'at distance 4 = floor(6/2) + 1. This family illustrates graph distance and is not a disproof.',
                  'Ladder of two rows of six circles joined by rungs with edge distances written inside and a four edge path highlighted')


# ------------------------------------------------------------------ 53 hadwiger_cover_3d
def d_hadwiger_cover_3d():
    s = Svg()
    # left: 2x2 plan section at s = 1/2
    side, ox, oy = 70, 50, 190
    s.text(40, 52, 'plan section at s = 1/2', SEC, 10)
    for i in range(2):
        for j in range(2):
            s.rect(ox + i * side, oy - (j + 1) * side, side, side, 'none', INK, 1.4)
            s.dot(ox + i * 2 * side, oy - j * 2 * side, 3)
    s.rect(ox, oy - 2 * side, 2 * side, 2 * side, 'none', SEC, 1, '3 3')
    for (px, py) in ((0, 0), (2, 0), (0, 2), (2, 2)):
        s.text(ox + px * side + (-6 if px == 0 else 6), oy - py * side + (14 if py == 0 else -8), '(%d,%d)' % (px // 2, py // 2), SEC, 10, 'end' if px == 0 else 'start')
    s.text(ox + side, 214, 'corner anchors keyed', SEC, 10, 'middle')
    # right: eight separated octants in oblique projection
    cs, ex, ox2, oy2 = 46, 14, 380, 206
    dxo, dyo = 0.5, 0.35

    def box(x, y, z):
        ax = ox2 + x * (cs + ex) + z * dxo * (cs + ex)
        ay = oy2 - y * (cs + ex) - z * dyo * (cs + ex)
        fx, fy = ax, ay - cs
        tx, ty = dxo * cs, dyo * cs
        s.poly([(fx, fy), (fx + cs, fy), (fx + cs, fy + cs), (fx, fy + cs)], INK, 1.2, True, BG)
        s.poly([(fx, fy), (fx + tx, fy - ty), (fx + cs + tx, fy - ty), (fx + cs, fy)], SEC, 1, True, BG)
        s.poly([(fx + cs, fy), (fx + cs + tx, fy - ty), (fx + cs + tx, fy + cs - ty), (fx + cs, fy + cs)], SEC, 1, True, BG)

    for z in (1, 0):
        for y in (0, 1):
            for x in (0, 1):
                box(x, y, z)
    s.text(300, 52, 'eight copies of side s', SEC, 10)
    s.text(300, 228, '8 s^3 = 1 at s = 1/2: exact tiling', INK, 10)
    s.text(300, 214, 'gap diagonal sqrt3 (1-2s) = 0', SEC, 10)
    return figure('PLATE 53 / EIGHT SMALLER CUBES / HALF-SIZE COPIES',
                  s,
                  'Fig. 53. Left: the 2 x 2 plan section of eight cubes of side 1/2 anchored at the corners of the unit cube. Right: the same eight copies pulled apart in an oblique view. '
                  'At s = 1/2 they tile exactly. Below that scale the three intersecting slabs left uncovered cut a segment of length sqrt(3)(1 - 2s) from the body diagonal. This example is a cube.',
                  'Plan of four squares in a two by two arrangement with corner dots and an oblique view of eight separated cubes')


# ------------------------------------------------------------------ 54 google_factoring
def d_google_factoring():
    s = Svg()
    a, b = 15, 2
    u = 9
    ox, oy = 36, 214
    X = lambda px: ox + u * px
    Y = lambda py: oy - u * py
    w = a - b
    s.rect(X(0), Y(w), X(a) - X(0), Y(0) - Y(w), 'none', INK, 1.4)
    s.rect(X(0), Y(a), X(w) - X(0), Y(w) - Y(a), 'none', INK, 1.4)
    s.rect(X(w), Y(a), X(a) - X(w), Y(w) - Y(a), 'none', SEC, 1, '3 3')
    s.line(X(0), Y(w), X(w), Y(w), SEC, 1)
    s.text(X(w) + 4, Y(a) + 11, 'cut 2 x 2', SEC, 10)
    s.text(X(a / 2.0), Y(0) + 14, '15', SEC, 10, 'middle')
    s.text(X(0) - 6, Y(a / 2.0), '15', SEC, 10, 'end')
    s.text(X(0), 50, '15^2 - 2^2 = 221', SEC, 10)
    s.arrow(X(a) + 14, Y(6), X(a) + 50, Y(6), SEC, 1.2, 6)
    # rearranged rectangle (a-b) x (a+b): long bar 15 x 13 with the short leg turned beside it
    rx = X(a) + 62
    s.rect(rx, Y(w), u * a, Y(0) - Y(w), 'none', INK, 1.4)
    s.rect(rx + u * a, Y(w), u * b, Y(0) - Y(w), 'none', INK, 1.4)
    s.line(rx + u * a, Y(w), rx + u * a, Y(0), SEC, 1, '3 3')
    s.text(rx + u * (a + b) / 2.0, Y(0) + 14, '17 = 15 + 2', INK, 10, 'middle')
    s.text(rx - 6, Y(w / 2.0) + 3, '13', INK, 10, 'end')
    s.text(rx + u * a / 2.0, Y(w / 2.0) + 4, '221 = 13 x 17', INK, 11, 'middle')
    # trial table
    tx = 470
    s.text(tx, 56, 'a   a^2-221   square?', SEC, 10)
    s.line(tx, 62, 620, 62, GRID)
    for q, aa in enumerate(range(15, 21)):
        d = aa * aa - 221
        r = math.isqrt(d)
        y = 80 + q * 17
        sq = r * r == d
        s.text(tx, y, str(aa), INK if sq else SEC, 11)
        s.text(tx + 28, y, str(d), INK if sq else SEC, 11)
        s.text(tx + 86, y, 'yes, 2^2' if sq else 'no', INK if sq else SEC, 11)
    s.text(tx, 196, 'classical Fermat step on', SEC, 10)
    s.text(tx, 210, 'one small number only', SEC, 10)
    return figure('PLATE 54 / SQUARE DIFFERENCE / 15 SQUARED MINUS 2 SQUARED',
                  s,
                  'Fig. 54. A 15 x 15 square loses a 2 x 2 corner and the remaining L, of area 221, is cut and turned into a 13 x 17 rectangle; the table shows only a = 15 '
                  'gives a perfect square among the trial sides 15 to 20. An arithmetic example, not a claimed factoring method.',
                  'Fifteen by fifteen square with a two by two corner notch, an arrow to a thirteen by seventeen rectangle and a table of trial sides')


def d_memory_axes():
    s = Svg()
    ox, oy, unit = 55, 188, 113
    s.text(20, 50, 'PART I   /   AXES ONLY', INK, 11)
    s.arrow(ox, oy, ox, oy - unit, INK, 1.6)
    s.arrow(ox, oy, ox + 160, oy, INK, 1.6)
    s.text(ox - 11, oy - unit + 5, 'T', INK, 12, 'end')
    s.text(222, oy + 4, 'h', INK, 12)
    s.dot(ox, oy, 3)
    s.text(ox - 9, oy + 15, '0', SEC, 10, 'end')
    s.text(ox - 12, 133, 'h=0', INK, 10, 'end')
    s.text(132, 207, 'T=0', INK, 10, 'middle')
    s.text(141, 112, 'T > 0 and h > 0', SEC, 10, 'middle')
    s.text(141, 130, 'outside Part I', SEC, 10, 'middle')
    s.line(249, 42, 249, 225, BORDER)
    m = math.tanh(1)
    gap = math.hypot(1, .75)
    for cx, title, dx, dz in ((344, 'T = 1/2, h = 0', 0, m),
                              (518, 'T = 0, h = 3/4', .75 / gap, 1 / gap)):
        s.text(cx + 11, 50, title, INK, 11, 'middle')
        y, r = 165, 84
        s.line(cx - 23, y, cx + 77, y, GUIDE)
        s.line(cx, y + 8, cx, y - r - 8, SEC, 1, '3 3')
        s.text(cx - 8, y - r + 3, '1', SEC, 10, 'end')
        s.text(cx - 8, y + 4, '0', SEC, 10, 'end')
        arc = [(cx + r * math.sin(i * math.pi / 144),
                y - r * math.cos(i * math.pi / 144)) for i in range(49)]
        s.poly(arc, SEC, 1)
        x1, y1 = cx + r * dx, y - r * dz
        if dx:
            s.line(x1, y1, x1, y, SEC, 1, '3 3')
            s.line(cx, y1, x1, y1, SEC, 1, '3 3')
        s.line(cx, y, x1, y1, INK, 2.3)
        s.dot(x1, y1, 3.3)
        s.dot(cx, y, 2)
        s.text(cx + 11, 194, '(%.3f, %.3f)' % (dx, dz), INK, 11, 'middle')
    s.text(355, 217, 'gap 1', SEC, 11, 'middle')
    s.text(529, 217, 'gap %.2f' % gap, SEC, 11, 'middle')
    return figure('PLATE 51 / A HINGE AT ZERO', s,
                  'Illustration for this browser study, not a source figure. Part I treats the axes separately. '
                  'At right, two states of a single spin are shown in the X,Z plane against a unit arc. '
                  'Neither state measures a memory lifetime.',
                  'The parameter axes meet at zero. With heat alone the arrow shortens to 0.762. '
                  'With a field alone it tilts to (0.6, 0.8) and retains unit length.')


def d_compression():
    s = Svg()
    r = 6
    c = (11 - r) / 2
    sample = range(-12, 13)
    positive = [i for i in sample if abs(i - c) <= r]
    lo, hi = min(positive), max(positive)
    recovered = [i for i in sample if lo <= i <= hi]

    def rail(i, side):
        return 320 + side * (264 - 47 * (i / 12) ** 2), 133 - 6 * i

    for side, marks in ((-1, positive), (1, recovered)):
        s.text(112 if side < 0 else 528, 47, 'Sample' if side < 0 else 'Reconstruction', INK, 11, 'middle')
        s.poly([rail(i, side) for i in sample], SEC, 1.1)
        for i in sample:
            a, b = rail(i, side)
            if i in marks:
                end = lo if 2 * i <= lo + hi else hi
                x, y = 320 + 44 * side, 133 - 6 * end
                path = 'M%s %s C%s %s %s %s %s %s' % (
                    n(a), n(b), n(a - side * 88), n(b + (24 if end == lo else -24)),
                    n(x + side * 52), n(y), n(x), n(y))
                s.path(path, INK if i == end else SEC, 1.5 if i == end else .8)
                s.dot(a, b, 2, INK)
            else:
                s.line(a, b, a - 36 * side, b, GUIDE, .9)
                s.circle(a, b, 1.7, BG, SEC, .9)
            if i in (lo, hi):
                s.circle(a, b, 4.1, 'none', INK, .9)
            if i in (-12, lo, hi, 12):
                s.text(a + 11 * side, b + 3, str(i), SEC, 10, 'end' if side < 0 else 'start')
    s.text(320, 47, 'Retained examples', SEC, 10, 'middle')
    for i in (lo, hi):
        y = 133 - 6 * i
        s.line(276, y, 364, y, INK, 1.5)
        s.dot(320, y, 3)
        s.text(320, y - 10, '(%d, +)' % i, INK, 11, 'middle')
    s.text(320, 185, 'No side bits', SEC, 10, 'middle')
    s.text(35, 226, 'r = 6   c = 2.5', SEC, 10)
    s.text(320, 226, '%d positives  ->  2 kept' % len(positive), INK, 11, 'middle')
    s.text(607, 226, 'Predict + on [%d,%d]' % (lo, hi), SEC, 10, 'end')
    return figure('PLATE 52 / TWO STRINGS ACROSS', s,
                  'Illustration for this browser study, not a source figure. Solid dots are positive '
                  'examples, open dots negative. Only the circled extremes cross the gap. The original '
                  'interval [-3.5,8.5] and the reconstructed interval [-3,8] agree on all 25 integers.',
                  'Facing combs show 25 labels compressed to the positive examples at minus three and eight.')


def d_fictitious_play():
    from fractions import Fraction
    s = Svg()
    B = ((0, -51, -50, -49), (51, 0, -12, 12), (50, 12, 0, -12), (49, -12, 12, 0))
    names = 'BRPS'
    s.text(20, 49, '51 A    /    B = bootstrap', SEC, 10)
    for i, row in enumerate(B):
        x, y = 69+41*i, 92+26*i
        s.text(x, 70, names[i], SEC, 11, 'middle')
        s.text(31, y+4, names[i], SEC, 11, 'middle')
        for j, v in enumerate(row):
            col = 69+41*j
            s.rect(col-20.5, y-13, 41, 26, BG, GUIDE)
            s.text(col, y+4, str(v), INK if j == 0 else SEC, 11, 'middle')
    s.line(237, 41, 237, 224, GRID)
    s.text(257, 49, 'Runs after B    /    one mark per round', SEC, 10)
    for i, name in enumerate(names[1:]):
        s.text(330+94*i, 71, name, SEC, 11, 'middle')
    s.text(579, 71, 'gap', SEC, 11, 'middle')
    counts = [0]*4
    score = [0]*4
    runs = []
    for t in range(1, 83):
        action = max(range(4), key=score.__getitem__)
        counts[action] += 1
        score = [sum(a*b for a, b in zip(row, counts)) for row in B]
        if t == 1:
            continue
        if not runs or runs[-1][0] != action:
            runs.append([action, 0])
        runs[-1][1] += 1
        if t not in (10, 37, 82):
            continue
        y = 95+36*(len(runs)//3-1)
        s.text(251, y+4, 'T=%d' % t, SEC, 10)
        for j, length in runs[-3:]:
            x = 330+94*(j-1)
            s.line(x-40, y, x+40, y, GRID)
            for k in range(length):
                pos = x+4.5*(k-(length-1)/2)
                s.line(pos, y-5, pos, y+5, INK, 1.6)
            s.text(x, y+18, str(length), SEC, 10, 'middle')
        s.text(579, y+4, str(Fraction(2*max(score), 51*t)), INK, 11, 'middle')
    s.line(17, 196, 623, 196, GRID)
    s.text(20, 219, 'T=82   counts = (%d, %d, %d, %d)' % tuple(counts), INK, 11)
    s.text(619, 219, 'next R: %d beats S: %d by %d' % (score[1], score[3], score[1]-score[3]), INK, 11, 'end')
    return figure('PLATE 63 / ODD TURNS', s,
                  NOTE + 'Apply the bootstrap of Definition 3 to the half-strength rock-paper-scissors game. '
                  'Each row shows three new runs and the empirical gap over all rounds so far, including B. '
                  'These finite counts do not establish a convergence rate.',
                  'A four-action payoff matrix and runs of odd lengths one through seventeen. At round 82 the gap is one seventeenth.')


def d_posted_prices():
    s = Svg()
    values = (0, 4, 4, 8)
    price = 2.5
    names = ('-', 'A', 'B', 'AB', 'C', 'AC', 'BC', 'ABC')
    size = [0, 1, 1, 2, 1, 2, 2, 3]
    early = [values[k] for k in size]
    first = max(range(8), key=lambda m: (early[m] - price * size[m], -size[m], -m))
    s.text(22, 52, 'First buyer at p = 2.5', INK, 11)
    for x, label in zip((26, 78, 131, 194), ('items', 'value', 'price', 'net')):
        s.text(x, 79, label, SEC, 10)
    s.line(22, 87, 222, 87, GUIDE)
    for k, value in enumerate(values):
        y = 106 + 24 * k
        col = INK if k == size[first] else SEC
        for x, z in zip((40, 93, 146, 204), (k, value, k * price, value - k * price)):
            s.text(x, y, n(z), col, 11, 'middle')
        if k == size[first]:
            s.rect(22, y - 14, 202, 20, 'none', INK)
    s.text(22, 212, 'First takes %s on both sides' % names[first], INK, 10)
    s.line(240, 42, 240, 222, GRID)
    s.text(258, 52, 'Late values', SEC, 11)
    s.text(390, 52, 'Posted allocation', SEC, 10)
    s.text(523, 52, 'Offline best', SEC, 10)
    sums = [0, 0]
    for j, weights in enumerate(((2, 5, 9), (10, 7, 3))):
        late = [sum(v for i, v in enumerate(weights) if m & (1 << i)) for m in range(8)]
        second = max((m for m in range(8) if not m & first),
                     key=lambda m: (late[m] - price * size[m], -size[m], -m))
        ideal = max(range(8), key=lambda m: early[m] + late[7 ^ m])
        y = 86 + j * 51
        s.text(258, y, '%s: %d, %d, %d' % (('L', 'R')[j], *weights), INK, 11)
        for i, (a, b) in enumerate(((first, second), (ideal, 7 ^ ideal))):
            x = 392 + 132 * i
            amount = early[a] + late[b]
            sums[i] += amount
            s.text(x, y, '%s | %s' % (names[a], names[b]), INK, 11)
            s.text(x, y + 17, '%d + %d = %d' % (early[a], late[b], amount), SEC, 10)
    s.line(258, 172, 610, 172, GUIDE)
    s.text(258, 194, 'Equal odds', SEC, 11)
    for j, total in enumerate(sums):
        s.text(392 + 132 * j, 194, n(total / 2), INK, 12)
    s.text(258, 217, 'First | late. Welfare adds values, not payments.', SEC, 10)
    return figure('PLATE 64 / THE PRICE COMB', s,
                  NOTE + 'The two rows are equally likely futures, not simultaneous sales. At a common price of 2.5, '
                  'the first buyer takes A in both. The offline allocation can leave A for the second buyer in R. '
                  'This compares one price vector on three goods, not a worst-case guarantee.',
                  'The first buyer prefers a single item. The posted allocations have mean welfare sixteen; the offline mean is nineteen and a half.')


def d_log_rank():
    s = Svg()
    k, size = 3, 8
    matrix = [[int(3 * (j - i) % size < k) for j in range(size)] for i in range(size)]
    rows = [0, 3, 6]
    cols = [j for j in range(size) if not any(matrix[i][j] for i in rows)]
    ox, oy, step = 50, 63, 19
    s.text(19, 46, 'M', INK, 12)
    for i in range(size):
        x, y = ox + step * i, oy + step * i
        s.text(x, 48, str(i), INK if i in cols else SEC, 10, 'middle')
        s.text(25, y + 3, str(i), INK if i in rows else SEC, 10, 'middle')
        s.line(ox - 9, y - 9, ox + 142, y - 9, GRID, .8)
        s.line(x - 9, oy - 9, x - 9, oy + 142, GRID, .8)
    s.rect(ox - 9, oy - 9, 152, 152, 'none', GUIDE, 1)
    for i in range(size):
        for j in range(size):
            x, y = ox + j * step, oy + i * step
            hit = i in rows and j in cols
            if hit:
                s.rect(x - 8, y - 8, 16, 16, GRID, INK, 1.1)
            s.text(x, y + 4, str(matrix[i][j]), INK if hit or matrix[i][j] else SEC, 11, 'middle')
    s.text(41, 224, '3(j-i) mod 8 < 3', SEC, 10)
    s.text(308, 49, 'A x B', INK, 11, 'middle')
    for a, i in enumerate(rows):
        y = 97 + a * 32
        s.path('M199 %d C223 %d 223 %d 245 %d' %
               (oy + step * i, oy + step * i, y, y), SEC, 1)
        s.text(253, y + 4, str(i), SEC, 10, 'middle')
        for b, j in enumerate(cols):
            x = 278 + b * 32
            if not a:
                s.text(x, 72, str(j), SEC, 10, 'middle')
            s.rect(x - 16, y - 16, 32, 32, 'none', INK, 1)
            s.text(x, y + 5, str(matrix[i][j]), INK, 14, 'middle')
    area = len(rows) * len(cols)
    s.text(310, 201, '%d/64 cells' % area, INK, 11, 'middle')
    s.line(384, 42, 384, 220, GRID)
    s.text(405, 49, 'Best area by row count', INK, 11)
    s.text(405, 72, 'rows', SEC, 10)
    s.text(510, 72, 'zeros', SEC, 10, 'end')
    s.text(609, 72, 'ones', SEC, 10, 'end')
    best = [[0, 0] for _ in range(size + 1)]
    for mask in range(1, 1 << size):
        chosen = [i for i in range(size) if mask & (1 << i)]
        count = len(chosen)
        for bit in (0, 1):
            width = sum(all(matrix[i][j] == bit for i in chosen) for j in range(size))
            best[count][bit] = max(best[count][bit], count * width)
    for count in range(1, size + 1):
        y = 76 + 15 * count
        s.text(416, y, str(count), SEC, 10)
        for bit, x in enumerate((510, 609)):
            m = best[count][bit]
            if m == area:
                s.rect(x - 16, y - 10, 23, 13, GRID, INK, 1)
            s.text(x, y, str(m), INK if m == area else SEC, 10, 'end')
    s.text(405, 220, '255 row sets    real rank = %d' % (9 - math.gcd(8, k)), INK, 10)
    return figure('PLATE 66 / THE SKY FOLD', s,
                  'Illustration for this browser study, not a source figure. At k = 3 the nine outlined '
                  'zeros form a maximum monochromatic rectangle. Rows and columns need not be consecutive. '
                  'A zero in the table means there is no nonempty rectangle of that color at that height.',
                  'Rows 0, 3 and 6 intersect columns 2, 5 and 7 in an all-zero three by three submatrix.')


def d_edge_deck():
    s = Svg()
    edges = ((0, 1), (0, 2), (0, 3), (1, 2), (1, 3), (2, 3))

    def die(x, y, mask, card=False):
        r = 18 if card else 23
        pts = [(x, y + .2 * r), (x, y - .74 * r),
               (x - .84 * r, y + .74 * r), (x + .84 * r, y + .74 * r)]
        if card:
            s.rect(x - 24, y - 26, 48, 52, BG, SEC, 1)
            s.line(x - 20, y - 21, x + 20, y - 21, GUIDE)
            s.line(x - 20, y + 21, x + 20, y + 21, GUIDE)
        for i, (a, b) in enumerate(edges):
            if mask & (1 << i):
                s.line(*pts[a], *pts[b], INK, 1.45)
        for pt in pts:
            s.dot(*pt, 2.65)

    s.line(292, 43, 292, 224, GRID)
    s.text(145, 48, '3 edges / two originals', SEC, 11, 'middle')
    s.text(463, 48, '4 edges / one original', SEC, 11, 'middle')
    die(87, 79, 7)
    die(203, 79, 11)
    s.text(145, 84, 'or', SEC, 11, 'middle')
    die(463, 79, 15)
    for x, cards in ((145, (3, 3, 3)), (463, (7, 11, 13, 13))):
        dx = 73 * (len(cards) - 1) / 2
        s.arrow(x, 102, x, 118, SEC, 1, 5)
        s.line(x - dx - 18, 120, x + dx + 18, 120, SEC)
        for j, mask in enumerate(cards):
            xc = x - dx + 73 * j
            s.line(xc, 120, xc, 136, SEC)
            die(xc, 162, mask, True)
    s.text(145, 213, '3 identical cards', INK, 11, 'middle')
    s.text(353.5, 213, 'claw', SEC, 10, 'middle')
    s.text(426.5, 213, 'K3 + K1', SEC, 10, 'middle')
    s.text(536, 213, 'two paths', SEC, 10, 'middle')
    s.line(487, 194, 585, 194, SEC)
    return figure('PLATE 67 / ONE EDGE SHORT', s,
                  'Illustration for this browser study, not a source figure. On the left a claw and a triangle with an isolated vertex give the same deck. On the right a triangle with a pendant edge gives a claw, a triangle with an isolate and two four-vertex paths. Both examples lie below the density in the paper.',
                  'Three equal cards below two possible originals, compared with four cards below a unique original. Every drawing retains four vertices.')


def d_fifth_regret():
    from fractions import Fraction as F
    s = Svg()
    R, C = ((5, 3), (0, 4)), ((4, 0), (0, 2))
    q, p, bound = F(1, 2), F(2, 5), F(1, 5)

    def regrets(x):
        a, b = [(q*l+(1-q)*r)/5 for l, r in R]
        c, d = [(x*t+(1-x)*u)/5 for t, u in zip(*C)]
        return max(a, b)-x*a-(1-x)*b, max(c, d)-q*c-(1-q)*d

    before = regrets(p)
    theta = 1-bound/before[0]
    new = p+(1-p)*theta
    after = regrets(new)
    s.text(22, 50, '(row, column) in fifths', SEC, 11)
    for j, name in enumerate(('Left', 'Right')):
        s.text(113+81*j, 71, name, SEC, 11, 'middle')
    for i, name in enumerate(('Top', 'Bottom')):
        s.text(62, 96+29*i, name, SEC, 11, 'end')
        for j in range(2):
            x, y = 73+81*j, 77+29*i
            s.rect(x, y, 81, 29, BG, GUIDE)
            s.text(x+40, y+19, '(%d, %d)' % (R[i][j], C[i][j]), INK, 12, 'middle')
    s.text(22, 157, 'Left stays at %s. Mix %s toward Top.' % (q, theta), SEC, 11)
    for i, (x, (a, b)) in enumerate(((p, before), (new, after))):
        s.text(22, 185+24*i, 'Top %s    regrets (%s, %s)' % (x, a, b), INK, 12)
    s.line(300, 42, 300, 223, GRID)
    ox, oy, unit = 375, 200, 592
    xy = lambda r, c: (ox+unit*float(r), oy-unit*float(c))
    s.text(315, 47, 'col', SEC, 10)
    s.text(551, 204, 'row', SEC, 10)
    s.poly([xy(0, 0), xy(.25, 0), xy(bound, bound), xy(0, .25)], SEC, 1.4, True)
    s.poly([xy(0, bound), xy(bound, bound), xy(bound, 0)], GUIDE, 1, False, 'none', '3 3')
    for v in (bound, F(1, 4)):
        x, y = xy(v, v)
        s.text(ox-9, y+4, str(v), SEC, 10, 'end')
        s.text(x, oy+16, str(v), SEC, 10, 'middle')
    s.text(414, 112, 'kite', SEC, 11)
    a, b = xy(*before)
    c, d = xy(*after)
    s.arrow(a, b, c, d, INK, 1.6)
    s.dot(a, b, 3.5)
    s.circle(c, d, 4.1, BG, INK, 1.6)
    s.text(a+12, b+4, 'before', INK, 11)
    s.text(c-12, d+4, 'after', INK, 11, 'end')
    return figure('PLATE 68 / THE FIFTH FOLD', s,
                  NOTE + 'The filled point lies on the kite edge 4r+c=1. Mixing toward Top moves it to the '
                  'dashed square at row regret 1/5. This example uses the conversion in Lemma 2.3(a), not the search algorithm.',
                  'Two by two game and a regret kite. The pair (6/25, 1/25) moves to (1/5, 1/10).')
