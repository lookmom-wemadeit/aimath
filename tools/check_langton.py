#!/usr/bin/env python3
"""Offline finite checks for Gundersen's board and Morihara's two smaller seeds.

Run python3 tools/check_langton.py. No upstream code or Lean build is involved.
Matching a finite run is not a proof about the infinite walk.
"""
from dataclasses import dataclass
import hashlib
import json
from pathlib import Path


SEEDS = Path(__file__).resolve().parents[1] / 'v2' / 'langton_seeds.json'
# Digests of the authors' original ASCII grids, including their line endings.
GRIDS = {
    '741': ('\n', '8053e8e55dda5f9c6781414412221ec6cb0046895592ff77f201f7e72bddaa28'),
    '385': ('\r\n', '3cbcd51c43e12817d1d714a7fc020416cd161692d4e4e97f1f31c64b8169be0e'),
    '487': ('\r\n', '3cd4ba531df7866f7764622281d130b099caa10203e133fb6743445ffb8dc055'),
}
DIRECTIONS = ((0, 1), (1, 0), (0, -1), (-1, 0))


def check(label, actual, expected):
    if actual != expected:
        raise SystemExit(f'{label}: expected {expected}, got {actual}')


@dataclass
class Ant:
    black: set
    position: tuple
    heading: int

    def step(self):
        left = self.position in self.black
        self.heading = (self.heading + (-1 if left else 1)) % 4
        if left:
            self.black.remove(self.position)
        else:
            self.black.add(self.position)
        x, y = self.position
        dx, dy = DIRECTIONS[self.heading]
        self.position = x + dx, y + dy
        return left


def load(size, seed):
    # Rows run from north to south. Bit zero is the westernmost square.
    newline, digest = GRIDS[size]
    west, north = seed['upperLeft']
    width = seed['width']
    black, lines = set(), []
    for row, mask in enumerate(seed['rows']):
        bits = int(mask, 16)
        check(f'{size} row {row} overflow', bits >> width, 0)
        line = ''.join('X' if bits & (1 << col) else '.' for col in range(width))
        lines.append(line + newline)
        black.update((west + col, north - row) for col, cell in enumerate(line) if cell == 'X')
    check(f'{size} source', hashlib.sha256(''.join(lines).encode('ascii')).hexdigest(), digest)
    check(f'{size} black squares', len(black), int(size))
    x, y, heading = seed['start']
    return Ant(black, (x, y), 'NESW'.index(heading))


def partner(site):
    x, y = site
    return (x + 2 if x < 0 else x - 2, y + 2 if y < 0 else y - 2)


def closure(points):
    """Include each point and all its iterated lap partners, stopping at cycles."""
    sites = set()
    for site in points:
        while site not in sites:
            sites.add(site)
            site = partner(site)
    return sites


def check_first_lap(initial, final, visited):
    # Each coordinate in [-2, 1] has two preimages, every other one has one.
    enlarged = sum((1 + (-2 <= x < 2)) * (1 + (-2 <= y < 2)) for x, y in initial)
    extra = {site for site in final if partner(site) not in initial}
    check('enlarged board', (enlarged, len(final) - len(extra)), (773, 773))
    check('first lap', (len(visited), len(final), len(extra)), (1277, 873, 100))
    # Gundersen, Appendix B.4: start with the partners of the extra squares,
    # unlike the inclusive closure of differences in the smaller-seed tests.
    dots = closure(partner(site) for site in extra)
    check('first-lap exclusion', (len(dots), len(dots & visited)), (1012, 0))


def main():
    seeds = json.loads(SEEDS.read_text(encoding='utf-8'))
    ants = {size: load(size, seed) for size, seed in seeds.items()}
    ref = ants.pop('741')
    initial = ref.black.copy()
    check('reference start', (ref.position, ref.heading, seeds['741']['delay']), ((-8, 40), 0, 0))

    # Morihara, p. 2: after the delay the poses agree, but the boards do not.
    guards, unshifted = {}, {}
    for size, expected in [('385', (17542, 1657, 916, 1417)), ('487', (18487, 1820, 1079, 1502))]:
        ant, delay = ants[size], seeds[size]['delay']
        # The held comparison starts all clocks together. Keep the first
        # lap's worth of turns before advancing to the synchronization point.
        unshifted[size] = [ant.step() for _ in range(2488)]
        for _ in range(delay - 2488):
            ant.step()
        check(f'{size} pose', (ant.position, ant.heading), (ref.position, ref.heading))
        difference = ant.black ^ ref.black
        guards[size] = closure(difference)
        check(f'{size} certificate', (delay, len(ant.black), len(difference), len(guards[size])), expected)

    # Compare each turn, not just the four corners or the lap endpoints.
    visited = set()
    quarters = [0, 0, 0, 0]
    steps = 0
    for k in range(100):
        for _ in range(2488 + 128 * k):
            if k == 0:
                visited.add(ref.position)
            turn = ref.step()
            if k == 0 and unshifted['385'][steps] == turn == unshifted['487'][steps]:
                quarters[steps // 622] += 1
            for size, ant in ants.items():
                if ant.step() != turn:
                    raise SystemExit(f'{size}: different turn at reference step {steps}')
            steps += 1
        check(f'lap {k} end', (ref.position, ref.heading), ((-10 - 2 * k, 42 + 2 * k), 0))
        if k == 0:
            check('unshifted matches by quarter', quarters, [166, 162, 163, 158])
            check_first_lap(initial, ref.black, visited)
            for size, guard in guards.items():
                check(f'{size} guard visits', len(guard & visited), 0)
    print(f'Equal clocks: {sum(quarters):,} of 2,488 turns agree on lap zero.')
    print(f'3 source grids, 2 finite certificates, 100 laps: {steps:,} matching turns after each delay.')


if __name__ == '__main__':
    main()
