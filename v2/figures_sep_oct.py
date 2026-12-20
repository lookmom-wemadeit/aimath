#!/usr/bin/env python3
"""Browser-study illustrations for the sep_oct batch, 640x240 monochrome SVG figures.

Each d_<id>() returns one <figure class="paper-fig"> built with tools/paper_diagrams.py primitives. Numbers are
computed here from the stated finite objects. ASCII only; no raw TeX.
"""
import math
from paper_diagrams import Svg, figure, INK, SEC, GRID, GUIDE, BG, BORDER, n

NOTE = 'Illustration for this browser study, not a source figure. '


def ipow(b, e):
    r = 1
    for _ in range(e):
        r *= b
    return r


# ------------------------------------------------------------------ 31 Fermat in Lean
def d_flt_lean4():
    s = Svg()
    ox, oy, u = 46, 208, 34.0
    X = lambda v: ox + v * u
    Y = lambda v: oy - v * u
    s.axes(ox, oy, ox + 5.4 * u, oy - 5.4 * u)
    for k in range(1, 6):
        s.line(X(k), oy - 3, X(k), oy + 3, SEC)
        s.text(X(k), oy + 14, str(k), SEC, 9, 'middle')
        s.line(ox - 3, Y(k), ox + 3, Y(k), SEC)
        s.text(ox - 8, Y(k) + 3, str(k), SEC, 9, 'end')
    for nn, col, dash in ((2, INK, None), (3, SEC, '4 3')):
        e = 2.0 / nn
        pts = []
        for i in range(61):
            t = (math.pi / 2) * i / 60
            pts.append((X(5 * abs(math.cos(t)) ** e), Y(5 * abs(math.sin(t)) ** e)))
        s.poly(pts, col, 1.4, False, 'none', dash)
    for a in range(1, 5):
        for b in range(1, 5):
            hit = a * a + b * b == 25
            s.circle(X(a), Y(b), 2.2 if not hit else 3, INK if hit else 'none', INK if hit else GUIDE, 1)
            if hit:
                s.circle(X(a), Y(b), 7, 'none', INK, 1)
    s.text(X(2.2), Y(4.9), 'n = 2', INK, 10)
    s.text(X(4.3), Y(4.6), 'n = 3', SEC, 10)
    s.text(X(3) + 6, Y(4) - 9, '(3,4)', INK, 9)
    s.text(X(4) + 9, Y(3) + 4, '(4,3)', INK, 9)
    # right-hand arithmetic
    x0 = 300
    s.text(x0, 38, '6 to 3: (a,b,c) goes to (a^2,b^2,c^2)', INK, 10)
    s.text(x0, 55, '4^6 + 4^6 = 16^3 + 16^3 < 25^3', SEC, 10)
    s.text(x0, 80, '3^2 + 4^2 = %d = 5^2' % (9 + 16), INK, 11)
    s.text(x0, 100, '3^3 + 4^3 = %d  <  %d = 5^3' % (27 + 64, 125), INK, 11)
    s.text(x0, 120, '4^3 + 4^3 = %d  >  %d' % (128, 125), INK, 11)
    s.line(x0, 134, 612, 134, GRID, 1)
    s.text(x0, 152, 'n   hits  nearest pair   gap', SEC, 10)
    for q, nn in enumerate(range(2, 8)):
        full = ipow(5, nn)
        best = None
        hits = 0
        for a in range(1, 5):
            for b in range(1, 5):
                sm = ipow(a, nn) + ipow(b, nn)
                gap = abs(sm - full)
                hits += 1 if gap == 0 else 0
                if best is None or gap < best[0]:
                    best = (gap, a, b)
        s.text(x0, 168 + q * 12, '%d   %d     (%d,%d)%s%d' % (nn, hits, best[1], best[2], ' ' * (14 - len('(%d,%d)' % (best[1], best[2]))), best[0]),
               INK if hits else SEC, 10)
    return figure('PLATE 31 / FERMAT IN LEAN', s,
                  NOTE + 'The arcs x^n + y^n = 5^n for n = 2 and 3 overlap; of the sixteen lattice points 1..4 only (3,4) and (4,3) '
                  'land on the n = 2 arc. The table keeps c = 5. Reducing exponent 6 to 3 squares all three entries, so the reduced test has c = 25.',
                  'Quarter plane with the n = 2 circle and n = 3 curve through lattice points and a table of integer gaps')


# ------------------------------------------------------------------ 32 The non-nil sum
def d_kothe_disproof():
    s = Svg()

    def two_port(cx, label, up):
        # ports 1 (left) and 2 (right); elbow from the source port to the destination
        s.circle(cx - 36, 112, 5, 'none', INK)
        s.circle(cx + 36, 112, 5, 'none', INK)
        s.text(cx - 36, 133, '1', SEC, 10, 'middle')
        s.text(cx + 36, 133, '2', SEC, 10, 'middle')
        sgn = -1 if up else 1
        src, dst = (cx + 36, cx - 36) if up else (cx - 36, cx + 36)
        pts = [(src + (dst - src) * f / 20, 112 + sgn * 34 * math.sin(math.pi * f / 20)) for f in range(21)]
        s.poly(pts, INK, 1.3)
        s.arrow(pts[-2][0], pts[-2][1], pts[-1][0], pts[-1][1], INK, 1.3)
        s.text(cx, 60, label, INK, 11, 'middle')

    two_port(86, 'E12', True)
    s.text(86, 186, 'E12^2 = 0: arrives', SEC, 10, 'middle')
    s.text(86, 200, 'at port 1, no way on', SEC, 10, 'middle')
    s.cross(86 - 36, 112, 5, INK, 1.2)
    two_port(230, 'E21', False)
    s.text(230, 186, 'E21^2 = 0: arrives', SEC, 10, 'middle')
    s.text(230, 200, 'at port 2, no way on', SEC, 10, 'middle')
    s.cross(230 + 36, 112, 5, INK, 1.2)
    s.text(158, 112, '+', SEC, 16, 'middle')
    s.arrow(284, 112, 322, 112, SEC, 1.2)
    # S = E12 + E21 as a two-port switch
    s.text(386, 60, 'S = E12 + E21', INK, 11, 'middle')
    s.circle(354, 112, 5, 'none', INK)
    s.circle(418, 112, 5, 'none', INK)
    for sgn in (-1, 1):
        pts = [(354 + 64 * f / 20, 112 + sgn * 26 * math.sin(math.pi * f / 20)) for f in range(21)]
        s.poly(pts, INK, 1.1)
    s.arrow(417, 112 - 1, 418, 112, INK, 1.1)
    s.text(386, 160, '[ 0 1 ]', INK, 11, 'middle')
    s.text(386, 174, '[ 1 0 ]', INK, 11, 'middle')
    # S*S = I
    s.text(536, 60, 'S * S = I', INK, 11, 'middle')
    s.text(536, 100, '[0 1][0 1]   [1 0]', INK, 11, 'middle')
    s.text(536, 114, '[1 0][1 0] = [0 1]', INK, 11, 'middle')
    s.text(536, 150, 'S^k e1 = e1 if k even', SEC, 10, 'middle')
    s.text(536, 164, 'S^k e1 = e2 if k odd', SEC, 10, 'middle')
    s.text(456, 190, 'H = [[0,E12],[E21,0]]', INK, 10, 'middle')
    s.text(456, 205, 'H(e1,e2) = (e1,e2)', INK, 10, 'middle')
    s.text(456, 220, 'E12 E21 = E11: no common nil ideal', SEC, 10, 'middle')
    return figure('PLATE 32 / THE NON-NIL SUM', s,
                  NOTE + 'Each matrix unit E12, E21 squares to zero, but their sum swaps the two basis vectors and squares to the identity. '
                  'The block matrix fixes a nonzero vector but its entries generate a nonzero idempotent. This is not a Koethe counterexample.',
                  'Two square-zero elbows joined into a swap; the block action fixes the sum of the two port states')


# ------------------------------------------------------------------ 33 Dependent steps
def _chain_law(p, N=16):
    fp = [0.0] * (N + 1)
    fm = [0.0] * (N + 1)
    fp[1] = 0.5
    fm[0] = 0.5
    for _ in range(2, N + 1):
        gp = [0.0] * (N + 1)
        gm = [0.0] * (N + 1)
        for m in range(N + 1):
            gp[m] = (fp[m - 1] * p + fm[m - 1] * (1 - p)) if m else 0.0
            gm[m] = fm[m] * p + fp[m] * (1 - p)
        fp, fm = gp, gm
    return [fp[m] + fm[m] for m in range(N + 1)]


def d_phi_mixing_clt():
    s = Svg()
    p = 0.8
    h = _chain_law(p)
    bn = [math.comb(16, m) / 65536 for m in range(17)]
    assert abs(sum(h) - 1) < 1e-12 and abs(h[16] - 0.5 * p ** 15) < 1e-12
    x0, x1, yb, ys = 36, 396, 206, 300.0
    bw = (x1 - x0) / 17
    s.line(x0, yb, x1, yb, SEC)
    for m in range(17):
        xa = x0 + m * bw
        top = yb - ys * h[m]
        s.rect(xa + 2, top, bw - 4, yb - top, 'none', INK, 1)
    pts = [(x0 + (m + 0.5) * bw, yb - ys * bn[m]) for m in range(17)]
    s.poly(pts, SEC, 1.2, False, 'none', '4 3')
    for m in (0, 4, 8, 12, 16):
        s.text(x0 + (m + 0.5) * bw, yb + 14, str(2 * m - 16), SEC, 9, 'middle')
    s.text(x0, 48, 'law of the sum of 16 signs, p = 0.8', INK, 10)
    s.text(x0, 62, 'dashed: independent, p = 0.5', SEC, 10)
    q = 1 - p
    Q = 1 / math.sqrt(2 * q)
    s.text(x0, 84, 'Separate spike law: q = %.1f, Q = %.3f' % (q, Q), INK, 10)
    s.text(x0, 99, 'P(0) = %.1f, P(+Q) = P(-Q) = %.1f' % (p, q / 2), SEC, 10)
    s.text(x0, 114, 'q Q^2 = %.1f; normalized tips at +/-%.3f' % (q * Q * Q, 1 / math.sqrt(q)), SEC, 10)
    s.text(x1 - 6, yb - ys * h[16] - 6, '%.4f' % h[16], INK, 9, 'end')
    # two-state chain
    cx1, cx2, cy = 470, 570, 110
    s.circle(cx1, cy, 18, 'none', INK)
    s.circle(cx2, cy, 18, 'none', INK)
    s.text(cx1, cy + 4, '+1', INK, 11, 'middle')
    s.text(cx2, cy + 4, '-1', INK, 11, 'middle')
    s.path('M%s %s C%s %s %s %s %s %s' % (n(cx1 - 8), n(cy - 16), n(cx1 - 26), n(cy - 50), n(cx1 + 26), n(cy - 50), n(cx1 + 8), n(cy - 16)), INK, 1.1)
    s.path('M%s %s C%s %s %s %s %s %s' % (n(cx2 - 8), n(cy - 16), n(cx2 - 26), n(cy - 50), n(cx2 + 26), n(cy - 50), n(cx2 + 8), n(cy - 16)), INK, 1.1)
    s.text(cx1, cy - 56, 'p', INK, 10, 'middle')
    s.text(cx2, cy - 56, 'p', INK, 10, 'middle')
    s.arrow(cx1 + 18, cy - 5, cx2 - 18, cy - 5, SEC, 1.1)
    s.arrow(cx2 - 18, cy + 5, cx1 + 18, cy + 5, SEC, 1.1)
    s.text((cx1 + cx2) / 2, cy - 10, '1-p', SEC, 10, 'middle')
    s.text((cx1 + cx2) / 2, cy + 20, '1-p', SEC, 10, 'middle')
    s.text(520, 168, 'P(sum = 16) = p^15 / 2', INK, 11, 'middle')
    s.text(520, 184, '= %.4f at p = 0.8' % (0.5 * p ** 15), SEC, 10, 'middle')
    s.text(520, 204, 'finite 16-step law only', SEC, 10, 'middle')
    return figure('PLATE 33 / DEPENDENT STEPS', s,
                  NOTE + 'Exact law of the sum of sixteen signs from a symmetric two-state chain with persistence p = 0.8, over the binomial '
                  'outline for p = 0.5. A separate three-atom law keeps variance 1/2 in its tails. Neither is a central limit counterexample.',
                  'Bar chart of the sum of sixteen dependent signs with a dashed independent outline and a two-state transition diagram')


# ------------------------------------------------------------------ 34 Four terms to zero
def d_n_conjecture4():
    s = Svg()
    k = 9
    L = k + 3
    prod = 2 * k * L
    assert prod == 216 and 1 + 2 + k - L == 0
    sc = 12.0
    x0, yt = 70, 54
    # three short bars stacked head to tail against one long bar
    s.text(x0, yt - 10, '1 + 2 + %d = %d' % (k, L), INK, 11)
    xs = x0
    for i, v in enumerate((1, 2, k)):
        s.rect(xs, yt, v * sc, 22, 'none', INK, 1.2)
        s.text(xs + v * sc / 2, yt + 15, str(v), INK, 10, 'middle')
        xs += v * sc
    s.rect(x0, yt + 36, L * sc, 22, 'none', SEC, 1.2)
    s.text(x0 + L * sc / 2, yt + 51, str(L), SEC, 10, 'middle')
    s.line(x0 + sc, yt - 2, x0 + sc, yt + 58, GUIDE, 1, '3 3')
    s.line(x0 + 3 * sc, yt - 2, x0 + 3 * sc, yt + 58, GUIDE, 1, '3 3')
    s.text(x0 + L * sc + 14, yt + 15, '+', SEC, 11)
    s.text(x0 + L * sc + 14, yt + 51, '-', SEC, 11)
    s.text(x0, 152, '1 + 2 + 9 - 12 = 0', INK, 12)
    s.text(x0, 170, 'product 2*9*12 = 216', SEC, 10)
    # prime rail
    rx = 380
    s.text(rx, 54, '216 = 2^3 * 3^3', INK, 12)
    for i, (pm, e) in enumerate(((2, 3), (3, 3))):
        cx = rx + 40 + i * 80
        for r in range(e):
            s.rect(cx - 14, 128 - 14 * (r + 1), 28, 11, 'none', SEC, 1)
        s.text(cx, 146, str(pm), INK, 11, 'middle')
    s.line(rx + 4, 130, rx + 170, 130, SEC)
    s.arrow(rx + 100, 156, rx + 100, 180, INK, 1.2)
    s.text(rx + 100, 200, 'rad(216) = 2 * 3 = 6', INK, 12, 'middle')
    s.rect(rx + 26, 206, 28, 11, INK, INK, 1)
    s.rect(rx + 106, 206, 28, 11, INK, INK, 1)
    s.text(x0, 187, '2 divides both 2 and 12', SEC, 10)
    s.text(x0, 205, 'Separate coprime seed, u = 19:', INK, 10)
    seed = 11**5 * 1021**2 + 105 * 35**6 - 19**9
    s.text(x0, 221, '19^9 + %d = 11^5*1021^2 + 105*35^6' % seed, INK, 10)
    return figure('PLATE 34 / FOUR TERMS TO ZERO', s,
                  NOTE + 'At k = 9 the terms 1, 2, 9 and 12 balance. The product 216 factors as 2^3 * 3^3 and its radical collapses '
                  'repeated primes to 6. The common factor 2 disqualifies this tuple. The separate seed is one instance of the degree-nine identity, not a limit argument.',
                  'Three short bars equal to one long bar of length 12 and a prime rail where repeated factors of 216 merge to radical 6')


# ------------------------------------------------------------------ 35 Mobile guards
def d_eternal_domination():
    s = Svg()
    R = 56.0

    def hexagon(cx, cy, guards, title, req):
        pos = [(cx + R * math.cos(v * math.pi / 3), cy + R * math.sin(v * math.pi / 3)) for v in range(6)]
        cov = set()
        for v in guards:
            cov.update({v, (v + 1) % 6, (v + 5) % 6})
        assert len(cov) == 6
        for v in range(6):
            w = (v + 1) % 6
            s.line(pos[v][0], pos[v][1], pos[w][0], pos[w][1], INK if v % 2 == 0 else SEC, 1.6 if v % 2 == 0 else 1)
        for v in range(6):
            x, y = pos[v]
            s.circle(x, y, 11, 'none', GUIDE, 1)
            if v in guards:
                s.dot(x, y, 6)
            s.text(x + (x - cx) * 0.38, y + (y - cy) * 0.38 + 3, str(v), SEC, 9, 'middle')
        s.text(cx, 38, title, INK, 10, 'middle')
        return pos

    p1 = hexagon(130, 128, {0, 2, 4}, 'guards 0,2,4', None)
    p2 = hexagon(360, 128, {1, 2, 4}, 'after request 1: 0 -> 1', None)
    s.arrow(p1[0][0] + 0.3 * (p1[1][0] - p1[0][0]), p1[0][1] + 0.3 * (p1[1][1] - p1[0][1]),
            p1[0][0] + 0.7 * (p1[1][0] - p1[0][0]), p1[0][1] + 0.7 * (p1[1][1] - p1[0][1]), INK, 1.4)
    s.arrow(210, 128, 282, 128, SEC, 1.2)
    s.text(246, 120, 'request 1', SEC, 9, 'middle')
    s.text(480, 62, 'permanent pairs', INK, 10)
    s.text(480, 78, '(0,1) (2,3) (4,5)', SEC, 10)
    s.text(480, 106, 'one guard in each pair,', SEC, 10)
    s.text(480, 120, 'so every site is a guard', SEC, 10)
    s.text(480, 134, 'or next to one:', SEC, 10)
    s.text(480, 156, 'covered 6 / 6 before', INK, 10)
    s.text(480, 170, 'covered 6 / 6 after', INK, 10)
    s.text(480, 196, 'replay of 6 requests:', SEC, 10)
    s.text(480, 210, 'back to 0, 2, 4', SEC, 10)
    return figure('PLATE 35 / MOBILE GUARDS', s,
                  NOTE + 'Six-cycle with one guard in each pair (0,1), (2,3), (4,5). The request at vertex 1 moves the guard from 0 along '
                  'one edge, and closed neighbourhoods still cover all six vertices. Finite example, not the counterexample from the source.',
                  'Two hexagons before and after one guard moves from vertex 0 to vertex 1 with pairs bracketed and all six vertices covered')


# ------------------------------------------------------------------ 36 The Dittert peak
def d_dittert():
    s = Svg()
    t = 0.2
    F = lambda b: 1.5 - t * t - b * b
    s.text(30, 50, 'rows (1/2+x, 1/2-x), (1/2+y, 1/2-y)', INK, 10)
    s.text(30, 72, 'row sums           1, 1  ->  product 1', SEC, 10)
    s.text(30, 88, 'column sums   1+(x+y), 1-(x+y)', SEC, 10)
    s.text(30, 104, '  product           1 - (x+y)^2', SEC, 10)
    s.text(30, 120, 'permanent       1/2 - 2xy', SEC, 10)
    s.line(30, 130, 270, 130, GRID, 1)
    s.text(30, 148, '1 + 1 - (x+y)^2 - 1/2 + 2xy', INK, 10)
    s.text(30, 166, '    = 3/2 - x^2 - y^2', INK, 12)
    s.text(30, 192, 'x = y = 0: 3/2', SEC, 10)
    s.text(30, 206, 'x = %.1f, y = 0: %.2f' % (t, F(0)), SEC, 10)
    # parabolic section
    x0, x1, yb, yt = 330, 610, 196, 60
    s.line(x0, yb, x1, yb, SEC)
    s.text(x0, 48, 'section x = %.1f over y in [-1/2, 1/2]' % t, INK, 10)
    lo, hi = 1.0, 1.5
    X = lambda b: x0 + (b + 0.5) / 1.0 * (x1 - x0)
    Y = lambda v: yb - (v - 0.95) / (1.55 - 0.95) * (yb - yt)
    pts = [(X(-0.5 + i / 40), Y(F(-0.5 + i / 40))) for i in range(41)]
    s.poly(pts, INK, 1.5)
    for b in (-0.5, 0, 0.5):
        s.line(X(b), yb - 3, X(b), yb + 3, SEC)
        s.text(X(b), yb + 14, '%g' % b, SEC, 9, 'middle')
    s.line(X(0), Y(F(0)), X(0), yb, GUIDE, 1, '3 3')
    s.dot(X(0), Y(F(0)), 3.4)
    s.text(X(0) + 8, Y(F(0)) - 6, '%.2f at y = 0' % F(0), INK, 10)
    s.line(x0, Y(1.5), X(0), Y(1.5), GUIDE, 1, '3 3')
    s.text(x0 - 4, Y(1.5) + 3, '1.5', SEC, 9, 'end')
    return figure('PLATE 36 / THE DITTERT PEAK', s,
                  NOTE + 'One explicit 2 by 2 slice: row product plus column product minus permanent equals 3/2 - x^2 - y^2. '
                  'The section at x = 0.2 peaks at y = 0. A finite slice by arithmetic, not the general theorem.',
                  'Matrix rows with column sums and permanent beside a downward parabola whose summit sits at y equals zero')


# ------------------------------------------------------------------ 37 Thin products
def d_subquad_3sum_apsp():
    s = Svg()
    NI, NK = 8, 3
    A = [[1 if (i + k) % 3 != 0 else 0 for k in range(NK)] for i in range(NI)]
    B = [[1 if (2 * j + k) % 4 < 2 else 0 for j in range(NI)] for k in range(NK)]
    C = [[sum(A[i][k] * B[k][j] for k in range(NK)) for j in range(NI)] for i in range(NI)]
    diag = [C[i][i] for i in range(NI)]
    assert sum(diag) == 7 and A[0][1] * B[1][0] == 1 and A[0][0] * B[0][0] == 0 and A[0][2] * B[2][0] == 0
    cs = 12
    ax, ay, bx, by = 30, 112, 80, 66
    cx, cy = bx, ay

    def grid(x, y, rows, cols, fn, outline_hi=None):
        for r in range(rows):
            for c in range(cols):
                v = fn(r, c)
                s.rect(x + c * cs, y + r * cs, cs, cs, INK if v == 1 else ('none'), GRID, 1)
        s.rect(x, y, cols * cs, rows * cs, 'none', SEC, 1)

    grid(ax, ay, NI, NK, lambda r, c: A[r][c])
    grid(bx, by, NK, NI, lambda r, c: B[r][c])
    for i in range(NI):
        for j in range(NI):
            if i == j:
                s.rect(cx + j * cs, cy + i * cs, cs, cs, GUIDE if C[i][j] else 'none', GRID, 1)
                s.text(cx + j * cs + cs / 2, cy + i * cs + 9, str(C[i][j]), INK, 9, 'middle')
            else:
                s.rect(cx + j * cs, cy + i * cs, cs, cs, 'none', GRID, 1)
    s.rect(cx, cy, NI * cs, NI * cs, 'none', SEC, 1)
    s.text(ax + 18, ay - 6, 'A 8x3', SEC, 9, 'middle')
    s.text(bx + 48, by - 6, 'B 3x8', SEC, 9, 'middle')
    s.text(cx + 48, cy + NI * cs + 14, 'diagonal of C', SEC, 9, 'middle')
    s.rect(ax, ay, NK * cs, cs, 'none', INK, 2)
    s.rect(bx, by, cs, NK * cs, 'none', INK, 2)
    # expansion of entry (0,0)
    x0 = 250
    s.text(x0, 56, 'entry (0,0) = A[0][k] * B[k][0], k = 0, 1, 2', INK, 10)
    for k in range(NK):
        y = 82 + k * 26
        t = A[0][k] * B[k][0]
        s.text(x0, y, 'k=%d   %d * %d = %d' % (k, A[0][k], B[k][0], t), INK if t else SEC, 11)
        if t:
            s.rect(x0 - 8, y - 14, 150, 20, 'none', INK, 1.2)
            s.text(x0 + 160, y, 'closed triangle', INK, 10)
    s.line(x0, 150, 612, 150, GRID, 1)
    s.text(x0, 168, 'C[0][0] = 1', INK, 11)
    s.text(x0, 188, 'diagonal entries: ' + ' '.join(str(v) for v in diag), SEC, 10)
    s.text(x0, 204, 'total closed triangles = %d' % sum(diag), SEC, 10)
    s.text(x0, 220, 'toy count, not the source algorithms', SEC, 9)
    return figure('PLATE 37 / THIN PRODUCTS', s,
                  NOTE + 'Binary 8 by 3 and 3 by 8 matrices; the entry (0,0) of their product expands into three terms of which one equals 1, '
                  'one closed triangle through the middle index. A toy count, not the 3SUM or shortest-path algorithms.',
                  'Two thin binary matrices and the diagonal of their product beside the expansion of one entry into three terms')


# ------------------------------------------------------------------ 38 October upper bound
def d_openai_matmul_oct():
    s = Svg()
    ox, oy, w, h = 46, 204, 300.0, 150.0
    X = lambda x: ox + x / 12 * w
    Y = lambda y: oy - y / 36 * h
    s.axes(ox, oy, ox + w + 14, oy - h - 14)
    s.text(ox + w + 10, oy + 14, 'log2 n', SEC, 9, 'end')
    s.text(ox - 6, oy - h - 18, 'log2 cost', SEC, 9)
    s.line(X(0), Y(0), X(12), Y(36), INK, 1.5)
    s.line(X(0), Y(0), X(12), Y(24), SEC, 1.2)
    al = 2.8
    s.line(X(0), Y(0), X(12), Y(al * 12), INK, 1.3, '5 3')
    s.text(X(12) + 4, Y(36) + 3, 'n^3', INK, 10)
    s.text(X(12) + 4, Y(al * 12) + 3, 'n^alpha', INK, 10)
    s.text(X(12) + 4, Y(24) + 3, 'n^2', SEC, 10)
    s.line(X(10), Y(20), X(10), Y(30), INK, 1)
    for yv, lab in ((20, '20'), (28, '28.0'), (30, '30')):
        s.dot(X(10), Y(yv), 2.6)
        s.text(X(10) - 6, Y(yv) + 3, lab, SEC, 9, 'end')
    s.text(X(10), oy + 14, '10', SEC, 9, 'middle')
    s.text(X(10) - 8, Y(38), 'n = 1024', SEC, 9, 'end')
    x0 = 430
    s.text(x0, 62, 'illustrative upper ray', INK, 10)
    s.text(x0, 82, 'omega <= alpha = 2.8', INK, 12)
    s.text(x0, 106, 'n = 1024:', SEC, 10)
    s.text(x0, 122, 'output  2^20', SEC, 10)
    s.text(x0, 138, 'roof    2^%.1f' % (10 * al), INK, 10)
    s.text(x0, 154, 'cubic   2^30', SEC, 10)
    s.text(x0, 180, 'a ceiling leaves the', SEC, 10)
    s.text(x0, 194, 'interval below open', SEC, 10)
    s.text(x0, 214, 'no value is claimed for omega', SEC, 9)
    return figure('PLATE 38 / OCTOBER UPPER BOUND', s,
                  NOTE + 'Log-log wedge with the cubic ray, the output-size ray and a dashed illustrative upper ray at alpha = 2.8. '
                  'The model exponent is only an upper bound, written with an inequality; no equality for omega is shown.',
                  'Log log wedge with a solid cubic ray, an output size ray and a dashed upper ray labelled with an inequality')


# ------------------------------------------------------------------ 40 Local smoothing
def d_local_smoothing():
    s = Svg()
    u = lambda x, t: math.exp(-(x - t) ** 2) * math.cos(6 * (x - t))
    # space-time panel
    ox, oy, w, h = 48, 204, 210.0, 150.0
    X = lambda x: ox + (x + 3) / 6 * w
    T = lambda t: oy - (t + 3) / 6 * h
    s.rect(X(-1), T(3), X(1) - X(-1), T(-3) - T(3), GUIDE, GRID, 1)
    s.axes(ox, oy, ox + w + 8, oy - h - 8)
    s.line(X(-3), T(-3), X(3), T(3), INK, 1.4)
    s.text(X(1.3), T(2.2), 'x = t', INK, 10)
    s.text(X(0), T(3) - 6, 'window |x| <= 1', SEC, 9, 'middle')
    s.text(ox + w + 8, oy + 14, 'x', SEC, 9, 'end')
    s.text(ox - 6, oy - h - 12, 't', SEC, 9)
    s.text(ox, 231, "E'(t) = u(-1,t)^2 - u(1,t)^2", INK, 10)
    for tv in (-2, 0, 2):
        s.line(X(-3), T(tv), X(3), T(tv), GUIDE, 1, '2 3')
        s.text(X(-3) - 6, T(tv) + 3, '%d' % tv, SEC, 9, 'end')
    # three profile snapshots
    px0, px1 = 330, 612
    PX = lambda x: px0 + (x + 3) / 6 * (px1 - px0)
    for q, tv in enumerate((-2, 0, 2)):
        yc = 78 + q * 62
        s.rect(PX(-1), yc - 24, PX(1) - PX(-1), 48, GUIDE, GRID, 1)
        s.line(px0, yc, px1, yc, GUIDE, 1)
        pts = [(PX(-3 + 6 * i / 180), yc - 22 * u(-3 + 6 * i / 180, tv)) for i in range(181)]
        s.poly(pts, INK, 1.2)
        # window energy by Simpson
        N = 200
        E = 0.0
        for i in range(N + 1):
            xx = -1 + 2 * i / N
            wgt = 1 if i in (0, N) else (4 if i % 2 else 2)
            E += wgt * u(xx, tv) ** 2
        E *= (2 / N) / 3
        s.text(px0 - 4, yc - 12, 't=%d' % tv, SEC, 9, 'end')
        s.text(px1 + 0, yc + 34, 'E = %.3f' % E, SEC, 9, 'end')
    return figure('PLATE 40 / LOCAL SMOOTHING', s,
                  NOTE + 'One-dimensional transport sketch: the packet exp(-(x-t)^2) cos(6(x-t)) moves along x = t through the fixed window '
                  '|x| <= 1, shown at t = -2, 0, 2 with the squared integral over the window. Not a smoothing estimate.',
                  'Space time diagonal through a shaded vertical window and three aligned wave packet snapshots with window energy')


# ------------------------------------------------------------------ 41 The exponential question
def d_eth_disproof():
    s = Svg()
    # tree excerpt: three tiers of the eight
    cx, y0, dy = 100, 60, 42
    for l in range(4):
        for i in range(1 << l):
            x = cx + ((i + 0.5) / (1 << l) - 0.5) * 140
            y = y0 + l * dy
            if l < 3:
                for c in (0, 1):
                    x2 = cx + ((2 * i + c + 0.5) / (1 << (l + 1)) - 0.5) * 140
                    s.line(x, y, x2, y + dy, SEC, 1)
            s.dot(x, y, 2.5 if l < 3 else 2)
    s.text(cx, 44, 'complete binary tree', INK, 10, 'middle')
    s.text(cx, 214, 'excerpt: 3 of 7 splits', SEC, 9, 'middle')
    # growth panel
    ox, oy, w, h = 270, 204, 320.0, 140.0
    X = lambda v: ox + v / 100 * w
    Y = lambda v: oy - v / 100 * h
    s.axes(ox, oy, ox + w + 8, oy - h - 6)
    s.text(ox + w + 6, oy + 14, 'n', SEC, 9, 'end')
    s.text(ox - 4, oy - h - 10, 'log2 work', SEC, 9)
    s.line(X(0), Y(0), X(100), Y(100), INK, 1.4)
    s.poly([(X(v), Y(math.sqrt(v))) for v in [100 * i / 50 for i in range(51)]], SEC, 1.4)
    s.text(X(70), Y(70) - 8, 'n  (work 2^n)', INK, 10)
    for den in (4, 8):
        s.line(X(0), Y(0), X(100), Y(100 / den), SEC, 1, '3 3')
        s.dot(X(den * den), Y(den), 2.3)
    s.text(X(8), Y(82), 'sqrt(n) meets n/4 at 16', SEC, 10)
    s.text(X(8), Y(71), 'and n/8 at 64', SEC, 10)
    nn = 36
    sq = math.sqrt(nn)
    s.line(X(nn), Y(sq), X(nn), Y(nn), INK, 1.2)
    s.line(X(nn) - 4, Y(nn), X(nn) + 4, Y(nn), INK, 1.2)
    s.line(X(nn) - 4, Y(sq), X(nn) + 4, Y(sq), INK, 1.2)
    s.dot(X(nn), Y(nn), 2.8)
    s.dot(X(nn), Y(sq), 2.8)
    s.text(X(nn) + 8, Y(nn) + 3, '36', INK, 10)
    s.text(X(nn) + 8, Y(sq) + 12, '6', INK, 10)
    s.text(X(nn) - 8, oy + 14, '36', SEC, 9, 'middle')
    s.text(X(55), Y(36), 'sqrt(n)  (work 2^sqrt(n))', SEC, 10)
    return figure('PLATE 41 / THE EXPONENTIAL QUESTION', s,
                  NOTE + 'Two growth rates compared as bits of work: n and sqrt(n); at n = 36 they are 36 and 6. A binary tree excerpt '
                  'stands beside them. The dashed lines mark two fixed slopes that eventually exceed the square root. No algorithm is drawn.',
                  'A small binary tree beside two growth curves n and square root of n with a bracket at n equals 36')


# ------------------------------------------------------------------ 42 Around a plaquette
def d_yang_mills():
    s = Svg()
    c = [(70, 190), (190, 190), (190, 70), (70, 70)]
    for j in range(4):
        x1, y1 = c[j]
        x2, y2 = c[(j + 1) % 4]
        s.arrow(x1 + (x2 - x1) * 0.08, y1 + (y2 - y1) * 0.08, x1 + (x2 - x1) * 0.92, y1 + (y2 - y1) * 0.92, INK if j == 0 else SEC, 1.6 if j == 0 else 1.1, 7)
        s.dot(x1, y1, 2.5)
    s.text(130, 207, 'U1', INK, 11, 'middle')
    s.text(205, 134, 'U2', SEC, 11)
    s.text(130, 62, 'U3', SEC, 11, 'middle')
    s.text(48, 134, 'U4', SEC, 11, 'end')
    t = 60
    ct = math.cos(math.radians(t))
    dx, dy = 38 * ct, 38 * math.sin(math.radians(t))
    s.circle(130, 130, 38, 'none', SEC)
    s.line(130 + dx, 130 - dy, 130 + dx, 130 + dy, SEC, 1)
    for sign in (-1, 1):
        s.line(130, 130, 130 + dx, 130 + sign * dy, INK, 1.2)
    s.line(130 + dx, 130, 168, 130, INK, 1.5)
    s.dot(130 + dx, 130, 2.4)
    s.text(60, 209, 'start', SEC, 9, 'end')
    x0 = 270
    s.text(x0, 96, 'g = 1: relative weight exp(-2(1-cos t)) = %.3f at 60' % math.exp(2 * (ct - 1)), SEC, 10)
    s.text(x0, 54, 'U1 = diag(e^(it), e^(-it)),  U2 = U3 = U4 = I', INK, 10)
    s.text(x0, 80, '1/2 tr(U1 U2 U3 U4) = cos t', INK, 13)
    # cos t over [0,180]
    px0, px1, yb, ytop = 290, 600, 196, 108
    PX = lambda d: px0 + d / 180 * (px1 - px0)
    PY = lambda v: (yb + ytop) / 2 - v * (yb - ytop) / 2
    s.line(px0, PY(0), px1, PY(0), SEC, 1)
    s.line(px0, ytop - 6, px0, yb + 6, SEC, 1)
    s.poly([(PX(d), PY(math.cos(math.radians(d)))) for d in range(0, 181, 3)], INK, 1.4)
    s.line(PX(t), PY(ct), PX(t), PY(0), GUIDE, 1, '3 3')
    s.dot(PX(t), PY(ct), 3)
    s.text(PX(t) + 8, PY(ct) - 6, 't = 60: cos t = %.1f' % ct, INK, 10)
    for d in (0, 90, 180):
        s.text(PX(d), yb + 20, str(d), SEC, 9, 'middle')
    s.text(px0 - 6, PY(1) + 3, '1', SEC, 9, 'end')
    s.text(px0 - 6, PY(-1) + 3, '-1', SEC, 9, 'end')
    s.text(x0, 226, 'lattice illustration only; no mass gap claim', SEC, 9)
    return figure('PLATE 42 / AROUND A PLAQUETTE', s,
                  NOTE + 'Four oriented links U1 to U4 around a square, one carrying a phase and three the identity, so half the trace of the product '
                  'is cos t; at 60 degrees it equals 0.5 and the relative weight at unit coupling is exp(-1). No mass gap is claimed.',
                  'Square loop with four numbered oriented links and a cosine curve of the half trace of their product')


def d_noisy_bit():
    s = Svg()
    p = .25
    q = 1 - p
    same, split = p * p * (3 - 2 * p), p * p + 2 * p * q * q
    def bits(t):
        return 1 + t * math.log2(t) + (1 - t) * math.log2(1 - t)
    one, a, b = bits(p), bits(same), bits(split)
    s.text(19, 51, 'p = 1/4', INK, 11)
    s.text(101, 51, 'Y', SEC, 10, 'middle')
    s.text(176, 51, 'error', SEC, 10, 'middle')
    s.text(251, 51, '0', SEC, 10, 'middle')
    s.text(396, 51, '0.4 bit', SEC, 10, 'end')
    s.line(422, 42, 422, 224, BORDER)
    scale = 360
    ref = 251 + scale * one
    s.line(ref, 62, ref, 212, INK, 1.1, '3 3')
    for j, word in enumerate(('000', '001', '010', '011', '100', '101', '110', '111')):
        y = 74 + 19 * j
        same_sign = j in (0, 7)
        error, value = (same, a) if same_sign else (split, b)
        for k, digit in enumerate(word):
            s.circle(29 + 14 * k, y, 3.4, INK if digit == '1' else BG, INK, 1)
        s.text(101, y + 4, word, INK, 11, 'middle')
        s.text(176, y + 4, '%d/32' % round(32 * error), INK, 11, 'middle')
        s.line(251, y, 395, y, GRID)
        s.line(251, y, 251 + scale * value, y, INK, 1.6)
        s.dot(251 + scale * value, y, 2.4)
    s.text(439, 53, 'ONE COORDINATE', INK, 11)
    s.text(439, 76, 'dashes: %.4f bit' % one, SEC, 11)
    s.text(439, 109, 'MAJORITY', INK, 11)
    s.text(439, 131, '2 rows at %.4f' % a, SEC, 11)
    s.text(439, 150, '6 rows at %.4f' % b, SEC, 11)
    s.line(439, 165, 614, 165, GRID)
    s.text(439, 187, 'mean: %.4f bit' % ((a + 3 * b) / 4), INK, 11)
    s.text(439, 210, 'each row weighs 1/8', SEC, 10)
    return figure('PLATE 41 / EIGHT EYELETS', s,
                  'Illustration for this browser study, not a source figure. Each row fixes the received triple. '
                  'Error is the conditional chance that the original and received majorities disagree. '
                  'The bars give one minus binary entropy of that error; the theorem compares averages.',
                  'At one quarter noise, two unanimous rows extend beyond the single-coordinate reference. '
                  'Six short rows bring the majority average below the reference.')


def d_forbidden_paths():
    s = Svg()

    def wing(x, k):
        top, foot = 85, 168
        s.line(x - 22, foot, x + 22, foot, INK, 2.1)
        for side in (-1, 1):
            root = x + 22 * side
            s.line(root, top, root, foot, INK, 2.1)
            for j in range(4):
                tip = root + side * (31 + j * 24)
                s.path('M%d %d Q%d %d %d 126' % (root, top, tip, 46 - 6 * j, tip),
                       INK if j == 3 else SEC, 2.1 if j == 3 else 1)
                if 2 * j + (side == 1) < k:
                    s.path('M%d 126 Q%d %d %d %d' % (tip, tip, 194 + 5 * j, root, foot),
                           INK if j == 3 else SEC, 1.6 if j == 3 else 1, dash='4 3')
                s.circle(tip, 126, 6.4, BG, SEC, 1)
                if j == 3:
                    s.dot(tip, 126, 3.3)
                else:
                    s.circle(tip, 126, 2, BG, SEC)
            s.dot(root, top, 3.6)
            s.dot(root, foot, 3.6)

    s.line(320, 42, 320, 224, GRID)
    for x, k, label in ((161, 6, '5 edges / induced'), (479, 7, '6 edges / one chord')):
        s.text(x, 49, '%d braces' % k, SEC, 11, 'middle')
        wing(x, k)
        s.text(x, 217, label, INK, 12, 'middle')
    return figure('PLATE 44 / THE LAST WISHBONE', s,
                  'Illustration for this browser study, not a source figure. The six solid beads trace the same five edges in both views. Dashed braces are actual edges. The seventh joins two nonconsecutive beads and spoils the last induced six-vertex path. The eight ringed tips remain independent. This example does not establish a polynomial bound.',
                  'Two copies of a twelve-vertex tree with added braces. The last induced path on six vertices is lost when a chord reaches the outer left tip.')


def d_convex_games():
    s = Svg()
    den, disagree = 8, 2
    same, other = (den - disagree) // 2, disagree // 2
    s.text(22, 52, 'Joint law / 8', INK, 11)
    s.text(98, 74, 'other sign', SEC, 10, 'middle')
    for j, label in enumerate(('-1', '+1')):
        s.text(75 + j * 47, 92, label, SEC, 10, 'middle')
        s.text(33, 122 + j * 43, label, SEC, 10, 'middle')
        for k in range(2):
            cell = same if k == j else other
            s.rect(52 + k * 47, 97 + j * 43, 47, 43, GRID if j == k else BG, GUIDE)
            s.text(75 + k * 47, 123 + j * 43, str(cell), INK, 13, 'middle')
    s.text(22, 204, 'Rows: own sign', SEC, 10)
    s.text(22, 220, 'Mismatch = 2/8', SEC, 10)
    s.line(171, 42, 171, 222, GRID)
    s.text(188, 52, 'Given a +1 signal', INK, 11)
    root = (266, 199)
    mean = (same - other) / (same + other)
    def at(v):
        return 294 + 89 * v
    meet = at(mean)
    s.line(at(-1), 106, at(1), 106, SEC)
    for val in (-1, 0, 1):
        x = at(val)
        s.line(x, 102, x, 110, SEC)
        s.text(x + (13 if val == 1 else 0), 96, str(val) if val <= 0 else '+1', SEC, 10, 'middle')
    side = at(1) - meet
    s.rect(meet, 106 - side, side, side, GRID, INK, 1.1)
    s.line(meet, 106 - side, at(1), 106, SEC)
    s.text(meet + side / 2, 106 - side - 7, '1/16', INK, 10, 'middle')
    for val, count in ((-1, other), (1, same)):
        x = at(val)
        s.poly([root, (x, 152), (meet, 106)], INK if count == same else SEC, 1.8 if count == same else 1)
        s.dot(x, 152, 3)
        s.text(x, 173, '%d/4' % count, INK, 10, 'middle')
    s.dot(*root, 3)
    s.text(root[0], 217, '+1', INK, 10, 'middle')
    s.circle(meet, 106, 3.4, BG, INK, 1.3)
    s.text(meet - 9, 82, '1/2', INK, 10, 'end')
    s.line(411, 42, 411, 222, GRID)
    s.text(429, 52, 'Expected cost', INK, 11)
    for j, (label, value) in enumerate((('Follow signal', '1/4'), ('Always zero', '1/4'),
                                         ('Use both means', '3/16'))):
        s.text(429, 82 + 23 * j, label, SEC, 11)
        s.text(612, 82 + 23 * j, value, INK, 11, 'end')
    s.line(429, 145, 612, 145, GUIDE)
    s.text(429, 166, 'Fixed gain', SEC, 11)
    s.text(612, 166, '0', INK, 11, 'end')
    s.text(429, 189, 'Swap gain', SEC, 11)
    s.text(612, 189, '1/16', INK, 11, 'end')
    s.text(429, 217, 'The -1 tree mirrors +1.', SEC, 10)
    return figure('PLATE 49 / AFTER THE SIGNAL', s,
                  NOTE + 'Divide each table entry by eight. Given a positive signal, the other action averages one half. '
                  'The square occupies one sixteenth of a square with the full action span as its side. '
                  'This toy game separates two incentive tests, not computational complexity classes.',
                  'Two equal-sign outcomes have mass three eighths each. The two opposite-sign outcomes have one eighth each. Responding to the signal saves one sixteenth.')
