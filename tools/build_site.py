#!/usr/bin/env python3
"""Entry point and shared helpers for the aimath.lookmom.art static + MCP Cloudflare Pages build. Standard library only.

    python3 tools/build_site.py --site-url https://aimath.lookmom.art --out dist [--write-root-index]

The 65-plate site itself is built by v2/build_v2.py (production mode); this module keeps the dossier parser,
the v1 manifest and its constants, the MCP discovery card and the writer of functions/_data.js.
"""
import argparse
import json
import os
import re
import sys

TOOLS_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(TOOLS_DIR)

STATIC_FILES = ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'social-card.jpg']
MANIFEST = [
    'alphatensor', 'funsearch', 'alphaevolve', 'cycles', 'jacobian',
    'kakeya', 'cohenlenstra', 'isp', 'exotic4',
    'riemann', 'abc', 'schanuel', 'tensors',
]
AUDIO_SCHOOLS = {
    'alphatensor': ('Yamaha DX7 4-op FM tine (A major)', 12.0),
    'funsearch': ('Mutable Instruments Rings modal wood resonator (D minor)', 12.0),
    'alphaevolve': ('Glass harmonica beating modals + shimmer (E Lydian)', 13.0),
    'cycles': ('Three-voice Karplus-Strong capillary harp canon (B Dorian)', 12.5),
    'jacobian': ('Buchla 259 wavefolder + 292 vactrol lowpass gate (F# minor)', 13.5),
    'kakeya': ('Roland Juno-106 DCO + dual BBD stereo chorus (G major 9)', 12.5),
    'cohenlenstra': ('Make Noise DPO + Optomix + Mimeophon ping-pong (C major)', 13.0),
    'isp': ('Reel-to-reel tape ambient synth with wow & flutter (C# aeolian)', 11.5),
    'exotic4': ('Chowning antipodal FM bell (D Lydian)', 12.5),
    'riemann': ('Bowed cello + alto vowel formant choir (A minor)', 13.5),
    'abc': ('East Coast Moog 24 dB resonant ladder (E minor 9)', 12.5),
    'schanuel': ('Sequential Prophet-5 brass + Dimension-D chorus (B major 9)', 13.0),
    'tensors': ('Hybrid East/West modular finale (A Dorian)', 13.5),
}
SUBTITLES = {
    'alphatensor': 'Multiplying four-by-four matrices with fewer products.',
    'funsearch': 'A 512-point cap set in eight ternary dimensions, found by searching programs.',
    'alphaevolve': 'An eleven-dimensional kissing configuration, and a rank-48 complex <4,4,4> algorithm.',
    'cycles': 'Three Hamiltonian circuits share every vertex of (Z/mZ)^3 and no directed edge.',
    'jacobian': 'A polynomial map with constant Jacobian -2 sends three distinct points to one.',
    'kakeya': 'Imaginary light-ray translation filters directions into a Gaussian cone.',
    'cohenlenstra': 'Counting classes killed by five across imaginary quadratic fields.',
    'isp': 'A finite nilpotent block leaks the plane that every finite block must keep somewhere.',
    'exotic4': 'Two existence proofs, one local torus picture: same topology, different smooth structure.',
    'riemann': 'A Dedekind zeta product pinches whenever either factor vanishes.',
    'abc': 'Three marked points of XY(X+Y), and the extremal family 1 + (3^(2^j) - 1) = 3^(2^j).',
    'schanuel': 'Five lifts to e, -1, e^pi, pi and pi^e. One turn adds 2*pi*i.',
    'tensors': 'Shared diagonal Y and little Coppersmith-Winograd U on the unit triangle.',
}
SRC_PARTS = [
    os.path.join('src', 'shell.html'),
    os.path.join('src', 'composer.js'),
    os.path.join('src', 'plates_deepmind.js'),
    os.path.join('src', 'plates_anthropic_dual.js'),
    os.path.join('src', 'plates_existing.js'),
]
FOOTER = "\n  P.boot();\n})();\n</script>\n</body>\n</html>\n"

SECTIONS = {
    'metadata': 'Metadata & Primary Sources',
    'abstract': 'Abstract & Main Result',
    'theorems': 'Formal Mathematical Statements',
    'proof': 'Proof & Construction Architecture',
    'formalization': 'Formalization & Verification Status',
    'witness': 'In-Browser Witness & Illustration',
    'caveats': 'Caveats & Scope Boundaries',
    'bibtex': 'BibTeX',
}

# The research record shared by api/papers.json, the paper index in functions/_data.js and the MCP index.
PAPER_FIELDS = ('id plate title era batch paper_title paper_title_2 date date_2 lab lab_code system authors venue domain '
                'doi arxiv peer_reviewed formalization status paper_url paper_url_2 result ai_role releases sources '
                'dossier_url paper_json_url mcp_resource source_url source_locator').split()

MCP_TOOLS_SUMMARY = [
    {'name': 'list_papers', 'description': 'Find research results, release timelines, AI contributions, publication status and original sources by lab, year, peer review or formalization.'},
    {'name': 'list_plates', 'description': 'List all 65 chronological AI math plates with optional lab, year, peer-review, or formalization filters.'},
    {'name': 'get_plate', 'description': 'Return structured metadata, witness summary, audio architecture, primary links, and BibTeX for one plate.'},
    {'name': 'get_paper', 'description': 'Retrieve one research dossier or section by id. Use format=json for the structured research record and sections.'},
    {'name': 'search_papers', 'description': 'Full-text ranked search across all 65 paper dossiers returning matched sections and snippets.'},
    {'name': 'compare_plates', 'description': 'Side-by-side comparison across selected plates or a specific frontier lab.'},
    {'name': 'get_citations', 'description': 'Return BibTeX, Markdown, or JSON citations for one plate or the full 65-plate corpus.'},
]


def parse_yaml_scalar(val):
    val = val.strip()
    if val in ('null', '~', ''):
        return None
    if val == 'true':
        return True
    if val == 'false':
        return False
    if re.fullmatch(r'-?\d+', val):
        return int(val)
    if val.startswith('{'):
        return json.loads(val)
    if (val.startswith('"') and val.endswith('"')) or (val.startswith("'") and val.endswith("'")):
        if val.startswith('"'):
            return json.loads(val)
        return val[1:-1].replace("''", "'")
    return val


def parse_paper_md(path):
    raw = open(path, encoding='utf-8').read()
    m = re.match(r'^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$', raw)
    if not m:
        sys.exit(f'build_site: missing YAML frontmatter in {path}')
    fm_text, body = m.group(1), m.group(2).strip()
    meta = {}
    cur_list = None
    for line in fm_text.splitlines():
        if not line.strip() or line.lstrip().startswith('#'):
            continue
        lm = re.match(r'^\s+-\s+(.*)$', line)
        if lm and cur_list is not None:
            meta[cur_list].append(parse_yaml_scalar(lm.group(1)))
            continue
        km = re.match(r'^([A-Za-z0-9_]+):\s*(.*)$', line)
        if not km:
            sys.exit(f'build_site: unparseable frontmatter line in {path}: {line}')
        k, v = km.group(1), km.group(2).strip()
        if v == '':
            meta[k] = []
            cur_list = k
        else:
            meta[k] = parse_yaml_scalar(v)
            cur_list = None
    bib_blocks = re.findall(r'```bibtex\s*\n([\s\S]*?)```', body)
    bibtex = '\n\n'.join(b.strip() for b in bib_blocks).strip()
    result = re.search(r'^One-line result: (.+)$', body, re.M)
    if not result or not bibtex or not meta.get('ai_role') or not meta.get('releases'):
        sys.exit(f'build_site: incomplete research record in {path}')
    for release in meta['releases']:
        if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', release['date']) or not release['event']:
            sys.exit(f'build_site: invalid release in {path}')
    meta['result'] = result[1]
    # Use the named source rows in the dossier, not links from its bibliography or illustration.
    parts = re.split(r'^## (.+)$', body, flags=re.M)
    by_heading = dict(zip(parts[1::2], parts[2::2]))
    sections = {}
    for key, heading in SECTIONS.items():
        sections[key] = by_heading.get(heading, '').strip()
        if not sections[key]:
            sys.exit(f'build_site: missing {heading} in {path}')
    sources = []
    for line in sections['metadata'].splitlines():
        if not line.startswith('| '):
            continue
        label, _, value = line[2:].partition(' | ')
        for url in re.findall(r'https://[^\s|)]+', value):
            sources.append({'label': label, 'url': url})
    if not any(s['label'].startswith('Full text') for s in sources):
        sys.exit(f'build_site: missing full text link in {path}')
    meta['sources'] = sources
    return meta, raw, sections, bibtex


def build_mcp_manifest(site_url, plates):
    return {
        'name': 'aimath-lookmom',
        'title': 'What AI Math Looks Like — MCP Server',
        'version': '1.0.0',
        'description': 'AI mathematics papers and releases: claims, AI contributions, proof methods, formalization scope, primary manuscripts, release timelines and citations.',
        'endpoint': f'{site_url}/mcp',
        'transport': 'streamable-http',
        'authentication': 'none',
        'protocolVersions': ['2025-06-18', '2025-03-26', '2024-11-05'],
        'llmsTxt': f'{site_url}/llms.txt',
        'llmsFullTxt': f'{site_url}/llms-full.txt',
        'apiPapers': f'{site_url}/api/papers.json',
        'paperCount': len(plates),
        'apiPlates': f'{site_url}/api/plates.json',
        'plateCount': len(plates),
        'tools': MCP_TOOLS_SUMMARY,
        'resources': [
            {'uri': 'aimath://index', 'mimeType': 'text/markdown'},
            {'uri': 'aimath://papers', 'mimeType': 'application/json'},
            {'uri': 'aimath://plates', 'mimeType': 'application/json'},
            {'uriTemplate': 'aimath://paper/{id}', 'mimeType': 'text/markdown'},
        ],
        'prompts': ['brief_plate', 'compare_breakthroughs', 'verify_witness'],
        'clients': {
            'claudeCode': f'claude mcp add --transport http aimath {site_url}/mcp',
            'codexCli': f'codex mcp add aimath --url {site_url}/mcp',
            'mcpJson': {'mcpServers': {'aimath': {'url': f'{site_url}/mcp'}}},
        },
    }


def functions_data_js(site_url, plates, papers_map, llms_txt, mcp_manifest):
    """Source of functions/_data.js: one record per plate (PLATES), the paper index shared with /api/papers.json,
    every Markdown dossier by id, llms.txt and the MCP discovery card."""
    return (
        '// Auto-generated by tools/build_site.py from the research records. Do not edit by hand.\n'
        f'export const SITE_URL = {json.dumps(site_url, ensure_ascii=False)};\n'
        f'export const PLATES = {json.dumps(plates, ensure_ascii=False)};\n'
        f'export const SECTIONS = {json.dumps(SECTIONS)};\n'
        f'const fields = {json.dumps(PAPER_FIELDS)};\n'
        'export const PAPER_INDEX = { count: PLATES.length, papers: PLATES.map(p => '
        'Object.fromEntries(fields.map(k => [k, p[k]]))) };\n'
        f'export const PAPERS = {json.dumps(papers_map, ensure_ascii=False)};\n'
        f'export const LLMS_TXT = {json.dumps(llms_txt, ensure_ascii=False)};\n'
        f'export const MCP_MANIFEST = {json.dumps(mcp_manifest, ensure_ascii=False)};\n'
    )


def write_text_atomic(path, text):
    """Replace one file in place; readers see the old or the new complete file."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + '.part'
    with open(tmp, 'w', encoding='utf-8') as f:
        f.write(text)
    os.replace(tmp, path)


def main():
    ap = argparse.ArgumentParser(description='Build the production site (65 plates, APIs, MCP data) into --out.')
    ap.add_argument('--site-url', required=True, help='Canonical site URL (no trailing slash)')
    ap.add_argument('--out', default='dist',
                    help='Output directory: dist or dist-* (not dist-v2*) in the repository; absent, empty or an earlier build')
    ap.add_argument('--write-root-index', action='store_true',
                    help='Also write the exact production index.html to the repository root')
    args = ap.parse_args()

    # The v2 implementation imports this module by name; reuse the running copy when it is the script.
    sys.modules.setdefault('build_site', sys.modules[__name__])
    v2_dir = os.path.join(ROOT, 'v2')
    if v2_dir not in sys.path:
        sys.path.insert(0, v2_dir)
    import build_v2
    build_v2.build(build_v2.check_site_url(args.site_url), args.out, production=True,
                   write_root_index=args.write_root_index)


if __name__ == '__main__':
    main()
