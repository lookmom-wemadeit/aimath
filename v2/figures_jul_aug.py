"""v2 jul_aug batch: one 640x240 monochrome figure per study, drawn from the finite objects the plates compute.

Each d_<id>() returns a self-contained <figure class="paper-fig"> built with tools/paper_diagrams.
"""
import math
from paper_diagrams import Svg, figure, INK, SEC, GRID, GUIDE, BG, BORDER, n


def hatch(s, x, y, w, h, step=5, stroke=GUIDE):
    """Diagonal hatching clipped to a rectangle (lines run bottom-left to top-right)."""
    k = 0
    while k < w + h:
        x0, y0 = x + min(k, w), y + h - max(0, k - w)
        x1, y1 = x + max(0, k - h), y + h - min(k, h)
        s.line(x0, y0, x1, y1, stroke, 1)
        k += step


# ------------------------------------------------------------------ 16 cycle_double_cover
def d_cycle_double_cover():
    s = Svg()
    A, B = (100, 150), (180, 150)
    C = (140, 150 - 80 * math.sqrt(3) / 2)
    D1 = (140, 150 + 80 * math.sqrt(3) / 2)
    D2 = (B[0] + C[0] - A[0], B[1] + C[1] - A[1])
    D3 = (C[0] + A[0] - B[0], C[1] + A[1] - B[1])
    for tri in ((A, B, C), (A, B, D1), (B, C, D2), (C, A, D3)):
        s.poly(list(tri), SEC, 1, True)
    s.poly([A, B, C], INK, 1.4, True)

    def tick(p, q, k):
        mx, my = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2
        dx, dy = q[0] - p[0], q[1] - p[1]
        ln = math.hypot(dx, dy)
        ux, uy, nx, ny = dx / ln, dy / ln, -dy / ln, dx / ln
        for i in range(k):
            o = (i - (k - 1) / 2) * 5
            s.line(mx + ux * o - nx * 4, my + uy * o - ny * 4, mx + ux * o + nx * 4, my + uy * o + ny * 4, INK, 1.4)

    for (p, q, k) in ((D1, A, 1), (D3, A, 1), (D1, B, 2), (D2, B, 2), (D2, C, 3), (D3, C, 3)):
        tick(p, q, k)
    for pt, lab, dx, dy in ((A, 'A', -12, 14), (B, 'B', 6, 14), (C, 'C', -3, -8), (D1, 'D', 10, 2),
                            (D2, 'D', 6, 4), (D3, 'D', -14, 4)):
        s.text(pt[0] + dx, pt[1] + dy, lab, INK, 11)
    s.text(140, 232, 'net of the four faces', SEC, 10, 'middle')
    faces = ['ABC', 'ABD', 'ACD', 'BCD']
    edges = ['AB', 'AC', 'AD', 'BC', 'BD', 'CD']
    cover = {e: [f for f in faces if e[0] in f and e[1] in f] for e in edges}
    x0 = 300
    s.text(x0, 54, 'edge   faces using it   count', SEC, 10)
    s.line(x0, 60, 620, 60, GRID)
    for i, e in enumerate(edges):
        y = 80 + i * 20
        s.text(x0, y, e, INK, 11)
        s.text(x0 + 56, y, ' '.join(cover[e]), INK, 11)
        s.text(x0 + 200, y, str(len(cover[e])), INK, 11)
    tot = sum(len(v) for v in cover.values())
    s.line(x0, 196, 620, 196, GRID)
    s.text(x0, 214, 'total %d = 3 x %d faces; every edge twice' % (tot, len(faces)), INK, 11)
    return figure('PLATE 16 / EVERY EDGE TWICE / K4 FACE WALKS', s,
                  'Fig. 16. The four triangles of K4 laid flat; matching tick marks identify the two copies of each edge. '
                  'Counting face incidences gives multiplicity 2 on all six edges, a finite example only.',
                  'Net of the four triangular faces of a tetrahedron with matching edge ticks and a table giving multiplicity two on every edge')


# ------------------------------------------------------------------ 18 dinitz_garg_goemans
def d_dinitz_garg_goemans():
    s = Svg()
    S, T = (40, 140), (300, 140)
    s.path('M40 140 Q170 56 300 140', INK, 1.4)
    s.path('M40 140 Q170 224 300 140', INK, 3)
    s.dot(*S, 4)
    s.dot(*T, 4)
    s.text(S[0] - 4, 164, 'S', INK, 11, 'end')
    s.text(T[0] + 8, 164, 'T', INK, 11)
    s.text(170, 84, 'cheap: cap 1/2, price 0', INK, 10, 'middle')
    s.text(170, 208, 'wide: cap 1, price 2 per unit', INK, 10, 'middle')
    s.text(170, 126, 'demand 1, toy network', SEC, 10, 'middle')
    s.line(326, 44, 326, 221, GRID)
    s.text(350, 54, 'Reported instance: 3 demands (15, 10, 15)', INK, 10)
    s.text(350, 74, 'Arc load limit: fractional load + 15', SEC, 10)
    s.text(350, 104, 'Fractional cost: 58', INK, 10)
    s.text(350, 184, 'Unsplit cost: at least 30 + 30 = 60', INK, 10)
    for cost, y, direction in ((58, 118, 1), (60, 164, -1)):
        s.line(350, y, 350 + 4 * cost, y, INK, 1.5)
        for j in range(cost + 1):
            h = 12 if j % 30 == 0 or j == cost else 7 if j % 10 == 0 else 3
            x = 350 + 4 * j
            s.line(x, y, x, y + direction * h, SEC, 1)
    s.line(582, 118, 582, 164, GUIDE, 1, '2 3')
    s.arrow(590, 164, 611, 164, INK, 1, 5)
    s.text(350, 211, 'Two paid routes already exceed 58 by 2.', SEC, 10)
    return figure('PLATE 18 / ONE DEMAND, TWO ROUTES / TWO COST SCALES', s,
                  'Fig. 18. Left: splitting the toy demand equally costs 1; sending all of it wide costs 2. Right: in the separate '
                  'seven-vertex example, the load allowance forces at least two paid routes at 30 each, against a fractional cost of 58.',
                  'A two-route toy beside separate cost rulers for the reported fractional 58 and unsplittable lower bound of 60')


# ------------------------------------------------------------------ 19 crouzeix
def d_crouzeix():
    s = Svg()
    cx, cy, R = 150, 136, 84
    s.circle(cx, cy, R, 'none', INK, 1.4)
    s.circle(cx, cy, R / 2, 'none', SEC, 1.2)
    t = math.radians(30)
    ro = abs(math.sin(2 * t)) / 2
    s.circle(cx, cy, R * ro, 'none', INK, 1, '4 3')
    s.line(cx - R, cy, cx + R, cy, GRID)
    s.line(cx, cy - R, cx, cy + R, GRID)
    s.arrow(cx, cy, cx + R / 2 * math.cos(0.9), cy - R / 2 * math.sin(0.9), SEC, 1)
    s.text(cx + R / 2 + 4, cy + 14, 'w = 1/2', SEC, 10)
    s.text(cx + R - 2, cy - 6, '1', INK, 10, 'end')
    s.text(cx, cy + R + 14, 'unit circle: ||A|| = 1', INK, 10, 'middle')
    s.text(cx - 4, cy - R * ro - 5, 'orbit r(30 deg) = %.3f' % ro, SEC, 10, 'middle')
    x0 = 300
    s.text(x0, 56, 'A = [[0,1],[0,0]],  x = (cos t, e^(i phi) sin t)', INK, 10)
    s.text(x0, 74, 'x*Ax = e^(i phi) sin(2t)/2', INK, 10)
    s.line(x0, 84, 620, 84, GRID)
    s.text(x0, 100, 't (deg)', SEC, 10)
    s.text(x0 + 90, 100, 'radius', SEC, 10)
    s.text(x0 + 170, 100, '|Ax|', SEC, 10)
    for i, td in enumerate((0, 15, 30, 45, 60, 75, 90)):
        tr = math.radians(td)
        y = 116 + i * 14
        s.text(x0, y, str(td), INK, 10)
        s.text(x0 + 90, y, '%.3f' % (abs(math.sin(2 * tr)) / 2), INK, 10)
        s.text(x0 + 170, y, '%.3f' % math.sin(tr), INK, 10)
    s.rect(x0, 206, 300, 24, 'none', INK, 1.2)
    s.text(x0 + 150, 222, '||p(A)|| = 1  <=  2 * max |p| = 2 * 1/2', INK, 11, 'middle')
    return figure('PLATE 19 / CONSTANT TWO / NUMERICAL RADIUS 1/2', s,
                  'Fig. 19. For A = [[0,1],[0,0]] and p(z) = z the orbit of x*Ax fills a disk of radius 1/2 while ||A|| = 1, '
                  'so the factor 2 in the Crouzeix bound is attained in this 2-by-2 case.',
                  'Two concentric circles of radius one half and one with a dashed orbit circle and a table of orbit radius against angle')


# ------------------------------------------------------------------ 20 non_sofic
def d_non_sofic():
    s = Svg()
    N = 5
    cx, cy, r = 150, 92, 34
    ring = [(cx + r * math.cos(-math.pi / 2 + 2 * math.pi * i / N), cy + r * math.sin(-math.pi / 2 + 2 * math.pi * i / N)) for i in range(N)]
    for i in range(N):
        a, b = ring[i], ring[(i + 1) % N]
        s.arrow(a[0], a[1], a[0] + (b[0] - a[0]) * 0.86, a[1] + (b[1] - a[1]) * 0.86, INK, 1.2, 5)
        s.dot(a[0], a[1], 2.8)
        s.text(a[0] + (10 if i in (1, 2) else -10 if i in (3, 4) else 0), a[1] + (-9 if i == 0 else 4), str(i), SEC, 10, 'middle')
    s.text(cx, 142, 'Z/5', INK, 10, 'middle')
    y0 = 196
    xs = [60 + 48 * i for i in range(N + 1)]
    s.line(xs[0] - 20, y0, xs[-1] + 20, y0, SEC, 1)
    for i, x in enumerate(xs):
        s.dot(x, y0, 2.8)
        s.text(x, y0 + 16, str(i), SEC, 10, 'middle')
    for i in range(N):
        s.arrow(xs[i], y0 - 8, xs[i + 1] - 6, y0 - 8, INK, 1.2, 5)
    s.text(xs[0] - 20, y0 - 16, 'Z', INK, 10)
    s.line(xs[0], y0, ring[0][0], ring[0][1] + 4, INK, 1, '3 3')
    s.line(xs[N], y0, ring[0][0], ring[0][1] + 4, INK, 1, '3 3')
    for i in range(1, N):
        s.line(xs[i], y0, ring[i][0], ring[i][1], GUIDE, 1, '2 4')
    x0 = 340
    z = c = 0
    for _ in range(N):
        z += 1
        c = (c + 1) % N
    s.text(x0, 56, 'Example: fixed shift a^5 from position 0', INK, 11)
    s.line(x0, 66, 620, 66, GRID)
    s.text(x0, 90, 'on Z:      0 -> %d   (open)' % z, INK, 11)
    s.text(x0, 112, 'on Z/5:    0 -> %d   (closed)' % c, INK, 11)
    s.text(x0, 137, 'On Z/5, a^5 fixes all five residues.', INK, 10)
    s.text(x0, 154, 'On Z/6, the same a^5 moves all six.', SEC, 10)
    s.line(x0, 166, 620, 166, GRID)
    s.text(x0, 184, 'Chapter 3 uses a different obstruction:', INK, 10)
    s.text(x0, 201, 'its approximation would force J to be LEF,', SEC, 10)
    s.text(x0, 218, 'but J is a copy of Thompson’s V, not LEF.', SEC, 10)
    return figure('PLATE 20 / CLOSING A WORD / Z AGAINST Z/5', s,
                  'Fig. 20. In this example the same five steps end at 5 on the line, 0 on the five-cycle and 5 on the six-cycle. '
                  'The dashed threads join congruent residues. The collision on one cycle does not prove non-soficity. '
                  'LEF means locally embeddable into finite groups.',
                  'A five cycle above a number line with dashed lines joining positions zero and five to the same cycle node')


# ------------------------------------------------------------------ 21 ehrhart_volume
def d_ehrhart_volume():
    s = Svg()
    V = [(-1, -1), (2, -1), (-1, 2)]
    ox, oy, u = 150, 150, 36

    def px(p):
        return (ox + p[0] * u, oy - p[1] * u)

    det = (V[1][0] - V[0][0]) * (V[2][1] - V[0][1]) - (V[2][0] - V[0][0]) * (V[1][1] - V[0][1])
    inter = bound = 0
    pts = []
    for y in range(-3, 4):
        for x in range(-3, 4):
            cs = []
            for a in range(3):
                p, q = V[a], V[(a + 1) % 3]
                cs.append((q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]))
            if min(cs) < 0:
                continue
            pts.append((x, y, min(cs) == 0))
            if min(cs) == 0:
                bound += 1
            else:
                inter += 1
    for y in range(-2, 4):
        for x in range(-2, 4):
            X, Y = px((x, y))
            s.dot(X, Y, 1.2, GUIDE)
    s.poly([px(p) for p in V], INK, 1.6, True)
    for x, y, b in pts:
        X, Y = px((x, y))
        if b:
            s.dot(X, Y, 3.4, INK)
        else:
            s.circle(X, Y, 4.4, 'none', INK, 1.6)
            s.dot(X, Y, 2.2, INK)
    s.text(ox + 8, oy + 16, 'interior', SEC, 10)
    s.text(px((2, -1))[0] - 4, px((2, -1))[1] + 16, '(2,-1)', SEC, 10, 'end')
    s.text(px((-1, 2))[0] + 8, px((-1, 2))[1] + 4, '(-1,2)', SEC, 10)
    s.text(px((-1, -1))[0] - 8, px((-1, -1))[1] + 16, '(-1,-1)', SEC, 10, 'end')
    x0 = 330
    area = det / 2
    s.text(x0, 56, 'lattice triangle, centroid (0,0)', INK, 11)
    s.line(x0, 66, 620, 66, GRID)
    s.text(x0, 90, 'boundary points  b = %d' % bound, INK, 11)
    s.text(x0, 110, 'interior points  i = %d' % inter, INK, 11)
    s.text(x0, 130, 'shoelace area       = %d/2' % det, INK, 11)
    s.rect(x0, 148, 280, 26, 'none', INK, 1.2)
    s.text(x0 + 140, 165, 'Pick: %d + %d/2 - 1 = %s' % (inter, bound, '9/2' if abs(inter + bound / 2 - 1 - area) < 1e-9 else '?'), INK, 11, 'middle')
    s.text(x0, 198, 'shear (x,y) -> (x+ky, y) keeps b, i, area', SEC, 10)
    s.text(x0, 214, 'planar example only', SEC, 10)
    return figure('PLATE 21 / ONE INTERIOR POINT / PICK ON A TRIANGLE', s,
                  'Fig. 21. The triangle with vertices (-1,-1), (2,-1), (-1,2) has nine boundary lattice points and one interior point, '
                  'so Pick gives area 9/2. A planar example; integer shears preserve all three numbers.',
                  'A lattice triangle with nine boundary dots and one ringed interior dot and the Pick formula')


# ------------------------------------------------------------------ 22 gap_cvp
def d_gap_cvp():
    s = Svg()
    u = 112
    ox, oy = 106, 158
    px = lambda x, y: (ox + x * u, oy - y * u)
    for x, y in ((-0.5, 1), (0.5, 1), (1.5, 1), (0, 0), (1, 0), (2, 0)):
        X, Y = px(x, y)
        if 20 < X < 330 and 40 < Y < 230:
            s.dot(X, Y, 3, SEC)
    q = (0.5, 0.35)
    d = math.hypot(q[0], q[1])
    for cxp in (0, 1):
        X, Y = px(cxp, 0)
        s.circle(X, Y, d * u, 'none', GUIDE, 1, '4 3')
        s.dot(X, Y, 4.2, INK)
        s.line(X, Y, *px(*q), INK, 1.2)
        dx, dy = (cxp - q[0]) / d, -q[1] / d
        tx, ty = px(q[0] + dx / 2, q[1] + dy / 2)
        s.line(tx - 4 * dy, ty - 4 * dx, tx + 4 * dy, ty + 4 * dx, INK, 1.6)
    s.line(*px(0.5, -0.12), *px(0.5, 0.75), SEC, 1, '5 3')
    X, Y = px(*q)
    s.circle(X, Y, 4.4, BG, INK, 1.6)
    s.text(px(0, 0)[0] - 8, px(0, 0)[1] + 16, '(0,0)', INK, 10, 'end')
    s.text(px(1, 0)[0] + 8, px(1, 0)[1] + 16, '(1,0)', INK, 10)
    s.text(px(0.5, 0.75)[0] + 6, px(0.5, 0.75)[1] + 4, 'bisector x = 1/2', SEC, 10)
    s.text(X + 8, Y - 6, 'probe', INK, 10)
    x0 = 360
    s.text(x0, 56, 'basis (1,0), (1/2,1);  probe (x, 0.35)', INK, 10)
    s.line(x0, 66, 620, 66, GRID)
    s.text(x0, 90, 'd1 = d2 = sqrt(1/4 + 0.35^2)', INK, 11)
    s.text(x0, 110, '        = %.4f' % d, INK, 11)
    s.text(x0, 134, 'Next peg (1/2, 1): %.4f' % math.hypot(0, 1 - 0.35), SEC, 10)
    s.text(x0, 160, 'Example trial radius: 1/2 (crossbars).', INK, 10)
    s.text(x0, 176, 'Both nearest pegs lie beyond them.', INK, 10)
    s.text(x0, 204, 'One query, not a hardness claim.', SEC, 10)
    return figure('PLATE 22 / CLOSEST VECTOR / A TIE AT THE BISECTOR', s,
                  'Fig. 22. From the probe at (1/2, 0.35), the pegs (0,0) and (1,0) are equally close. Both lie beyond the '
                  'trial radius of 1/2 chosen for this example. The circles here are centred on the pegs; the live view centres them on the probe.',
                  'Two equal distances from a probe to its nearest pegs, each extending past a half-unit crossbar')


# ------------------------------------------------------------------ 23 sendov
def d_sendov():
    s = Svg()
    N = 5
    m = N - 1
    r = N ** (-1 / m)
    cx, cy, u = 140, 136, 78
    s.circle(cx, cy, u, 'none', SEC, 1.2)
    s.circle(cx, cy, u * r, 'none', INK, 1.2, '4 3')
    s.circle(cx + u, cy, u, 'none', GUIDE, 1.2)
    for k in range(m):
        a = 2 * math.pi * k / m
        zx, zy = cx + u * math.cos(a), cy - u * math.sin(a)
        wx, wy = cx + u * r * math.cos(a), cy - u * r * math.sin(a)
        s.line(cx, cy, wx, wy, GUIDE, 1)
        s.line(zx, zy, wx, wy, INK, 1.8 if k == 0 else 1.2)
        s.circle(zx, zy, 3.4, BG, INK, 1.6)
        s.cross(wx, wy, 3, INK, 1.4)
    s.dot(cx, cy, 3)
    s.text(cx - 6, cy + 16, '0', SEC, 10, 'end')
    s.text(cx + u * 0.5, cy - 8, 'gap', INK, 10, 'middle')
    s.text(cx, cy + u + 16, 'zeros o, critical points x', SEC, 10, 'middle')
    x0 = 370
    s.text(x0, 56, 'f(z) = z^5 - z,   f\'(z) = 5 z^4 - 1', INK, 11)
    s.line(x0, 66, 620, 66, GRID)
    s.text(x0, 92, 'zeros: 0 and the 4 roots of unity', INK, 10)
    s.text(x0, 110, 'critical radius 5^(-1/4) = %.4f' % r, INK, 11)
    s.text(x0, 128, 'zero-to-critical gap     = %.4f' % (1 - r), INK, 11)
    s.text(x0, 146, 'centre to critical point = %.4f' % r, INK, 11)
    s.text(x0, 176, 'unit disk about the zero at 1 holds', SEC, 10)
    s.text(x0, 192, 'its critical point (and the origin)', SEC, 10)
    s.text(x0, 214, 'one family, not a proof', SEC, 10)
    return figure('PLATE 23 / CRITICAL DISKS / SENDOV FOR Z^5 - Z', s,
                  'Fig. 23. The four outer zeros of z^5 - z, the critical points of its derivative on the circle of radius 5^(-1/4), '
                  'and the unit disk about one outer zero. A worked family, not a proof.',
                  'Unit circle with four outer zeros and an inner dashed circle of critical points and a unit disk about one zero')


# ------------------------------------------------------------------ 24 zeta_6725
def d_zeta_6725():
    s = Svg()
    x0, x1, y0, y1 = 40, 150, 50, 214
    s.rect(x0, y0, x1 - x0, y1 - y0, 'none', SEC, 1)
    hatch(s, x0, y0, x1 - x0, y1 - y0, 12, GRID)
    xm = (x0 + x1) / 2
    s.line(xm, y0 - 4, xm, y1 + 4, INK, 1.4, '5 3')
    s.text(x0, y1 + 14, 're s = 0', SEC, 10, 'middle')
    s.text(x1, y1 + 14, '1', SEC, 10, 'middle')
    s.text(xm, y0 - 8, '1/2', INK, 10, 'middle')
    bx0, bx1, by = 220, 610, 100
    s.rect(bx0, by, bx1 - bx0, 28, 'none', SEC, 1)
    k = 269
    xs = lambda v: bx0 + (bx1 - bx0) * v / 400.0
    s.rect(bx0, by, xs(k) - bx0, 28, GRID, 'none', 0)
    hatch(s, xs(k), by, bx1 - xs(k), 28, 6, GRID)
    for v in range(0, 401, 20):
        s.line(xs(v), by + 28, xs(v), by + (36 if v % 100 == 0 else 32), SEC, 1)
    for v in (0, 100, 200, 300, 400):
        s.text(xs(v), by + 48, str(v), SEC, 10, 'middle')
    s.line(xs(400 * 2 / 3), by - 10, xs(400 * 2 / 3), by + 28, SEC, 1.2, '3 2')
    s.line(xs(269), by - 22, xs(269), by + 28, INK, 1.8)
    s.text(xs(400 * 2 / 3) - 6, by - 14, '2/3 = %.2f' % (400 * 2 / 3), SEC, 10, 'end')
    s.text(xs(269) + 6, by - 26, '269 = 0.6725 x 400', INK, 10)
    s.text(xs(134), by + 18, 'at least 269', INK, 10, 'middle')
    s.text(xs(335), by + 18, 'unspecified', SEC, 10, 'middle')
    s.text(bx0, 176, 'divisions are shares of a scale, not sampled zeros:', SEC, 10)
    s.text(bx0, 192, '269/400 = %.4f  against  2/3 = %.4f' % (269 / 400, 2 / 3), INK, 11)
    s.text(bx0, 210, 'reported bound, simple zeros on the line', SEC, 10)
    return figure('PLATE 24 / ON THE CRITICAL LINE / 269 OF 400 DIVISIONS', s,
                  'Fig. 24. The critical strip with its centre line, beside an independent scale of 400 divisions marked at 2/3 and at the '
                  'reported share 269/400 = 0.6725. The scale carries no zero locations.',
                  'A hatched critical strip with a dashed centre line beside a 400 division scale marked at two thirds and at 269')


# ------------------------------------------------------------------ 25 hadamard_12
def d_hadamard_12():
    s = Svg()
    pc = lambda v: bin(v).count('1')
    H = [[-1 if pc(i & j) & 1 else 1 for j in range(4)] for i in range(4)]
    cs = 34
    ox, oy = 40, 70

    def grid(ox, oy, M, big=False):
        for i in range(4):
            for j in range(4):
                x, y = ox + j * cs, oy + i * cs
                s.rect(x, y, cs, cs, 'none', SEC, 1)
                v = M[i][j]
                if v < 0:
                    hatch(s, x + 1, y + 1, cs - 2, cs - 2, 5, GUIDE)
                s.text(x + cs / 2, y + cs / 2 + 4, str(v) if not big else (str(v) if v else '0'), INK, 11, 'middle')

    grid(ox, oy, H)
    s.text(ox + 2 * cs, oy - 12, 'H4', INK, 11, 'middle')
    G = [[sum(H[i][k] * H[j][k] for k in range(4)) for j in range(4)] for i in range(4)]
    gx = 250
    grid(gx, oy, G, True)
    s.text(gx + 2 * cs, oy - 12, 'H4 H4^T = 4 I', INK, 11, 'middle')
    s.text((ox + gx) / 2 + 2 * cs - 8, oy + 2 * cs + 4, 'x', SEC, 11, 'middle')
    s.text(ox, oy + 4 * cs + 22, 'hatched cell = -1', SEC, 10)
    x0 = 430
    r0, r1 = H[0], H[1]
    prods = [a * b for a, b in zip(r0, r1)]
    s.text(x0, 76, 'rows 0 and 1 of H4', INK, 11)
    s.text(x0, 96, 'row 0   ' + ' '.join('%+d' % v for v in r0), INK, 11)
    s.text(x0, 114, 'row 1   ' + ' '.join('%+d' % v for v in r1), INK, 11)
    s.line(x0, 122, 620, 122, GRID)
    s.text(x0, 140, 'product ' + ' '.join('%+d' % v for v in prods), INK, 11)
    s.text(x0, 160, 'sum     %d' % sum(prods), INK, 11)
    s.text(x0, 190, 'order 16 on the plate: sum 16 / 0', SEC, 10)
    s.text(x0, 206, 'a small order, not a missing one', SEC, 10)
    return figure('PLATE 25 / HADAMARD SIGNS / H4 AND ITS GRAM MATRIX', s,
                  'Fig. 25. The Sylvester matrix H4 with hatched minus signs and its product with the transpose, 4 I; the running '
                  'product of two rows cancels in pairs. Small orders only.',
                  'A four by four sign matrix with hatched negative cells and its product with its transpose equal to four times the identity')


# ------------------------------------------------------------------ 26 elliptic_rank31
def d_elliptic_rank31():
    s = Svg()
    f = lambda x: x ** 3 - x + 1
    x0r = -1.3
    for _ in range(40):
        x0r -= f(x0r) / (3 * x0r ** 2 - 1)
    u = 44
    ox, oy = 150, 135
    px = lambda x, y: (ox + x * u, oy - y * u)
    s.line(ox - 80, oy, ox + 100, oy, GRID)
    s.line(ox, oy - 92, ox, oy + 92, GRID)
    N = 60
    xs = [x0r + (1.7 - x0r) * (i / N) ** 2 for i in range(N + 1)]
    up = [px(x, math.sqrt(max(0, f(x)))) for x in xs]
    dn = [px(x, -math.sqrt(max(0, f(x)))) for x in xs]
    s.poly(list(reversed(dn)) + up[1:], INK, 1.6)
    m = 0.0
    sq = math.sqrt(m ** 4 + 4 + 8 * m)
    qx, rx = (m * m + sq) / 2, (m * m - sq) / 2
    qy, ry = m * qx + 1, m * rx + 1
    s.line(*px(-1.4, 1), *px(1.7, 1), SEC, 1.2)
    s.line(*px(rx, ry), *px(rx, -ry), SEC, 1, '4 3')
    for (x, y, lab, dx, dy) in ((0, 1, 'P (0,1)', 4, -8), (qx, qy, 'Q (1,1)', 4, -8), (rx, ry, 'R (-1,1)', -6, -8), (rx, -ry, '-R (-1,-1)', 6, 14)):
        X, Y = px(x, y)
        s.circle(X, Y, 3.6, BG if lab != 'P (0,1)' else INK, INK, 1.6)
        s.text(X + dx, Y + dy, lab, INK, 10, 'end' if dx < 0 else 'start')
    lam = (qy - 1) / qx
    x3 = lam * lam - qx
    y3 = lam * (0 - x3) - 1
    x1 = 360
    s.text(x1, 56, 'y^2 = x^3 - x + 1,   P = (0,1)', INK, 11)
    s.line(x1, 66, 620, 66, GRID)
    s.text(x1, 90, 'chord y = mx + 1, m = 0', INK, 11)
    s.text(x1, 108, 'x^2 - m^2 x - (1+2m) = 0', INK, 11)
    s.text(x1, 126, 'roots x = %+d and %+d' % (round(qx), round(rx)), INK, 11)
    s.text(x1, 154, 'P + Q = (%d, %d) = -R' % (round(x3), round(y3)), INK, 11)
    s.line(x1, 166, 620, 166, GRID)
    s.text(x1, 183, 'Other curves: reported bounds, regulators', SEC, 10)
    s.text(x1, 201, '273: rank ≥ 30, regulator ≈ 1.07 × 10^37', INK, 10)
    s.text(x1, 218, '302: rank ≥ 31, regulator ≈ 5.52 × 10^39', INK, 10)
    return figure('PLATE 26 / THIRD INTERSECTION / CHORD LAW ON A REAL CURVE', s,
                  'Fig. 26. The horizontal chord through P = (0,1) meets the curve again at (-1,1) and (1,1); reflecting the left contact '
                  'gives P + Q = (-1,-1). On two other curves, the reported independence of 30 and 31 points gives rank lower bounds, '
                  'not exact ranks. The real chord model does not verify independence.',
                  'An elliptic curve with a horizontal chord meeting it at three points and a vertical reflection of the left contact')


# ------------------------------------------------------------------ 27 sphere6_complex
def d_sphere6_complex():
    s = Svg()
    c, sn = 0, 1
    J = [[0.0] * 6 for _ in range(6)]
    for k in range(3):
        J[2 * k][2 * k], J[2 * k][2 * k + 1] = c, -sn
        J[2 * k + 1][2 * k], J[2 * k + 1][2 * k + 1] = sn, c
    J2 = [[sum(J[i][q] * J[q][j] for q in range(6)) for j in range(6)] for i in range(6)]
    ok = all(abs(J2[i][j] + (1 if i == j else 0)) < 1e-12 for i in range(6) for j in range(6))
    cs = 26
    ox, oy = 60, 64
    for i in range(6):
        for j in range(6):
            x, y = ox + j * cs, oy + i * cs
            blk = (i // 2 == j // 2)
            s.rect(x, y, cs, cs, 'none', GRID, 1)
            v = int(round(J[i][j]))
            if blk:
                s.text(x + cs / 2, y + cs / 2 + 4, str(v), INK, 11, 'middle')
            else:
                s.text(x + cs / 2, y + cs / 2 + 4, '.', GUIDE, 11, 'middle')
    for k in range(3):
        s.rect(ox + 2 * k * cs, oy + 2 * k * cs, 2 * cs, 2 * cs, 'none', INK, 1.6)
    s.text(ox + 3 * cs, oy - 12, 'J at 90 degrees', INK, 11, 'middle')
    s.text(ox + 3 * cs, oy + 6 * cs + 14, 'three separate quarter-turn blocks', SEC, 10, 'middle')
    v = [1, 0, 1, 0, 1, 0]
    jv = [sum(J[i][j] * v[j] for j in range(6)) for i in range(6)]
    j2v = [sum(J2[i][j] * v[j] for j in range(6)) for i in range(6)]
    fmt = lambda a: '(' + ','.join('%d' % round(t) for t in a) + ')'
    x0 = 300
    s.text(x0, 70, 'worked vector, e1 + e3 + e5:', INK, 11)
    s.text(x0, 94, 'v      = ' + fmt(v), INK, 11)
    s.text(x0, 114, 'J v    = ' + fmt(jv), INK, 11)
    s.text(x0, 134, 'J^2 v  = ' + fmt(j2v), INK, 11)
    s.line(x0, 144, 620, 144, GRID)
    s.text(x0, 164, 'J^2 = -I on R^6: %s' % ('yes' if ok else 'no'), INK, 11)
    s.line(x0, 175, 620, 175, GRID)
    s.text(x0, 191, 'Separate topology check: (ℓ₀, ℓ₁, ℓ₂) = (0, 1, −1)', SEC, 10)
    s.text(x0, 209, '|12ℓ₀ − 4ℓ₁ − 3ℓ₂| = |0 − 4 + 3| = 1', INK, 10)
    s.text(x0, 225, 'The stated cyclic fundamental group is trivial.', SEC, 10)
    return figure('PLATE 27 / SIX TANGENT DIRECTIONS / THREE QUARTER TURNS', s,
                  'Fig. 27. The block-diagonal quarter turn on R^6 and one worked vector: v goes to Jv and J^2 v = -v. '
                  'At a regular fibre, two complex directions are tangent to the torus and one projects to the base. '
                  'The group order uses the manuscript’s formula separately; neither calculation proves integrability.',
                  'Three quarter-turn blocks send a vector to its negative in two turns. A separate calculation gives group order one.')


# ------------------------------------------------------------------ 28 erdos_rankin4
def d_erdos_rankin4():
    s = Svg()
    lo, hi = 113, 127

    def lpf(m):
        d = 2
        while d * d <= m:
            if m % d == 0:
                return d
            d += 1
        return None

    assert lpf(lo) is None and lpf(hi) is None
    cw = 36
    ox, oy = 40, 96
    for i, m in enumerate(range(lo, hi + 1)):
        x = ox + i * cw
        p = lpf(m)
        s.rect(x, oy, cw, 44, 'none', SEC if p else INK, 1.6 if not p else 1)
        s.text(x + cw / 2, oy + 18, str(m), INK, 11, 'middle')
        if p:
            hatch(s, x + 1, oy + 24, cw - 2, 19, 6, GRID)
            s.text(x + cw / 2, oy + 38, str(p), SEC, 10, 'middle')
        else:
            s.text(x + cw / 2, oy + 38, 'prime', INK, 10, 'middle')
    comps = [m for m in range(lo + 1, hi) if lpf(m)]
    s.line(ox + cw / 2, oy - 14, ox + 14 * cw + cw / 2, oy - 14, INK, 1.2)
    s.line(ox + cw / 2, oy - 20, ox + cw / 2, oy - 8, INK, 1.2)
    s.line(ox + 14 * cw + cw / 2, oy - 20, ox + 14 * cw + cw / 2, oy - 8, INK, 1.2)
    s.text(ox + 7 * cw + cw / 2, oy - 22, 'gap %d' % (hi - lo), INK, 11, 'middle')
    s.text(ox, oy + 68, 'smaller number = least prime factor of the composite;', SEC, 10)
    s.text(ox, oy + 84, '121 = 11 x 11 carries the largest factor, 11', SEC, 10)
    s.text(ox, 214, '%d consecutive composites between the primes %d and %d' % (len(comps), lo, hi), INK, 11)
    return figure('PLATE 28 / WIDE PRIME GAPS / 113 TO 127', s,
                  'Fig. 28. The integers from 113 to 127 with the least prime factor of each composite; thirteen composites separate the '
                  'primes 113 and 127. A finite table with no extrapolation.',
                  'A row of fifteen integer cells from 113 to 127 with the two prime cells outlined and a least prime factor in each composite cell')


# ------------------------------------------------------------------ 29 dying_percolation
def d_dying_percolation():
    s = Svg()
    edges = [((1, 1), (2, 1)), ((1, 1), (1, 2)), ((2, 1), (2, 2)), ((1, 2), (2, 2)), ((2, 2), (3, 2)),
             ((3, 2), (4, 2)), ((4, 2), (4, 1)), ((3, 2), (3, 1)), ((3, 1), (4, 1)), ((4, 2), (4, 3)),
             ((0, 4), (1, 4)), ((2, 2), (2, 3))]
    cen = (2, 2)

    def reach(es):
        adj = {}
        for a, b in es:
            adj.setdefault(a, []).append(b)
            adj.setdefault(b, []).append(a)
        seen, st = {cen}, [cen]
        while st:
            v = st.pop()
            for w in adj.get(v, []):
                if w not in seen:
                    seen.add(w)
                    st.append(w)
        return seen

    full = reach(edges)
    bridge = None
    for e in edges:
        rest = [t for t in edges if t != e]
        if e[0] in full and e[1] in full:
            lost = len(full) - len(reach(rest))
            if lost > 0 and (bridge is None or lost > bridge[1]):
                bridge = (e, lost)
    cut, lost = bridge
    after = reach([t for t in edges if t != cut])
    cw = 38

    def panel(ox, oy, es, reached, mark):
        for x in range(5):
            for y in range(5):
                X, Y = ox + x * cw, oy + y * cw
                if (x, y) in reached:
                    s.dot(X, Y, 3.4, INK)
                elif any((x, y) in e for e in es):
                    s.circle(X, Y, 3.4, BG, SEC, 1.4)
                else:
                    s.dot(X, Y, 1.6, GUIDE)
        for a, b in es:
            ok = a in reached and b in reached
            s.line(ox + a[0] * cw, oy + a[1] * cw, ox + b[0] * cw, oy + b[1] * cw, INK if ok else SEC, 1.8 if ok else 1.2, None if ok else '3 3')
        if mark:
            a, b = cut
            X, Y = ox + (a[0] + b[0]) * cw / 2, oy + (a[1] + b[1]) * cw / 2
            s.cross(X, Y, 5, INK, 1.8)

    ox1, ox2, oy = 36, 236, 60
    panel(ox1, oy, edges, full, False)
    panel(ox2, oy, [t for t in edges if t != cut], after, False)
    a, b = cut
    X, Y = ox2 + (a[0] + b[0]) * cw / 2, oy + (a[1] + b[1]) * cw / 2
    s.cross(X, Y, 5, INK, 1.8)
    hatch(s, ox2 + 2.5 * cw, oy + 0.6 * cw, 1.8 * cw, 3 * cw, 6, GUIDE)
    s.text(ox1 + 2 * cw, oy + 4 * cw + 22, 'open cluster: %d sites' % len(full), INK, 10, 'middle')
    s.text(ox2 + 2 * cw, oy + 4 * cw + 22, 'after the cut: %d reach' % len(after), INK, 10, 'middle')
    s.text(ox2 + 3.4 * cw, oy + 3.8 * cw, 'detached: %d' % lost, SEC, 10, 'middle')
    s.text(ox1 + 2 * cw, 54, 'same grid twice', SEC, 10, 'middle')
    x0 = 432
    s.text(x0, 84, 'one bridge, one lost branch', INK, 11)
    s.text(x0, 104, 'the branch keeps its own bonds', INK, 10)
    s.text(x0, 120, '(dashed), cut off from centre', INK, 10)
    s.text(x0, 150, 'filled = reached, ring = open', SEC, 10)
    s.text(x0, 166, 'cross = removed bridge', SEC, 10)
    s.text(x0, 196, 'small sample, no threshold', SEC, 10)
    return figure('PLATE 29 / LAST OPEN BOND / A BRIDGE ON A 5 BY 5 GRID', s,
                  'Fig. 29. The same small open-bond pattern before and after closing its one bridge; the sites beyond it stay open to '
                  'each other but are no longer reached from the centre. One sample, no critical-threshold claim.',
                  'Two five by five grids of sites with open bonds, the second with a crossed-out bridge and a hatched detached branch')


# ------------------------------------------------------------------ 30 openai_prime_gaps
def d_openai_prime_gaps():
    s = Svg()

    def isp(m):
        if m < 2:
            return False
        d = 2
        while d * d <= m:
            if m % d == 0:
                return False
            d += 1
        return True

    cw = 40
    rows = ((101, 'caught'), (114, 'missed'))
    for r, (a, lab) in enumerate(rows):
        oy = 70 + r * 76
        ox = 48
        s.text(ox, oy - 8, '[%d, %d]' % (a, a + 6), INK, 11)
        ps = [m for m in range(a, a + 7) if isp(m)]
        for i, m in enumerate(range(a, a + 7)):
            x = ox + i * cw
            s.rect(x, oy, cw, 36, 'none', INK if isp(m) else SEC, 1.6 if isp(m) else 1)
            s.text(x + cw / 2, oy + 22, str(m), INK if isp(m) else SEC, 11, 'middle')
            if isp(m):
                s.dot(x + cw / 2, oy + 6, 2.2)
        gaps = [(q - p, p, q) for p, q in zip(ps, ps[1:])]
        if gaps:
            g0, p, q = min(gaps)
            xa, xb = ox + (p - a) * cw + cw / 2, ox + (q - a) * cw + cw / 2
            s.line(xa, oy + 46, xb, oy + 46, INK, 1.4)
            s.line(xa, oy + 41, xa, oy + 51, INK, 1.4)
            s.line(xb, oy + 41, xb, oy + 51, INK, 1.4)
            s.text(xb + 10, oy + 50, 'gap %d' % g0, INK, 10)
        s.text(ox + 7 * cw + 14, oy + 22, '%d primes' % len(ps), INK, 11)
    # Corollary 1.2: the offsets are independent of the two windows.
    H = (0, 2, 6, 12, 20, 26, 30, 32, 36, 42, 48, 50, 56, 60, 68, 72, 78, 86, 90, 92,
         98, 102, 110, 116, 120, 126, 132, 138, 140, 146, 152, 156, 158, 162, 168, 170, 176, 180, 182, 186)
    x0 = 418
    s.line(x0 - 12, 52, x0 - 12, 224, GRID)
    s.text(x0, 62, 'Cor. 1.2: 40 offsets, span 186', INK, 11)
    s.text(x0, 80, 'One missing class modulo each p', SEC, 10)
    for y in (102, 150):
        s.text(x0, y, 'p', SEC, 10)
        s.text(x0, y + 17, 'miss', INK, 10)
        s.line(x0, y + 23, 620, y + 23, GRID)
    for i, p in enumerate(m for m in range(2, len(H) + 1) if isp(m)):
        residues = {h % p for h in H}
        missing = next(r for r in range(p) if r not in residues)
        x, y = x0 + 42 + 29 * (i % 6), 102 + 48 * (i // 6)
        s.text(x, y, str(p), SEC, 10, 'middle')
        s.text(x, y + 17, str(missing), INK, 10, 'middle')
    s.text(x0, 194, 'For p > 40 at most 40 classes', SEC, 10)
    s.text(x0, 209, 'are hit. This checks admissibility.', SEC, 10)
    s.text(48, 215, 'Finite samples only; these are not translates of H.', SEC, 10)
    return figure('PLATE 30 / SHORT PRIME CLUSTERS / TWO WINDOWS OF SEVEN', s,
                  'Fig. 30. The window [101,107] catches the primes 101, 103 and 107, with closest gap 2; the window [114,120] holds none. '
                  'Separately, the table gives one residue class absent from the 40 offsets modulo each prime up to 40. '
                  'For larger primes, 40 offsets cannot cover every class. Neither check proves that infinitely many translates contain at least two primes.',
                  'Two seven-slot prime windows beside a separate table of omitted residues for the 40 offsets spanning 186')
