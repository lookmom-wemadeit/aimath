#!/usr/bin/env python3
"""Assembles and builds the static Cloudflare Pages site for aimath.lookmom.art. Standard library only."""
import argparse
import os
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_TOKEN = '__SITE_URL__'
STATIC_FILES = ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'social-card.jpg']
SRC_PARTS = [
    os.path.join('src', 'shell.html'),
    os.path.join('src', 'plates_deepmind.js'),
    os.path.join('src', 'plates_anthropic_dual.js'),
    os.path.join('src', 'plates_existing.js'),
]
FOOTER = "\n  P.boot();\n})();\n</script>\n</body>\n</html>\n"

NOTICES = (
    'What AI Math Looks Like (aimath.lookmom.art)\n'
    'Copyright (c) 2026 lookmom — MIT License.\n\n'
    'This site ships zero third-party JavaScript, CSS, or font libraries.\n'
    'All WebGL2 shaders, numerical routines, 2D drafting overlays, and Web Audio\n'
    'synthesizers are self-contained inside index.html.\n\n'
    'Embedded mathematical witness data and upstream attributions:\n'
    '- AlphaTensor 4x4x4 F2 rank-47 factorization (Plate 01): derived from\n'
    '  google-deepmind/alphatensor (Apache License 2.0).\n'
    '- FunSearch 512-point cap set generator in F_3^8 (Plate 02): ported from\n'
    '  google-deepmind/funsearch (Apache License 2.0).\n'
    '- AlphaEvolve 593 kissing spheres in R^11 and rank-48 complex <4,4,4>\n'
    '  decomposition (Plate 03): derived from google-deepmind/alphaevolve_results\n'
    '  (Apache License 2.0).\n'
    '- Other plates implement published mathematical formulas and explicit\n'
    '  constructions cited in each plate\'s Notes panel.\n'
    'Independent artistic and mathematical study; not affiliated with or\n'
    'endorsed by Google DeepMind, Anthropic, or OpenAI.\n'
)


def assemble_html():
    parts = []
    for rel in SRC_PARTS:
        p = os.path.join(ROOT, rel)
        if not os.path.isfile(p):
            sys.exit(f'build_site: missing source module {rel}')
        with open(p, encoding='utf-8') as f:
            parts.append(f.read())
    return '\n'.join(parts) + FOOTER


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--site-url', required=True, help='Canonical site URL (no trailing slash)')
    ap.add_argument('--out', default='dist', help='Output directory')
    ap.add_argument('--write-root-index', action='store_true',
                    help='Also write assembled index.html with __SITE_URL__ token at repo root')
    args = ap.parse_args()

    site_url = args.site_url.rstrip('/')
    if not site_url.startswith(('https://', 'http://')):
        sys.exit(f'build_site: invalid --site-url: {site_url}')

    if all(os.path.isfile(os.path.join(ROOT, rel)) for rel in SRC_PARTS):
        raw_html = assemble_html()
        if args.write_root_index:
            with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8') as f:
                f.write(raw_html)
    else:
        with open(os.path.join(ROOT, 'index.html'), encoding='utf-8') as f:
            raw_html = f.read()

    if SITE_TOKEN not in raw_html:
        sys.exit(f'build_site: {SITE_TOKEN} placeholder missing from assembled HTML')

    out_dir = os.path.abspath(args.out)
    if os.path.exists(out_dir):
        shutil.rmtree(out_dir)
    os.makedirs(out_dir, exist_ok=True)

    html = raw_html.replace(SITE_TOKEN, site_url)
    with open(os.path.join(out_dir, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)

    for rel in STATIC_FILES:
        src = os.path.join(ROOT, rel)
        if not os.path.isfile(src):
            sys.exit(f'build_site: missing required file {rel}')
        shutil.copyfile(src, os.path.join(out_dir, rel))

    with open(os.path.join(out_dir, 'THIRD-PARTY-NOTICES.txt'), 'w', encoding='utf-8') as f:
        f.write(NOTICES)

    print(f'build_site: built {out_dir} for {site_url} ({len(STATIC_FILES) + 2} files)')


if __name__ == '__main__':
    main()
