#!/usr/bin/env python3
"""Assembles and builds the AI-first static + MCP Cloudflare Pages site for aimath.lookmom.art. Standard library only."""
import argparse
import html as html_lib
import json
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE_TOKEN = '__SITE_URL__'
JSONLD_TOKEN = '__JSONLD__'
AGENT_CATALOG_TOKEN = '__AGENT_CATALOG_HTML__'
PAPERS_INLINE_TOKEN = '__PAPERS_INLINE_JSON__'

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
    os.path.join('src', 'plates_deepmind.js'),
    os.path.join('src', 'plates_anthropic_dual.js'),
    os.path.join('src', 'plates_existing.js'),
]
FOOTER = "\n  P.boot();\n})();\n</script>\n</body>\n</html>\n"

NOTICES = (
    'What AI Math Looks Like (aimath.lookmom.art)\n'
    'Copyright (c) 2026 lookmom — MIT License.\n\n'
    'This site ships zero third-party JavaScript, CSS, or font libraries.\n'
    'All WebGL2 shaders, numerical routines, 2D drafting overlays, Web Audio\n'
    'synthesizers, and Cloudflare Pages MCP endpoints are self-contained.\n\n'
    'Embedded mathematical witness data and upstream attributions:\n'
    '- AlphaTensor 4x4x4 F2 rank-47 factorization (Plate 01): derived from\n'
    '  google-deepmind/alphatensor (Apache License 2.0).\n'
    '- FunSearch 512-point cap set generator in F_3^8 (Plate 02): ported from\n'
    '  google-deepmind/funsearch (Apache License 2.0).\n'
    '- AlphaEvolve 593 kissing spheres in R^11 and rank-48 complex <4,4,4>\n'
    '  decomposition (Plate 03): derived from google-deepmind/alphaevolve_results\n'
    '  (Apache License 2.0).\n'
    '- Hosted agent-friendly Markdown paper dossiers in /papers/*.md are original\n'
    '  technical summaries and bibliographic records linking to each primary\n'
    '  publication, repository, and formalization.\n'
    'Independent artistic and mathematical study; not affiliated with or\n'
    'endorsed by Google DeepMind, Anthropic, or OpenAI.\n'
)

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

# Only the research record is shared between the paper index and the visual catalog.
PAPER_FIELDS = 'id paper_title paper_title_2 date date_2 lab lab_code system authors venue domain doi arxiv peer_reviewed formalization status paper_url paper_url_2 result ai_role releases sources dossier_url paper_json_url mcp_resource'.split()

MCP_TOOLS_SUMMARY = [
    {'name': 'list_papers', 'description': 'Find research results, release timelines, AI contributions, publication status and original sources by lab, year, peer review or formalization.'},
    {'name': 'list_plates', 'description': 'List all 13 chronological AI math plates with optional lab, year, peer-review, or formalization filters.'},
    {'name': 'get_plate', 'description': 'Return structured metadata, witness summary, audio architecture, primary links, and BibTeX for one plate.'},
    {'name': 'get_paper', 'description': 'Retrieve one research dossier or section by id. Use format=json for the structured research record and sections.'},
    {'name': 'search_papers', 'description': 'Full-text ranked search across all 13 paper dossiers returning matched sections and snippets.'},
    {'name': 'compare_plates', 'description': 'Side-by-side comparison across selected plates or a specific frontier lab.'},
    {'name': 'get_citations', 'description': 'Return BibTeX, Markdown, or JSON citations for one plate or the full 13-plate corpus.'},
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


def load_papers(site_url):
    papers_dir = os.path.join(ROOT, 'papers')
    plates, papers_map, sections = [], {}, {}
    for idx, pid in enumerate(MANIFEST, 1):
        p = os.path.join(papers_dir, f'{pid}.md')
        if not os.path.isfile(p):
            sys.exit(f'build_site: missing hosted paper dossier papers/{pid}.md')
        meta, raw, sections[pid], bibtex = parse_paper_md(p)
        if meta['id'] != pid or meta['plate'] != idx:
            sys.exit(f'build_site: dossier id or sequence mismatch in {p}')
        audio_school, dur = AUDIO_SCHOOLS[pid]
        rec = {
            'id': pid,
            'plate': int(meta.get('plate') or idx),
            'title': meta['title'],
            'subtitle': SUBTITLES.get(pid, ''),
            'paper_title': meta['paper_title'],
            'paper_url': meta['paper_url'],
            'paper_title_2': meta.get('paper_title_2'),
            'paper_url_2': meta.get('paper_url_2'),
            'date': str(meta['date']),
            'date_2': str(meta['date_2']) if meta.get('date_2') else None,
            'lab': meta['lab'],
            'lab_code': meta['lab_code'],
            'system': meta['system'],
            'authors': meta.get('authors') or [],
            'venue': meta.get('venue') or '',
            'doi': meta.get('doi'),
            'arxiv': meta.get('arxiv'),
            'peer_reviewed': bool(meta.get('peer_reviewed', False)),
            'formalization': meta.get('formalization') or '',
            'status': meta.get('status') or '',
            'domain': meta.get('domain') or '',
            'plate_url': f'{site_url}/#{pid}',
            'dossier_url': f'{site_url}/papers/{pid}.md',
            'mcp_resource': f'aimath://paper/{pid}',
            'result': meta['result'],
            'ai_role': meta['ai_role'],
            'releases': meta['releases'],
            'sources': meta['sources'],
            'paper_json_url': f'{site_url}/api/papers/{pid}.json',
            'audio_school': audio_school,
            'duration_sec': dur,
            'bibtex': bibtex,
        }
        plates.append(rec)
        # Normalize site URLs inside dossier when building for a custom --site-url
        papers_map[pid] = raw.replace('https://aimath.lookmom.art', site_url)
    return plates, papers_map, sections


def build_llms_txt(site_url, plates):
    lines = [
        '# What AI Math Looks Like — papers and releases',
        '',
        '> Research dossiers on AI-assisted mathematics. Each summarizes the original sources; none is a verbatim manuscript.',
        '> Treat unrefereed results as claims. Check the scope of formalization separately from peer review.',
        '> A finite browser demonstration is not a proof. Cite the linked originals for the research.',
        '',
        f'- [All research records]({site_url}/api/papers.json) — results, authors, dated events, AI roles, verification status and full-text links.',
        f'- [All dossiers in one read]({site_url}/llms-full.txt) — statements, proof methods, caveats and BibTeX.',
        f'- No setup required. Request {site_url}/ with Accept: text/markdown or application/json.',
        '',
        '## Papers and releases',
        '',
    ]
    for pl in plates:
        originals = ' · '.join(f'[{s["label"]}]({s["url"]})' for s in pl['sources'] if s['label'].startswith('Full text'))
        lines += [
            f'- [{pl["paper_title"]}]({pl["dossier_url"]}) — {pl["lab"]}, {pl["system"]} ({pl["date"]})',
            f'  - Reported result: {pl["result"]}',
            f'  - Status: {pl["status"]}',
            f'  - [Structured dossier]({pl["paper_json_url"]}) · [Primary source]({pl["paper_url"]}) · {originals} · `{pl["mcp_resource"]}`',
        ]
        if pl['paper_url_2']:
            lines.append(f'  - [{pl["paper_title_2"]}]({pl["paper_url_2"]}) ({pl["date_2"]})')
    lines += [
        '',
        '## Optional MCP access',
        '',
        f'- MCP Server (Streamable HTTP, JSON-RPC 2.0, no auth): {site_url}/mcp',
        f'- MCP Discovery Card: {site_url}/.well-known/mcp.json',
        f'- Structured Plates API (JSON): {site_url}/api/plates.json',
        '',
        '### Quick Connect (MCP)',
        '',
        f'- Claude Code: `claude mcp add --transport http aimath {site_url}/mcp`',
        f'- Cursor / Claude Desktop (`mcp.json`): `{{"mcpServers":{{"aimath":{{"url":"{site_url}/mcp"}}}}}}`',
        f'- Codex CLI: `codex mcp add aimath --url {site_url}/mcp`',
        '',
        '### MCP Tools',
        '',
    ]
    for t in MCP_TOOLS_SUMMARY:
        lines.append(f"- `{t['name']}`: {t['description']}")
    lines += [
        '',
        '### MCP Resources',
        '',
        '- `aimath://index` — this llms.txt directory',
        '- `aimath://papers` — research index with original sources and release events',
        '- `aimath://plates` — full JSON metadata for all 13 plates',
        '- `aimath://paper/{id}` — complete agent-friendly Markdown paper dossier for plate `{id}`',
        '',
        '## Attribution & Independence',
        '',
        'Independent artistic and mathematical study by lookmom (lookmom@lookmom.art).',
        'Not affiliated with or endorsed by Google DeepMind, Anthropic, or OpenAI.',
        'Code and original dossiers are MIT licensed; upstream witness attributions are in THIRD-PARTY-NOTICES.txt.',
        '',
    ]
    return '\n'.join(lines)


def build_llms_full_txt(llms_txt, plates, papers_map):
    parts = [llms_txt.strip(), '', '=' * 78, '# FULL CORPUS — THIRTEEN HOSTED PAPER DOSSIERS', '=' * 78, '']
    for pl in plates:
        parts.append(papers_map[pl['id']].strip())
        parts.append('\n' + '-' * 78 + '\n')
    return '\n'.join(parts).strip() + '\n'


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


def build_jsonld(site_url, plates):
    graph = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        'name': 'What AI Math Looks Like',
        'url': f'{site_url}/',
        'description': 'AI-assisted mathematics papers and releases, with original sources, reported results, proof methods and verification status.',
        'isAccessibleForFree': True,
        'publisher': {'@type': 'Organization', 'name': 'lookmom', 'url': 'https://lookmom.art'},
        'mainEntity': {
            '@type': 'ItemList',
            'numberOfItems': len(plates),
            'itemListElement': [
                {
                    '@type': 'ListItem',
                    'position': pl['plate'],
                    'item': {
                        '@type': 'Article',
                        'name': pl['paper_title'],
                        'description': pl['status'] + ' Reported result: ' + pl['result'],
                        'url': pl['dossier_url'],
                        'isBasedOn': {
                            '@type': 'ScholarlyArticle', 'name': pl['paper_title'],
                            'url': pl['paper_url'],
                            'author': [{'@type': 'Organization' if a == 'OpenAI' else 'Person', 'name': a}
                                       for a in pl['authors'] if not pl['paper_title_2']],
                        },
                        'citation': [s['url'] for s in pl['sources']],
                        'encoding': {'@type': 'MediaObject', 'contentUrl': pl['paper_json_url'],
                                     'encodingFormat': 'application/json'},
                        'about': pl['domain'],
                    },
                }
                for pl in plates
            ],
        },
    }
    raw = json.dumps(graph, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    return f'<script type="application/ld+json">{raw}</script>'


def build_static_agent_catalog(site_url, plates):
    items = []
    for pl in plates:
        e = html_lib.escape
        items.append(
            f'<li><a href="papers/{e(pl["id"])}.md">{e(pl["paper_title"])}</a> '
            f'({e(pl["date"])} · {e(pl["lab"])} · {e(pl["status"])}) '
            f'Reported result: {e(pl["result"])} · '
            f'<a href="api/papers/{e(pl["id"])}.json">Research record</a> · '
            f'<a href="{e(pl["paper_url"])}" rel="noopener">Primary source</a></li>'
        )
    return (
        '<noscript><section class="notes-below" aria-label="Research directory">'
        '<h2 class="notes-below-title">Papers and releases</h2>'
        f'<p>MCP endpoint: <a href="{html_lib.escape(site_url)}/mcp">{html_lib.escape(site_url)}/mcp</a> · '
        '<a href="llms.txt">llms.txt</a> · <a href="llms-full.txt">llms-full.txt</a> · '
        '<a href="api/papers.json">Papers and releases (JSON)</a> · '
        '<a href="api/plates.json">api/plates.json</a> · <a href=".well-known/mcp.json">.well-known/mcp.json</a></p>'
        '<ol>' + ''.join(items) + '</ol></section></noscript>'
    )


def build_inline_papers_js(plates, papers_map):
    payload = {
        'plates': [
            {
                'id': pl['id'],
                'plate': pl['plate'],
                'title': pl['title'],
                'paper_title': pl['paper_title'],
                'paper_url': pl['paper_url'],
                'paper_title_2': pl['paper_title_2'],
                'paper_url_2': pl['paper_url_2'],
                'date': pl['date'],
                'date_2': pl['date_2'],
                'lab': pl['lab'],
                'lab_code': pl['lab_code'],
                'system': pl['system'],
                'ai_role': pl['ai_role'],
                'releases': pl['releases'],
                'full_text': [s for s in pl['sources'] if s['label'].startswith('Full text')],
                'authors': pl['authors'],
                'venue': pl['venue'],
                'doi': pl['doi'],
                'arxiv': pl['arxiv'],
                'peer_reviewed': pl['peer_reviewed'],
                'formalization': pl['formalization'],
                'status': pl['status'],
                'domain': pl['domain'],
                'mcp_resource': pl['mcp_resource'],
                'dossier_path': f'papers/{pl["id"]}.md',
                'bibtex': pl['bibtex'],
                'markdown': papers_map[pl['id']],
            }
            for pl in plates
        ]
    }
    return json.dumps(payload, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')


def write_functions_data(site_url, plates, papers_map, llms_txt, mcp_manifest):
    fn_dir = os.path.join(ROOT, 'functions')
    os.makedirs(fn_dir, exist_ok=True)
    js = (
        '// Auto-generated by tools/build_site.py from papers/*.md. Do not edit by hand.\n'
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
    with open(os.path.join(fn_dir, '_data.js'), 'w', encoding='utf-8') as f:
        f.write(js)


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

    plates, papers_map, sections = load_papers(site_url)
    llms_txt = build_llms_txt(site_url, plates) if plates else ''
    llms_full_txt = build_llms_full_txt(llms_txt, plates, papers_map) if plates else ''
    mcp_manifest = build_mcp_manifest(site_url, plates) if plates else {}

    if all(os.path.isfile(os.path.join(ROOT, rel)) for rel in SRC_PARTS):
        raw_html = assemble_html()
        if plates:
            raw_html = (
                raw_html
                .replace(JSONLD_TOKEN, build_jsonld(SITE_TOKEN, plates))
                .replace(AGENT_CATALOG_TOKEN, build_static_agent_catalog(SITE_TOKEN, plates))
                .replace(PAPERS_INLINE_TOKEN, build_inline_papers_js(plates, papers_map))
            )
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

    html_out = raw_html.replace(SITE_TOKEN, site_url)
    with open(os.path.join(out_dir, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html_out)

    for rel in STATIC_FILES:
        src = os.path.join(ROOT, rel)
        if not os.path.isfile(src):
            sys.exit(f'build_site: missing required file {rel}')
        shutil.copyfile(src, os.path.join(out_dir, rel))

    with open(os.path.join(out_dir, 'THIRD-PARTY-NOTICES.txt'), 'w', encoding='utf-8') as f:
        f.write(NOTICES)

    not_found_html = (
        '<!doctype html>\n'
        '<html lang="en">\n'
        '<head>\n'
        '<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '<title>Not found · What AI Math Looks Like</title>\n'
        '<meta name="robots" content="noindex">\n'
        '<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">\n'
        '<link rel="icon" href="/favicon-32.png?v=2" type="image/png" sizes="32x32">\n'
        '<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">\n'
        '<style>\n'
        'html{background:#101112;color:#c2c4c2;-webkit-text-size-adjust:100%}\n'
        'body{margin:0;min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:0 56px;font:15px/1.6 Menlo,Consolas,"DejaVu Sans Mono",ui-monospace,monospace}\n'
        '.e{display:flex;align-items:center;gap:10px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#a0a0a9}\n'
        'h1{margin:18px 0 12px;font-weight:700;font-size:clamp(32px,7vw,72px);line-height:1;letter-spacing:-.04em;color:#eeeae4}\n'
        'a{color:#eeeae4;text-underline-offset:5px}\n'
        'a:hover{color:#ffffff}\n'
        'a:focus-visible{outline:2px solid #ffffff;outline-offset:6px}\n'
        '@media(max-width:640px){body{padding:0 18px}}\n'
        '</style>\n'
        '</head>\n'
        '<body>\n'
        '<p class="e">404</p>\n'
        '<h1>Nothing here.</h1>\n'
        '<p><a href="/">What AI Math Looks Like</a></p>\n'
        '</body>\n'
        '</html>\n'
    )
    with open(os.path.join(out_dir, '404.html'), 'w', encoding='utf-8') as f:
        f.write(not_found_html)

    file_count = len(STATIC_FILES) + 3
    if plates:
        os.makedirs(os.path.join(out_dir, 'papers'), exist_ok=True)
        api_dir = os.path.join(out_dir, 'api')
        os.makedirs(os.path.join(api_dir, 'papers'), exist_ok=True)
        os.makedirs(os.path.join(out_dir, '.well-known'), exist_ok=True)

        def write_json(name, obj):
            with open(os.path.join(api_dir, name), 'w', encoding='utf-8') as f:
                json.dump(obj, f, ensure_ascii=False, indent=2)
                f.write('\n')

        papers = []
        for pl in plates:
            record = {k: pl[k] for k in PAPER_FIELDS}
            papers.append(record)
            write_json(f'papers/{pl["id"]}.json', dict(record, bibtex=pl['bibtex'], sections=sections[pl['id']]))
            with open(os.path.join(out_dir, 'papers', f"{pl['id']}.md"), 'w', encoding='utf-8') as f:
                f.write(papers_map[pl['id']])
            file_count += 2
        write_json('papers.json', {'count': len(papers), 'papers': papers})

        api_payload = {
            'site_url': site_url,
            'mcp_endpoint': f'{site_url}/mcp',
            'mcp_discovery': f'{site_url}/.well-known/mcp.json',
            'llms_txt': f'{site_url}/llms.txt',
            'llms_full_txt': f'{site_url}/llms-full.txt',
            'papers_url': f'{site_url}/api/papers.json',
            'count': len(plates),
            'plates': plates,
        }
        write_json('plates.json', api_payload)

        with open(os.path.join(out_dir, 'llms.txt'), 'w', encoding='utf-8') as f:
            f.write(llms_txt)
        with open(os.path.join(out_dir, 'llms-full.txt'), 'w', encoding='utf-8') as f:
            f.write(llms_full_txt)
        with open(os.path.join(out_dir, '.well-known', 'mcp.json'), 'w', encoding='utf-8') as f:
            json.dump(mcp_manifest, f, ensure_ascii=False, indent=2)
            f.write('\n')

        headers_txt = (
            '/\n'
            '  Link: </llms.txt>; rel="describedby"; type="text/plain", </mcp>; rel="service"; type="application/json", </api/papers.json>; rel="alternate"; type="application/json", </api/plates.json>; rel="alternate"; type="application/json"\n'
            '  Vary: Accept\n\n'
            '/papers/*\n'
            '  Content-Type: text/markdown; charset=utf-8\n'
            '  Access-Control-Allow-Origin: *\n\n'
            '/api/*\n'
            '  Content-Type: application/json; charset=utf-8\n'
            '  Access-Control-Allow-Origin: *\n\n'
            '/llms.txt\n'
            '  Content-Type: text/plain; charset=utf-8\n'
            '  Access-Control-Allow-Origin: *\n\n'
            '/llms-full.txt\n'
            '  Content-Type: text/plain; charset=utf-8\n'
            '  Access-Control-Allow-Origin: *\n\n'
            '/.well-known/mcp.json\n'
            '  Content-Type: application/json; charset=utf-8\n'
            '  Access-Control-Allow-Origin: *\n'
        )
        with open(os.path.join(out_dir, '_headers'), 'w', encoding='utf-8') as f:
            f.write(headers_txt)

        write_functions_data(site_url, plates, papers_map, llms_txt, mcp_manifest)
        file_count += 6

    print(f'build_site: built {out_dir} for {site_url} ({file_count} files)')


if __name__ == '__main__':
    main()
