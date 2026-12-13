#!/usr/bin/env python3
"""Builds the static Cloudflare Pages site for aimath.lookmom.art. Standard library only."""
import argparse
import os
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_TOKEN = '__SITE_URL__'
STATIC_FILES = ['favicon.svg', 'social-card.jpg']
NOTICES = (
    'What AI Math Looks Like (aimath.lookmom.art)\n'
    'Copyright (c) 2026 lookmom — MIT License.\n\n'
    'This site ships zero third-party JavaScript, CSS, or font libraries.\n'
    'All WebGL2 shaders, numerical routines, 2D drafting overlays, and Web Audio\n'
    'synthesizers are self-contained inside index.html.\n'
)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--site-url', required=True, help='Canonical site URL (no trailing slash)')
    ap.add_argument('--out', default='dist', help='Output directory')
    args = ap.parse_args()

    site_url = args.site_url.rstrip('/')
    if not site_url.startswith(('https://', 'http://')):
        sys.exit(f'build_site: invalid --site-url: {site_url}')

    out_dir = os.path.abspath(args.out)
    if os.path.exists(out_dir):
        shutil.rmtree(out_dir)
    os.makedirs(out_dir, exist_ok=True)

    with open(os.path.join(ROOT, 'index.html'), encoding='utf-8') as f:
        html = f.read()
    if SITE_TOKEN not in html:
        sys.exit(f'build_site: {SITE_TOKEN} placeholder missing from index.html')
    html = html.replace(SITE_TOKEN, site_url)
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
