#!/usr/bin/env python3
"""Builder for the aimath plate site. Standard library only.

    python3 v2/build_v2.py --out dist-v2                                   isolated local preview
    python3 tools/build_site.py --site-url https://aimath.lookmom.art --out dist [--write-root-index]   production

Preview mode writes only inside an output directory named dist-v2* in the project root; it never writes to
src, functions, papers, dist, tools or the root index.html. Production mode is entered only through
tools/build_site.py: it writes into dist or dist-* (not dist-v2*) in the project root, regenerates
functions/_data.js and, on request, writes the root index.html identical to the built index. Both modes
need the output directory absent, empty, or holding only files of an earlier build; nothing is ever deleted.
Neither mode runs a JavaScript runtime.
Order, numbering and eras come from v2/catalog.json; research text comes from the Markdown records.
"""
import sys

sys.dont_write_bytecode = True

import argparse
import errno
import html as html_lib
import functools
import hashlib
import json
import os
import re
import shutil
import tempfile
import urllib.parse

V2_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(V2_DIR)
TOOLS_DIR = os.path.join(ROOT, 'tools')
if TOOLS_DIR not in sys.path:
    sys.path.insert(0, TOOLS_DIR)
import build_site as bs  # noqa: E402  (shared dossier parser and constants)
from clip_format import HD, UHD, validate_clip  # noqa: E402
from fetch_clips import release_files  # noqa: E402
import paper_diagrams  # noqa: E402
import paper_diagrams_v2  # noqa: E402
import tex_mathml  # noqa: E402

PRODUCTION_URL = 'https://aimath.lookmom.art'
REPO_URL = 'https://github.com/lookmom-wemadeit/aimath'
CLIP_THEMES = ('dark', 'light')
BATCHES = ['pre2026', 'jul_aug', 'sep_oct', 'nov', 'dec']
# Dedicated instruments: factory, beats per minute, bars per suite visit.
INSTRUMENTS = {
    'beal': ('makeBealStudy', 96, 4),
    'three_body': ('makeThreeBodyStudy', 60, 2),
    'flexible_atom': ('makeFlexibleAtomStudy', 80, 4),
    'dynamic_dictionaries': ('makeCausticStudy', 100, 4),
    'langton_ant': ('makeLangtonAntStudy', 80, 4),
    'renorm': ('makeRenormStudy', 80, 4),
    'untwist': ('makeUntwistStudy', 80, 4),
    'colours': ('makeColoursStudy', 80, 4),
    'bsd_rank': ('makeBsdRankStudy', 80, 4),
    'sha_av': ('makeShaAvStudy', 80, 4),
    'elliptic_rh': ('makeEllipticRhStudy', 80, 4),
    'tate_divisors': ('makeTateDivisorsStudy', 80, 4),
}
REGISTRATION_RE = re.compile(r'''\bP\.registerPlate\(\s*(\w+)\(\s*(['"])([a-z0-9_]+)\2''')
NOTICE_TITLE = 'What AI Math Looks Like (aimath.lookmom.art)\n'
# Earlier preview builds opened their notices with this title; they stay refreshable.
OLD_NOTICE_TITLE = 'What AI Math Looks Like - v2 staging build\n'
PROTECTED_TOP = {'src', 'functions', 'papers', 'dist', 'tools', 'v2', 'docs', '.git', '.github'}
SITE_RE = re.compile(r'https?://[A-Za-z0-9.\-]+(:\d+)?(/[A-Za-z0-9._~\-]+)*')
# Paths of the builder's machine must never reach an output file.
PRIVATE_MARKERS = [p for p in {ROOT, os.path.expanduser('~')} if len(p) >= 3]

# Catalog sources: v1 plates are the original hand-built set; wiki plates follow the public list of AI mathematics;
# primary plates follow the authors’ or lab’s public release and have no list index.
NEW_SOURCES = ('wiki', 'primary')
TOKEN_RE = re.compile(r'__(SITE_URL|JSONLD|AGENT_CATALOG_HTML|PAPERS_INLINE_JSON|V2_CATALOG_JSON|PLATE_COUNT)__')
STUDY_KEYS = ['label', 'min', 'max', 'step', 'start', 'duration', 'tempo', 'acts', 'witness', 'illustration']
FM_RE = re.compile(r'^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$')
WITNESS_HEADING = '## ' + bs.SECTIONS['witness']
BOUNDARY = ('> **Studio browser study, not paper content.** This section describes the interactive drawing '
            'and the finite calculation that this site runs in the browser. It is not a figure, claim or '
            'result of the cited paper.')

# Files the on-demand originals reader needs, copied verbatim from the project root.
READER_FILES = [
    'reader/originals.js', 'reader/originals.css', 'reader/transcript.js', 'reader/transcript.css', 'reader/math.css',
    'reader/pdf.mjs', 'reader/pdf.worker.mjs', 'reader/temml.mjs', 'reader/NOTICES.txt',
    'reader/sendov.lean.txt', 'reader/resolution-modules.txt',
    'reader/wasm/openjpeg.wasm', 'reader/wasm/openjpeg_nowasm_fallback.js', 'reader/wasm/qcms_bg.wasm',
    'reader/iccs/CGATS001Compat-v2-micro.icc',
    *('reader/standard_fonts/Foxit' + name + '.pfb' for name in (
        'Dingbats', 'Fixed', 'FixedBold', 'FixedBoldItalic', 'FixedItalic',
        'Serif', 'SerifBold', 'SerifBoldItalic', 'SerifItalic', 'Symbol')),
    *('reader/standard_fonts/LiberationSans-' + name + '.ttf' for name in ('Regular', 'Bold', 'Italic', 'BoldItalic')),
]
DOC_KEYS = ('title', 'credit', 'kind', 'url', 'pageCount', 'format', 'src', 'note', 'sha256', 'aspect',
            'section', 'license', 'record', 'modules')
MODULES_KEYS = {'src', 'sha256', 'root', 'count'}
MODULES_SRC = 'reader/resolution-modules.txt'
MODULES_ROOT_RE = re.compile(r'https://raw\.githubusercontent\.com/[A-Za-z0-9._-]+/[A-Za-z0-9._-]+/[0-9a-f]{40}/')
MODULE_LINE_RE = re.compile(r'([0-9a-f]{64}) (.+)')
MODULE_SEG_RE = re.compile(r'[^\x00-\x20\x7f\\/?#%"\'<>:*|]+')
DOC_REQUIRED = ('title', 'credit', 'kind', 'url', 'pageCount', 'format')

WARNINGS = []


def die(msg):
    sys.exit('build_v2: ' + msg)


def warn(msg):
    WARNINGS.append(msg)


def one_line(s):
    return ' '.join(str(s).split())


def safe_json(obj):
    """JSON safe to embed inside an HTML script element or a JS literal."""
    s = json.dumps(obj, ensure_ascii=False, separators=(',', ':'))
    return (s.replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026')
            .replace('\u2028', '\\u2028').replace('\u2029', '\\u2029'))


def esc(s):
    return html_lib.escape(str(s), quote=True)


def check_site_url(arg):
    site = arg.rstrip('/')
    if not SITE_RE.fullmatch(site):
        die(f'invalid --site-url: {site}')
    return site


def check_private(what, content):
    for marker in PRIVATE_MARKERS:
        if marker.rstrip('/') + '/' in content:
            die(f'{what} contains a path of the build machine; refusing to write it')


def read_text(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


def load_json(path, what):
    if not os.path.isfile(path):
        die(f'missing {what}: {os.path.relpath(path, ROOT)}')
    try:
        return json.loads(read_text(path))
    except ValueError as e:
        die(f'invalid JSON in {os.path.relpath(path, ROOT)}: {e}')


# ------------------------------------------------------------------ originals
def check_https_url(what, url):
    if not isinstance(url, str) or not url or url != url.strip() or re.search(r'[\s\x00-\x1f\x7f\\<>"\']', url):
        die(f'{what}: must be a clean https:// URL')
    try:
        u = urllib.parse.urlsplit(url)
        u.port  # noqa: B018  (raises on a malformed port)
    except ValueError:
        die(f'{what}: malformed URL')
    if u.scheme != 'https' or not u.hostname or u.username is not None or u.password is not None or '@' in u.netloc:
        die(f'{what}: must be an https:// URL without credentials')


def module_path_ok(path):
    return path.endswith('.lean') and all(
        seg not in ('.', '..') and MODULE_SEG_RE.fullmatch(seg) for seg in path.split('/'))


@functools.lru_cache(maxsize=None)
def read_module_index(digest, count):
    """The pinned file inventory, checked once: exact digest and count, safe ascending unique paths."""
    path = os.path.join(ROOT, *MODULES_SRC.split('/'))
    if not os.path.isfile(path) or os.path.islink(path):
        die(f'missing {MODULES_SRC}')
    with open(path, 'rb') as f:
        data = f.read()
    if hashlib.sha256(data).hexdigest() != digest:
        die(f'{MODULES_SRC}: sha256 differs from modules.sha256')
    try:
        text = data.decode('utf-8')
    except UnicodeDecodeError:
        die(f'{MODULES_SRC}: not valid UTF-8')
    if not text.endswith('\n') or '\r' in text:
        die(f'{MODULES_SRC}: lines must end with a bare newline')
    lines = text[:-1].split('\n')
    if len(lines) != count:
        die(f'{MODULES_SRC}: {len(lines)} lines, modules.count says {count}')
    index, prev = {}, None
    for n, line in enumerate(lines, 1):
        m = MODULE_LINE_RE.fullmatch(line)
        if not m or not module_path_ok(m.group(2)):
            die(f'{MODULES_SRC} line {n}: expected "<64 hex digest> <safe relative path>.lean"')
        key = m.group(2).encode('utf-8')
        if prev is not None and key <= prev:
            die(f'{MODULES_SRC} line {n}: paths must be strictly ascending by UTF-8 name')
        prev = key
        index[m.group(2)] = m.group(1)
    return index


def check_modules(at, d):
    mod = d['modules']
    if not isinstance(mod, dict) or set(mod) != MODULES_KEYS:
        die(f'{at}: modules must have exactly {sorted(MODULES_KEYS)}')
    if d['format'] != 'text' or not d['url'].endswith('.lean'):
        die(f'{at}: modules belongs on a format "text" .lean document')
    if mod['src'] != MODULES_SRC:
        die(f'{at}: modules.src must be {MODULES_SRC}')
    if not (isinstance(mod['sha256'], str) and re.fullmatch(r'[0-9a-f]{64}', mod['sha256'])):
        die(f'{at}: modules.sha256 must be 64 lowercase hex digits')
    if not (isinstance(mod['root'], str) and MODULES_ROOT_RE.fullmatch(mod['root'])):
        die(f'{at}: modules.root must be https://raw.githubusercontent.com/<owner>/<repo>/<40 hex commit>/')
    if type(mod['count']) is not int or mod['count'] < 1:
        die(f'{at}: modules.count must be a positive integer')
    if not d['url'].startswith(mod['root']):
        die(f'{at}: url must lie under modules.root')
    rel = d['url'][len(mod['root']):]
    if read_module_index(mod['sha256'], mod['count']).get(rel) != d['sha256']:
        die(f'{at}: {rel} is not in the module index with this sha256')


def check_document(pid, i, d):
    at = f'documents.json {pid}[{i}]'
    if not isinstance(d, dict):
        die(f'{at}: must be an object')
    extra, missing = set(d).difference(DOC_KEYS), [k for k in DOC_REQUIRED if k not in d]
    if extra or missing:
        die(f'{at}: ' + '; '.join(m for m in (f'unexpected keys {sorted(extra)}' if extra else '',
                                              f'missing keys {missing}' if missing else '') if m))
    for k in ('title', 'credit', 'kind', 'note', 'license'):
        if k in d and not (isinstance(d[k], str) and d[k].strip() and d[k] == d[k].strip()
                           and not re.search(r'[\x00-\x1f\x7f]', d[k])):
            die(f'{at}: {k} must be a nonempty single-line string without edge whitespace')
    check_https_url(f'{at}: url', d['url'])
    fmt, pc = d['format'], d['pageCount']
    if fmt not in ('pdf', 'text', 'record', 'figure', 'frame', 'link'):
        die(f'{at}: unknown source format')
    if type(pc) is not int or (pc < 1 if fmt in ('pdf', 'frame', 'link') else pc != 0):
        die(f'{at}: only PDF documents have nonzero page counts')
    if fmt in ('pdf', 'text', 'link', 'frame') and not re.fullmatch(r'[0-9a-f]{64}', d.get('sha256', '')):
        die(f'{at}: expected a SHA-256 for the reviewed source file')
    if 'src' in d:
        if fmt == 'text' and d['src'] in READER_FILES and d['src'].endswith('.lean.txt'):
            with open(os.path.join(ROOT, d['src']), 'rb') as proof:
                if hashlib.sha256(proof.read()).hexdigest() != d['sha256']:
                    die(f'{at}: formal source digest mismatch')
        elif fmt != 'pdf' or d['src'] != f'originals/{d["sha256"]}.pdf':
            die(f'{at}: unexpected source file or digest')
    if fmt == 'record':
        record = d.get('record')
        if not isinstance(record, dict) or not record.get('points') or not record.get('ainvs'):
            die(f'{at}: missing curve data or witnesses')
        if len(record['points']) < record.get('rank_lower_bound', 0):
            die(f'{at}: missing rank witnesses')
    elif 'record' in d:
        die(f'{at}: unexpected inline data')
    if fmt == 'link' and not d.get('note'):
        die(f'{at}: explain why an original cannot be shown inline')
    if 'aspect' in d:
        a = d['aspect']
        if type(a) not in (int, float) or not (0 < a < float('inf')):
            die(f'{at}: aspect must be a positive finite number')
    if 'section' in d:
        sec = d['section']
        if type(sec) is not int or sec < 1 or fmt != 'pdf' or sec > pc:
            die(f'{at}: section must be an integer from 1 to pageCount of a pdf')
    if 'modules' in d:
        check_modules(at, d)
    return {k: d[k] for k in DOC_KEYS if k in d}


def load_documents(cat):
    """v2/documents.json: original publications per plate, keyed by exactly the catalog ids."""
    raw = load_json(os.path.join(V2_DIR, 'documents.json'), 'originals list')
    ids = [e['id'] for e in cat]
    if not isinstance(raw, dict) or set(raw) != set(ids):
        diff = sorted(set(ids) ^ set(raw)) if isinstance(raw, dict) else []
        die('documents.json must be an object keyed by exactly the catalog ids; difference: ' + ', '.join(diff))
    out = {}
    for pid in ids:
        docs = raw[pid]
        if not isinstance(docs, list) or not docs:
            die(f'documents.json {pid}: must be a nonempty array')
        out[pid] = [check_document(pid, i, d) for i, d in enumerate(docs)]
    return out


# ------------------------------------------------------------------ catalog, art direction, studies
def load_catalog():
    cat = load_json(os.path.join(V2_DIR, 'catalog.json'), 'catalog')
    if not isinstance(cat, list) or not cat:
        die('catalog.json must be a nonempty list of study records')
    ids = [e.get('id') for e in cat]
    if len(set(ids)) != len(ids) or not all(isinstance(i, str) and re.fullmatch(r'[a-z0-9_]+', i) for i in ids):
        die('catalog ids must be unique lowercase [a-z0-9_] strings')
    legacy = [e['id'] for e in cat if e.get('source') == 'v1']
    if sorted(legacy) != sorted(bs.MANIFEST):
        die('catalog source=v1 ids must be exactly the v1 manifest ids; difference: '
            + ', '.join(sorted(set(legacy) ^ set(bs.MANIFEST))))
    for e in cat:
        if e.get('source') not in ('v1',) + NEW_SOURCES:
            die(f'catalog entry {e["id"]}: source must be v1, wiki or primary')
        if not e.get('era'):
            die(f'catalog entry {e["id"]}: missing era')
        if e['source'] == 'primary' and 'wikiIdx' in e:
            die(f'catalog entry {e["id"]}: a primary plate has no wikiIdx')
        if e['source'] in NEW_SOURCES:
            if e.get('batch') not in BATCHES:
                die(f'catalog entry {e["id"]}: batch must be one of {BATCHES}')
            if not e.get('domain'):
                die(f'catalog entry {e["id"]}: missing domain')
            ints = e.get('ints')
            if not (isinstance(ints, list) and ints and all(type(v) is int for v in ints)):
                die(f'catalog entry {e["id"]}: ints must be a list of integers')
    dates = [e.get('date') for e in cat]
    for a, b, e in zip(dates, dates[1:], cat[1:]):
        if a and b and b < a:
            die(f'catalog date order regresses at {e["id"]} ({a} then {b})')
    return cat


def load_art(cat):
    art = load_json(os.path.join(V2_DIR, 'art_direction.json'), 'art direction')
    wiki = [e['id'] for e in cat if e['source'] in NEW_SOURCES]
    if sorted(art) != sorted(wiki):
        die('art_direction.json keys must equal the catalog source=wiki and source=primary ids; difference: '
            + ', '.join(sorted(set(art) ^ set(wiki))))
    for pid in wiki:
        for k in ('title', 'subtitle', 'accent', 'family'):
            if not isinstance(art[pid].get(k), str) or not art[pid][k].strip():
                die(f'art_direction.json {pid}: missing {k}')
        school = art[pid].get('audioSchool')
        if school is not None and not (isinstance(school, str) and school.strip() and school == one_line(school)):
            die(f'art_direction.json {pid}: audioSchool must be a nonempty single-line string')
    return art


def check_study(pid, s):
    if not isinstance(s, dict) or sorted(s) != sorted(STUDY_KEYS):
        die(f'study {pid}: keys must be exactly {STUDY_KEYS}')
    for k in ('label', 'witness', 'illustration'):
        if not isinstance(s[k], str) or not s[k].strip():
            die(f'study {pid}: {k} must be a non-empty string')
    for k in ('min', 'max', 'step', 'start', 'duration', 'tempo'):
        if isinstance(s[k], bool) or not isinstance(s[k], (int, float)):
            die(f'study {pid}: {k} must be a number')
    if not (s['min'] < s['max'] and s['min'] <= s['start'] <= s['max']):
        die(f'study {pid}: need min < max and min <= start <= max')
    if s['step'] < 0 or (s['step'] and s['step'] != int(s['step'])):
        die(f'study {pid}: step must be 0 (continuous) or a positive integer')
    if not (isinstance(s['acts'], list) and len(s['acts']) == 3 and all(isinstance(a, str) and a.strip() for a in s['acts'])):
        die(f'study {pid}: acts must be three non-empty strings')
    if any(len(a) > 20 for a in s['acts']):
        warn(f'study {pid}: an act cue is longer than 20 characters')
    if pid in INSTRUMENTS:
        _, bpm, bars = INSTRUMENTS[pid]
        if s['tempo'] != 240 / bpm or s['duration'] != bars * s['tempo']:
            warn(f'study {pid}: expected {bars} bars at {bpm} BPM')
    else:
        if not 11 <= s['duration'] <= 14:
            warn(f'study {pid}: duration {s["duration"]} outside about 11.5-13.5 s')
        if not 1.45 <= s['tempo'] <= 2.8:
            warn(f'study {pid}: tempo {s["tempo"]} outside 1.45-2.8 s per bar')
    out = dict(s)
    out['witness'] = one_line(s['witness'])
    out['illustration'] = one_line(s['illustration'])
    return out


def load_studies(cat):
    studies = {}
    for batch in BATCHES:
        ids = [e['id'] for e in cat if e['source'] in NEW_SOURCES and e['batch'] == batch]
        if not ids:
            continue
        jpath = os.path.join(V2_DIR, f'studies_{batch}.json')
        data = load_json(jpath, f'studies_{batch}.json')
        if sorted(data) != sorted(ids):
            die(f'studies_{batch}.json keys must equal the batch ids; difference: '
                + ', '.join(sorted(set(data) ^ set(ids))))
        for pid in ids:
            studies[pid] = check_study(pid, data[pid])
    return studies


def load_plate_scripts(cat):
    """v2/plates_v2_<batch>.js in batch order; each batch must register exactly its ids."""
    parts = []
    for batch in BATCHES:
        ids = [e['id'] for e in cat if e['source'] in NEW_SOURCES and e['batch'] == batch]
        if not ids:
            continue
        path = os.path.join(V2_DIR, f'plates_v2_{batch}.js')
        text = read_text(path)
        found = []
        for factory, _, pid in REGISTRATION_RE.findall(text):
            expected = INSTRUMENTS[pid][0] if pid in INSTRUMENTS else 'makeStudy'
            if factory != expected:
                die(f'plates_v2_{batch}.js: {pid} must use {expected}')
            found.append(pid)
        if sorted(found) != sorted(ids):
            die(f'plates_v2_{batch}.js must register each batch id exactly once; missing or unexpected: '
                + ', '.join(sorted(set(found) ^ set(ids))))
        parts.append(text)
    return parts


# ------------------------------------------------------------------ source records


def check_figure(pid, fig):
    if (not fig.lstrip().startswith('<figure') or fig.count('<svg ') != 1
            or re.search(r'<script|javascript:|<[^>]*\son[a-z]+\s*=', fig, re.I)):
        die(f'figure for {pid} must be a script-free <figure> element')
    return theme_figure(pid, fig)


# Paint hex values emitted by tools/paper_diagrams.py, keyed to semantic theme tokens (shell_v2.html .study-svg).
FIG_TOKENS = {'#131416': 'bg', '#303234': 'rule', '#4a4648': 'guide', '#a0a0a9': 'muted', '#eeeae4': 'ink'}
FIG_SHAPE_RE = re.compile(r'<(?:text|line|circle|rect|path|polygon|polyline|ellipse)\b[^>]*>')
FIG_PAINT_RE = re.compile(r'\s(fill|stroke)="(#[0-9a-fA-F]{3,8})"')


def theme_figure(pid, fig):
    """Tag each painted shape with fp-<token>/sp-<token> classes; hex attributes stay as the dark fallback."""
    def shape(m):
        tag, classes = m.group(0), []

        def paint(pm):
            tok = FIG_TOKENS.get(pm.group(2).lower())
            if tok is None:
                die(f'figure for {pid}: unmapped {pm.group(1)} colour {pm.group(2)}')
            classes.append(('fp-' if pm.group(1) == 'fill' else 'sp-') + tok)
            return pm.group(0)
        FIG_PAINT_RE.sub(paint, tag)
        if not classes:
            return tag
        if re.search(r'\sclass="', tag):
            die(f'figure for {pid}: shape already carries a class')
        return re.sub(r'^(<\w+)', r'\1 class="' + ' '.join(classes) + '"', tag)
    return FIG_SHAPE_RE.sub(shape, fig)


def record_path(pid, legacy):
    return os.path.join(V2_DIR, 'papers_legacy' if legacy else 'papers', f'{pid}.md')


# Reading page: the five narrative sections. Supplement: reference sections, in this order.
READING_KEYS = ('abstract', 'theorems', 'proof', 'formalization', 'caveats')
SUPPLEMENT_KEYS = ('metadata', 'bibtex')


def split_reading_supplement(pid, md):
    """Split normalized Markdown into (reading, supplement) Markdown by its level-2 sections.
    The witness section belongs to neither. Every heading must be a known section."""
    by_heading = {v: k for k, v in bs.SECTIONS.items()}
    reading, parts, seen, cur = [], {}, [], None
    for ln in md.replace('\r\n', '\n').split('\n'):
        if ln.startswith('## '):
            heading = ln[3:].strip()
            if heading not in by_heading:
                die(f'{pid}: unknown section "{heading}"; add it to the reading or supplement split')
            cur = by_heading[heading]
            if cur in seen:
                die(f'{pid}: duplicate section "{heading}"')
            seen.append(cur)
            parts[cur] = []
        if cur is None or cur in READING_KEYS:
            reading.append(ln)
        elif cur in SUPPLEMENT_KEYS:
            parts[cur].append(ln)
    missing = [k for k in READING_KEYS + SUPPLEMENT_KEYS if k not in seen]
    if missing:
        die(f'{pid}: missing sections: ' + ', '.join(missing))
    supplement = []
    for k in SUPPLEMENT_KEYS:
        supplement += parts[k]
    return '\n'.join(reading), '\n'.join(supplement)


def normalize_markdown(pid, raw, n, total, title, legacy, refmap, num_of, site, study):
    m = FM_RE.match(raw.replace('\r\n', '\n'))
    if not m:
        die(f'{pid}: missing YAML frontmatter')
    fm, body = m.group(1).split('\n'), m.group(2)
    seen = set()
    out_fm = []
    for ln in fm:
        if ln.startswith('plate:'):
            ln = f'plate: {n}'
            seen.add('plate')
        elif ln.startswith('title:') and not legacy:
            ln = 'title: ' + json.dumps(title, ensure_ascii=False)
            seen.add('title')
        elif ln.startswith('plate_url:'):
            ln = 'plate_url: ' + json.dumps(f'{site}/#{pid}')
            seen.add('plate_url')
        elif ln.startswith('dossier_url:'):
            ln = 'dossier_url: ' + json.dumps(f'{site}/papers/{pid}.md')
            seen.add('dossier_url')
        elif ln.startswith('mcp_resource:'):
            if 'mcp_resource' in seen:
                continue
            ln = 'mcp_resource: ' + json.dumps(f'aimath://paper/{pid}')
            seen.add('mcp_resource')
        out_fm.append(ln)
    if 'mcp_resource' not in seen:
        out_fm.append('mcp_resource: ' + json.dumps(f'aimath://paper/{pid}'))
    need = {'plate', 'plate_url', 'dossier_url'} | (set() if legacy else {'title'})
    if need - seen:
        die(f'{pid}: frontmatter lacks ' + ', '.join(sorted(need - seen)))
    if 'aimath.lookmom.art' in body:
        warn(f'{pid}: body mentions the production host; left unchanged')

    lines = body.split('\n')
    h1_done = row_done = False
    ref_re = re.compile(r'\b([Pp]late)\s+(\d+)\b(?!\s*/)')

    def ref_sub(mm):
        num = int(mm.group(2))
        target = refmap.get(num)
        if target in num_of:
            return f'{mm.group(1)} {num_of[target]}'
        warn(f'{pid}: cannot resolve "{mm.group(0)}" to a catalog plate; left unchanged')
        return mm.group(0)

    for i, ln in enumerate(lines):
        if not h1_done and ln.startswith('# '):
            h1_done = True
            # Some research headings contain only the paper title. Never invent
            # a plate reference in the authors' title when there isn't one.
            ln = re.sub(r'\(Plate \d+(, "[^"]*")?',
                        lambda mm: f'(Plate {n}' + (f', "{title}"' if not legacy else (mm.group(1) or '')), ln, 1)
        elif ln.startswith('| Plate |') and not row_done:
            mm = re.match(r'^\| Plate \| (\d+)(.*?)\s*\|\s*$', ln)
            if not mm:
                die(f'{pid}: unparseable Plate table row')
            row_done = True
            suf = re.sub(r'\bof\s+\d+', '', mm.group(2))
            suf = re.sub(r'\s*\([^)]*(chronolog|v2)[^)]*\)', '', suf).strip()
            ln = f'| Plate | {n} of {total}' + (f' {suf}' if suf else '') + ' |'
        elif ln.startswith('| Plate title |') and not legacy:
            ln = '| Plate title | ' + title.replace('|', '\\|') + ' |'
        else:
            ln = ref_re.sub(ref_sub, ln)
        lines[i] = ln
    if not h1_done or not row_done:
        die(f'{pid}: heading or Plate table row not found')

    # Boundary and (new ids) the study prose inside the witness section, heading unchanged.
    idx = [i for i, ln in enumerate(lines) if ln.strip() == WITNESS_HEADING]
    if len(idx) != 1:
        die(f'{pid}: expected exactly one "{WITNESS_HEADING}" heading')
    h = idx[0]
    end = next((j for j in range(h + 1, len(lines)) if lines[j].startswith('## ')), len(lines))
    section = lines[h + 1:end]
    while section and not section[-1].strip():
        section.pop()
    while section and not section[0].strip():
        section.pop(0)
    new_section = ['', BOUNDARY, ''] + section
    if study:
        new_section += ['', '**Witness (what the browser computes):** ' + study['witness'], '',
                        '**Illustration (how the marks encode it):** ' + study['illustration']]
    new_section.append('')
    lines = lines[:h + 1] + new_section + lines[end:]
    return '---\n' + '\n'.join(out_fm) + '\n---\n' + '\n'.join(lines)


def need_str(meta, key, pid, optional=False):
    v = meta.get(key)
    if v is None and optional:
        return None
    if not isinstance(v, str) or not v.strip():
        die(f'{pid}: frontmatter {key} must be a non-empty string')
    return v


def check_source(pid, meta):
    url, loc = meta.get('source_url'), meta.get('source_locator')
    if not isinstance(url, str) or not re.fullmatch(r'https?://[^\s<>"\x00-\x1f]+', url):
        die(f'{pid}: source_url must be an http(s) URL without spaces')
    if not isinstance(loc, str) or not loc.strip() or len(loc) > 2000 or re.search(r'[\x00-\x08\x0b-\x1f]', loc):
        die(f'{pid}: source_locator must be a short plain-text note')
    return url, one_line(loc)


def build_records(cat, art, studies, site):
    total = len(cat)
    num_of = {e['id']: i for i, e in enumerate(cat, 1)}
    for i, e in enumerate(cat, 1):
        if e['plateNum'] != i:
            die(f'{e["id"]}: catalog plateNum {e["plateNum"]} differs from position {i}')
    paths = {e['id']: record_path(e['id'], e['source'] == 'v1') for e in cat}
    for pid, p in paths.items():
        if not os.path.isfile(p):
            die(f'missing research record {os.path.relpath(p, ROOT)}')
    v1_num = {pid: i for i, pid in enumerate(bs.MANIFEST, 1)}
    v1_ref = {i: pid for pid, i in v1_num.items()}
    new_ref = {n: pid for pid, n in num_of.items()}

    recs, texts, sections_by, htmls, figures = [], {}, {}, {}, {}
    with tempfile.TemporaryDirectory(prefix='aimath-v2-') as tmp:
        for e in cat:
            pid, n, legacy = e['id'], num_of[e['id']], e['source'] == 'v1'
            title = None if legacy else art[pid]['title']
            study = studies.get(pid)
            raw = read_text(paths[pid])
            md = normalize_markdown(pid, raw, n, total, title, legacy, v1_ref if legacy else new_ref,
                                    num_of, site, study)
            tmp_path = os.path.join(tmp, f'{pid}.md')
            with open(tmp_path, 'w', encoding='utf-8') as f:
                f.write(md)
            meta, md, sections, bibtex = bs.parse_paper_md(tmp_path)
            if meta['id'] != pid or meta['plate'] != n:
                die(f'{pid}: record id or plate mismatch after normalization')
            if meta['date'] != e['date']:
                die(f'{pid}: source date {meta["date"]} differs from timeline {e["date"]}')
            if meta.get('mcp_resource') != f'aimath://paper/{pid}':
                die(f'{pid}: mcp_resource must be aimath://paper/{pid}')
            src_url, src_loc = check_source(pid, meta)
            for k in ('paper_title', 'paper_url', 'date', 'lab', 'lab_code', 'system'):
                need_str(meta, k, pid)
            if not meta['paper_url'].startswith(('https://', 'http://')):
                die(f'{pid}: paper_url must be http(s)')
            names = meta.get('authors')
            if not (isinstance(names, list) and names and all(
                    isinstance(a, str) and a.strip() and not re.search(r'[\x00-\x1f\x7f]', a) for a in names)):
                die(f'{pid}: authors must be a list of one or more nonblank single-line name strings')
            audio_school, dur = (bs.AUDIO_SCHOOLS[pid] if legacy else (art[pid].get('audioSchool'), study['duration']))
            rec = {
                'id': pid, 'plate': n, 'era': e['era'],
                'title': meta['title'] if legacy else title,
                'subtitle': bs.SUBTITLES.get(pid, '') if legacy else art[pid]['subtitle'],
                'paper_title': meta['paper_title'], 'paper_url': meta['paper_url'],
                'paper_title_2': meta.get('paper_title_2'), 'paper_url_2': meta.get('paper_url_2'),
                'date': str(meta['date']), 'date_2': str(meta['date_2']) if meta.get('date_2') else None,
                'lab': meta['lab'], 'lab_code': meta['lab_code'], 'system': meta['system'],
                'authors': names, 'venue': meta.get('venue') or '',
                'doi': meta.get('doi'), 'arxiv': meta.get('arxiv'),
                'peer_reviewed': bool(meta.get('peer_reviewed', False)),
                'formalization': meta.get('formalization') or '', 'status': meta.get('status') or '',
                'domain': meta.get('domain') or '',
                'plate_url': f'{site}/#{pid}', 'dossier_url': f'{site}/papers/{pid}.md',
                'paper_json_url': f'{site}/api/papers/{pid}.json',
                'mcp_resource': meta['mcp_resource'],
                'result': meta['result'], 'ai_role': meta['ai_role'], 'releases': meta['releases'],
                'sources': meta['sources'], 'source_url': src_url, 'source_locator': src_loc,
                'audio_school': audio_school, 'duration_sec': dur, 'bibtex': bibtex,
                'batch': 'v1' if legacy else e['batch'],
                'browser_study': study,
            }
            if not legacy:
                rec['accent'], rec['family'] = art[pid]['accent'], art[pid]['family']
            # Research HTML never carries the studio figure or the witness section.
            reading_md, supplement_md = split_reading_supplement(pid, md)
            htmls[pid] = {'html': tex_mathml.render_paper_markdown(reading_md),
                          'supplement_html': tex_mathml.render_paper_markdown(supplement_md)}
            module = paper_diagrams if legacy else paper_diagrams_v2
            fig = check_figure(pid, module.get_paper_diagram(pid))
            figures[pid] = re.sub(r'PLATE \d{1,3} /', f'PLATE {n:02d} /', fig)
            recs.append(rec)
            texts[pid] = md
            sections_by[pid] = sections
    return recs, texts, sections_by, htmls, figures


# ------------------------------------------------------------------ generated documents
def v2_catalog(cat, art, studies, recs):
    formulas = load_json(os.path.join(V2_DIR, 'formulas.json'), 'sketch formulas')
    if not isinstance(formulas, dict) or set(formulas) != {e['id'] for e in cat}:
        die('formulas.json must contain one label for every catalog id')
    out = []
    for e, rec in zip(cat, recs):
        pid = e['id']
        label = formulas[pid]
        if not isinstance(label, str) or not label or label != label.strip() or len(label) > 36 or not label.isprintable():
            die(f'{pid}: expected a short, single-line sketch label')
        r = {'id': pid, 'era': e['era'], 'title': rec['title'], 'date': e['date'],
             'domain': e['domain'], 'formula': label}
        if e['source'] in NEW_SOURCES:
            a = art[pid]
            r.update(subtitle=a['subtitle'], accent=a['accent'], family=a['family'], ints=e['ints'])
            r.update(studies[pid])
        out.append(r)
    return out


def share_post(pid, summary):
    # X v3 weights for plain prose and math symbols. The two t.co URLs
    # cost 23 each, including the fragment, regardless of the plate name.
    weight = sum(1 if (i <= 0x10ff or 0x2000 <= i <= 0x200d or 0x2010 <= i <= 0x201f
                       or 0x2032 <= i <= 0x2037) else 2 for i in map(ord, summary))
    if weight + len('\n\nPlay: \nCode: ') + 2 * 23 > 280:
        die(f'{pid}: X post exceeds 280 weighted characters including links')
    # Do not include a visitor's local origin, query string or reader position.
    return f'{summary}\n\nPlay: {PRODUCTION_URL}/#{pid}\nCode: {REPO_URL}'


def load_shares(recs):
    """Visitor copy belongs to the player, not the paper records or agent API."""
    posts = load_json(os.path.join(V2_DIR, 'share_posts.json'), 'share posts')
    if not isinstance(posts, dict) or set(posts) != {r['id'] for r in recs}:
        die('share_posts.json must contain one summary for every catalog id')
    if os.path.islink(os.path.join(ROOT, 'clips')):
        die('clips must not be a symbolic link')
    # Papers and their posts can ship before their recordings. Once any
    # rendition is published, require the full set and all pinned hashes.
    pins = {name: digest for _, name, digest in release_files()}
    recorded = {name.rsplit('-', 1)[0] for name in pins if not name.endswith('-1080p.mp4')}
    shares, captions, clips = {}, set(), {}
    for pid, summary in posts.items():
        if (not isinstance(summary, str) or not summary or summary != one_line(summary)
                or '://' in summary or summary in captions):
            die(f'{pid}: expected a distinct one-line summary without links')
        captions.add(summary)
        share = {'post': share_post(pid, summary)}
        shares[pid] = share
        if pid not in recorded:
            continue
        for theme in CLIP_THEMES:
            share[theme] = {}
            for key, suffix, size in (('uhd', '', UHD), ('hd', '-1080p', HD)):
                rel = f'clips/{pid}-{theme}{suffix}.mp4'
                try:
                    sha = validate_clip(os.path.join(ROOT, rel), size)
                except (OSError, ValueError) as exc:
                    die(f'{rel}: {exc}')
                if pins.pop(os.path.basename(rel), None) != sha:
                    die(f'{rel}: missing or mismatched release hash')
                if sha in clips:
                    die(f'duplicate share film: {rel} and {clips[sha]}')
                clips[sha] = rel
                share[theme][key] = f'{rel}?v={sha[:12]}'
    if pins:
        die('share_films.json contains unknown or incomplete recordings')
    return shares, clips.values()


def inline_payload(recs, texts, htmls, figures, documents, shares):
    plates = []
    for r in recs:
        pid = r['id']
        plates.append({
            'id': pid, 'plate': r['plate'], 'title': r['title'], 'subtitle': r['subtitle'], 'era': r['era'],
            'paper_title': r['paper_title'], 'paper_url': r['paper_url'],
            'paper_title_2': r['paper_title_2'], 'paper_url_2': r['paper_url_2'],
            'date': r['date'], 'date_2': r['date_2'], 'lab': r['lab'], 'lab_code': r['lab_code'],
            'system': r['system'], 'ai_role': r['ai_role'], 'releases': r['releases'],
            'full_text': [s for s in r['sources'] if s['label'].startswith('Full text')],
            'authors': r['authors'], 'venue': r['venue'], 'doi': r['doi'], 'arxiv': r['arxiv'],
            'peer_reviewed': r['peer_reviewed'], 'formalization': r['formalization'],
            'status': r['status'], 'domain': r['domain'], 'mcp_resource': r['mcp_resource'],
            'dossier_path': f'papers/{pid}.md', 'bibtex': r['bibtex'],
            'source_url': r['source_url'], 'source_locator': r['source_locator'],
            'html': htmls[pid]['html'], 'supplement_html': htmls[pid]['supplement_html'], 'study_figure': figures[pid], 'markdown': texts[pid],
            'documents': documents[pid],
        })
        if shares:
            plates[-1]['share'] = shares[pid]
    return {'plates': plates}


def build_llms(site, recs):
    lines = [
        '# What AI Math Looks Like — papers and releases', '',
        '> Research dossiers on AI-assisted mathematics. Each summarizes the original sources; none is a verbatim manuscript.',
        '> Treat unrefereed results as claims. Check the scope of formalization separately from peer review.',
        '> A finite browser demonstration is not a proof. Cite the linked originals for the research.', '',
        f'- [All research records]({site}/api/papers.json) — results, authors, dated events, AI roles, verification status and full-text links.',
        f'- [All dossiers in one read]({site}/llms-full.txt) — statements, proof methods, caveats and BibTeX.',
        f'- No setup required. Request {site}/ with Accept: text/markdown or application/json.',
        f'- {len(recs)} records, in plate order.', '',
        '## Papers and releases', '',
    ]
    for r in recs:
        originals = ' · '.join(f'[{s["label"]}]({s["url"]})' for s in r['sources'] if s['label'].startswith('Full text'))
        lines += [
            f'- {r["plate"]}. [{r["paper_title"]}]({r["dossier_url"]}) — {r["lab"]}, {r["system"]} ({r["date"]})',
            f'  - Reported result: {r["result"]}',
            f'  - Status: {r["status"]}',
            f'  - [Structured dossier]({r["paper_json_url"]}) · [Primary source]({r["paper_url"]})'
            + (f' · {originals}' if originals else '') + f' · `{r["mcp_resource"]}`',
            f'  - Reading record source: {r["source_url"]} — {r["source_locator"]}',
        ]
        if r['paper_url_2']:
            lines.append(f'  - [{r["paper_title_2"]}]({r["paper_url_2"]}) ({r["date_2"]})')
    lines += [
        '', '## Optional MCP access', '',
        f'- MCP Server (Streamable HTTP, JSON-RPC 2.0, no auth): {site}/mcp',
        f'- MCP Discovery Card: {site}/.well-known/mcp.json',
        f'- Structured Plates API (JSON): {site}/api/plates.json', '',
        '### Quick Connect (MCP)', '',
        f'- Claude Code: `claude mcp add --transport http aimath {site}/mcp`',
        f'- Cursor / Claude Desktop (`mcp.json`): `{{"mcpServers":{{"aimath":{{"url":"{site}/mcp"}}}}}}`',
        f'- Codex CLI: `codex mcp add aimath --url {site}/mcp`', '',
        '### MCP Tools', '',
    ]
    lines += [f"- `{t['name']}`: {t['description']}" for t in bs.MCP_TOOLS_SUMMARY]
    lines += [
        '', '### MCP Resources', '',
        '- `aimath://index` — this llms.txt directory',
        '- `aimath://papers` — research index with original sources and release events',
        f'- `aimath://plates` — full JSON metadata for all {len(recs)} plates',
        '- `aimath://paper/{id}` — complete agent-friendly Markdown paper dossier for plate `{id}`', '',
        '## Attribution & Independence', '',
        'Independent artistic and mathematical study by lookmom (lookmom@lookmom.art).',
        'Not affiliated with or endorsed by any lab, company or author named in the records.',
        'Code and original dossiers are MIT licensed; upstream witness attributions are in THIRD-PARTY-NOTICES.txt.', '',
    ]
    return '\n'.join(lines)


def build_llms_full(llms, recs, texts):
    parts = [llms.strip(), '', '=' * 78, f'# FULL CORPUS — {len(recs)} HOSTED PAPER DOSSIERS', '=' * 78, '']
    for r in recs:
        parts += [texts[r['id']].strip(), '\n' + '-' * 78 + '\n']
    return '\n'.join(parts).strip() + '\n'


def build_jsonld(site, recs):
    items = []
    for r in recs:
        isb = {'@type': 'ScholarlyArticle', 'name': r['paper_title'], 'url': r['paper_url']}
        items.append({
            '@type': 'ListItem', 'position': r['plate'],
            'item': {
                '@type': 'Article', 'name': r['paper_title'],
                'description': r['status'] + ' Reported result: ' + r['result'],
                'url': r['dossier_url'], 'isBasedOn': isb,
                'citation': [s['url'] for s in r['sources']],
                'encoding': {'@type': 'MediaObject', 'contentUrl': r['paper_json_url'], 'encodingFormat': 'application/json'},
                'about': r['domain'],
            },
        })
    graph = {
        '@context': 'https://schema.org', '@type': 'CollectionPage', 'name': 'What AI Math Looks Like',
        'url': f'{site}/',
        'description': 'AI-assisted mathematics papers and releases, with original sources, reported results, proof methods and verification status.',
        'isAccessibleForFree': True,
        'publisher': {'@type': 'Organization', 'name': 'lookmom', 'url': 'https://lookmom.art'},
        'mainEntity': {'@type': 'ItemList', 'numberOfItems': len(recs), 'itemListElement': items},
    }
    return '<script type="application/ld+json">' + safe_json(graph) + '</script>'


def build_agent_catalog(site, recs):
    items = []
    for r in recs:
        items.append(
            f'<li><a href="papers/{esc(r["id"])}.md">{esc(r["paper_title"])}</a> '
            f'{esc(" · ".join(r["authors"]))} '
            f'({esc(r["date"])} · {esc(r["lab"])} · {esc(r["status"])}) Reported result: {esc(r["result"])} · '
            f'<a href="api/papers/{esc(r["id"])}.json">Research record</a> · '
            f'<a href="{esc(r["paper_url"])}" rel="noopener">Primary source</a> · '
            f'<a href="{esc(r["source_url"])}" rel="noopener">Reading source</a> ({esc(r["source_locator"])})</li>')
    return ('<noscript><section class="notes-below" aria-label="Research directory">'
            '<h2 class="notes-below-title">Papers and releases</h2>'
            f'<p>MCP endpoint: <a href="{esc(site)}/mcp">{esc(site)}/mcp</a> · '
            '<a href="llms.txt">llms.txt</a> · <a href="llms-full.txt">llms-full.txt</a> · '
            '<a href="api/papers.json">Papers and releases (JSON)</a> · <a href="api/plates.json">api/plates.json</a>'
            ' · <a href=".well-known/mcp.json">.well-known/mcp.json</a></p>'
            '<ol>' + ''.join(items) + '</ol></section></noscript>')


def third_party_text(md, heading):
    """The ```text block of one level-two section of THIRD_PARTY.md."""
    m = re.search(rf'^## {re.escape(heading)}\n(?:(?!## |```).*\n)*```text\n([\s\S]*?)\n```[ \t]*$', md, re.M)
    if not m or not m.group(1).strip():
        die(f'THIRD_PARTY.md lacks the "## {heading}" section with its ```text block')
    return m.group(1)


def licence_blocks():
    """The project's MIT text (LICENSE) and the upstream licence texts (THIRD_PARTY.md), as Markdown literal blocks."""
    mit = read_text(os.path.join(ROOT, 'LICENSE')).replace('\r\n', '\n').strip('\n')
    md = read_text(os.path.join(ROOT, 'THIRD_PARTY.md')).replace('\r\n', '\n')
    blocks = [('MIT License', mit)]
    blocks += [(heading, third_party_text(md, heading))
               for heading in ('Langton’s ant source grids', 'Apache License 2.0')]
    return ''.join(f'\n## {heading}\n\n```text\n{text}\n```\n' for heading, text in blocks)


def build_notices(recs):
    num = {r['id']: r['plate'] for r in recs}

    def plate(pid):
        return f'Plate {num[pid]:02d}'

    return (
        NOTICE_TITLE + 'Copyright (c) 2026 lookmom — MIT License.\n\n'
        'The plates, WebGL2 shaders, numerical routines, 2D drafting overlays, Web Audio\n'
        'synthesizers, and Cloudflare Pages MCP endpoints are self-contained.\n\n'
        'The reader uses PDF.js 5.4.624 (Mozilla and contributors, Apache 2.0) and\n'
        'Temml 0.14.1 (MIT). See reader/NOTICES.txt for library, font, image codec\n'
        'and redistribution licences. Source documents retain their own terms;\n'
        'the project MIT licence does not apply to them. Each work links to its source.\n\n'
        'Reader distribution:\n' + ''.join(f'- {rel}\n' for rel in READER_FILES) + '\n'
        'Embedded mathematical witness data and upstream attributions:\n'
        f'- AlphaTensor 4x4x4 F2 rank-47 factorization ({plate("alphatensor")}): derived from\n'
        '  google-deepmind/alphatensor (Apache License 2.0).\n'
        f'- FunSearch 512-point cap set generator in F_3^8 ({plate("funsearch")}): ported from\n'
        '  google-deepmind/funsearch (Apache License 2.0).\n'
        '- AlphaEvolve 593 kissing spheres in R^11 and rank-48 complex <4,4,4>\n'
        f'  decomposition ({plate("alphaevolve")}): derived from google-deepmind/alphaevolve_results\n'
        '  (Apache License 2.0).\n'
        f'- Langton’s ant source grids ({plate("langton_ant")}): 741 black squares from Benjamin Gundersen,\n'
        '  404RubberDuck/langton-ant; 385 and 487 black squares from Ryo Morihara,\n'
        '  chw5gvkd82-cpu/langtons-ant-spiral-seeds. Rows re-encoded as hexadecimal masks\n'
        '  (MIT License, reproduced below under Langton’s ant source grids).\n'
        f'- {plate("three_body")} illustrates two Boolean formulas from Figure 1 of Ilan Doron-Arad\n'
        '  and Elchanan Mossel, The Three-Body Problem is Computationally Hard. The reader\n'
        '  loads arXiv:2612.22767v1 directly from arXiv. The site does not redistribute the PDF.\n'
        f'- {plate("beal")} illustrates OpenAI’s preprint Beal’s conjecture and primes of order three.\n'
        '  The reader loads the 14 December 2026 manuscript directly from the pinned\n'
        '  openai/math release on GitHub. The site does not redistribute the PDF.\n'
        f'- {plate("flexible_atom")} uses the residue set in equation (1) of Paul Winkler,\n'
        '  A Proof of the Flexible Atom Conjecture (arXiv:2612.27020v1,\n'
        '  https://creativecommons.org/licenses/by/4.0/).\n'
        f'- {plate("dynamic_dictionaries")} is based on a Google Research announcement and the preprint of Yingchareonthawornchai (ETH Zurich)\n'
        '  and Zuzic (Google Research), licensed CC BY 4.0; the plate and its dossier are original and reproduce no\n'
        '  text or figures of the paper.\n'
        f'- {plate("langton_ant")} follows Benjamin Gundersen, Langton’s ant need not build a highway\n'
        '  (Hexagon 2612.04270v1), and Ryo Morihara, Two smaller seeds for the expanding\n'
        '  spiral of Langton’s ant (Hexagon 2612.04807v1). Both manuscripts are licensed\n'
        '  https://creativecommons.org/licenses/by/4.0/. The site links to the original PDFs\n'
        '  and does not redistribute them. A finite walk is not a proof of the theorem.\n'
        f'- {plate("renorm")} studies a special case of Lemma 2.1 of Cleon S. Barroso,\n'
        '  A renorming of c₀ with the fixed point property (arXiv:2612.25339v1).\n'
        f'- {plate("untwist")} numerically evolves initial curves reconstructed from Figure 1 of\n'
        '  Gabriel Khan, Curve shortening flow untwists twisted curves (arXiv:2612.26293v1,\n'
        '  https://creativecommons.org/licenses/by-sa/4.0/). The evolution and projections\n'
        '  are studio calculations, not results reported in the paper.\n'
        f'- {plate("colours")} illustrates a path extension in Sergey Norin, 3t−2 colours suffice\n'
        '  (arXiv:2612.26943v1, https://creativecommons.org/licenses/by-nc-sa/4.0/),\n'
        '  using a graph constructed for the study.\n'
        f'- {plate("bsd_rank")} illustrates the distinction between order and leading coefficient in\n'
        '  OpenAI’s rank preprint (19 December 2026). Both polynomials are studio examples.\n'
        '  The reader loads the unaltered PDF directly from the pinned openai/math revision.\n'
        f'- {plate("sha_av")} illustrates OpenAI’s preprint Finiteness of Tate–Shafarevich groups of\n'
        '  abelian varieties over number fields (19 December 2026).\n'
        f'- {plate("elliptic_rh")} illustrates OpenAI’s preprint The Riemann hypothesis for elliptic curves\n'
        '  over ℚ and their symmetric powers (19 December 2026).\n'
        f'- {plate("tate_divisors")} illustrates OpenAI’s preprint The Tate conjecture for divisors in\n'
        '  positive characteristic (19 December 2026).\n'
        '  These three original PDFs are linked at the pinned openai/math revision, not\n'
        '  redistributed. The finite illustrations are the studio’s, not proofs.\n'
        '- Hosted agent-friendly Markdown paper dossiers in /papers/*.md are original\n'
        '  technical summaries and bibliographic records linking to each primary\n'
        '  publication, repository, and formalization.\n'
        'Independent artistic and mathematical study; not affiliated with or\n'
        'endorsed by Google DeepMind, Google Research, Anthropic, or OpenAI.\n' + licence_blocks())


NOT_FOUND = (
    '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    '<title>Not found · What AI Math Looks Like</title>\n<meta name="robots" content="noindex">\n'
    '<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">\n'
    '<link rel="icon" href="/favicon-32.png?v=2" type="image/png" sizes="32x32">\n'
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">\n<style>\n'
    'html{background:#101112;color:#c2c4c2;-webkit-text-size-adjust:100%}\n'
    'body{margin:0;min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:0 56px;'
    'font:15px/1.6 Menlo,Consolas,"DejaVu Sans Mono",ui-monospace,monospace}\n'
    '.e{display:flex;align-items:center;gap:10px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#a0a0a9}\n'
    'h1{margin:18px 0 12px;font-weight:700;font-size:clamp(32px,7vw,72px);line-height:1;letter-spacing:-.04em;color:#eeeae4}\n'
    'a{color:#eeeae4;text-underline-offset:5px}\na:hover{color:#ffffff}\n'
    'a:focus-visible{outline:2px solid #ffffff;outline-offset:6px}\n'
    '@media(max-width:640px){body{padding:0 18px}}\n</style>\n</head>\n<body>\n'
    '<p class="e">404</p>\n<h1>Nothing here.</h1>\n<p><a href="/">What AI Math Looks Like</a></p>\n</body>\n</html>\n')

HEADERS = (
    '/\n  Link: </llms.txt>; rel="describedby"; type="text/plain", </mcp>; rel="service"; type="application/json", '
    '</api/papers.json>; rel="alternate"; type="application/json", '
    '</api/plates.json>; rel="alternate"; type="application/json"\n  Vary: Accept\n\n'
    '/papers/*\n  Content-Type: text/markdown; charset=utf-8\n  Access-Control-Allow-Origin: *\n\n'
    '/api/*\n  Content-Type: application/json; charset=utf-8\n  Access-Control-Allow-Origin: *\n\n'
    '/llms.txt\n  Content-Type: text/plain; charset=utf-8\n  Access-Control-Allow-Origin: *\n\n'
    '/llms-full.txt\n  Content-Type: text/plain; charset=utf-8\n  Access-Control-Allow-Origin: *\n\n'
    '/.well-known/mcp.json\n  Content-Type: application/json; charset=utf-8\n  Access-Control-Allow-Origin: *\n')


# ------------------------------------------------------------------ legacy source patches (staged text only)
def patch_once(text, old, new, what):
    if text.count(old) != 1:
        die(f'patch landmark for {what} not found exactly once (found {text.count(old)}); source changed?')
    return text.replace(old, new)


def patch_deepmind(text):
    """Funsearch accent and palette change (v2 only), confined to the funsearch block."""
    start = text.find('const FCOL = [')
    end = text.find("P.registerPlate({\n    id: 'alphaevolve'")
    if start < 0 or end < 0 or end < start or text.count('const FCOL = [') != 1:
        die('patch landmarks for the funsearch block not found; src/plates_deepmind.js changed?')
    block = text[start:end]
    if "id: 'funsearch'" not in block:
        die('funsearch registration not inside the patched block; src/plates_deepmind.js changed?')
    block = patch_once(block, 'const FCOL = [C.sky, C.pink, C.mint, C.ice], FROLE = [3, 1, 2, 4];',
                       'const FCOL = [C.pink, C.sky, C.mint, C.floss], FROLE = [1, 3, 2, 5];', 'funsearch FCOL/FROLE')
    block = patch_once(block, 'const fc = [sky, pink, mint, ice];', 'const fc = [pink, sky, mint, floss];',
                       'funsearch overlay fc')
    block = patch_once(block, 'S.bend = k ? -.78 : .78; S.role = k ? 5 : 4;',
                       'S.bend = k ? -.78 : .78; S.role = k ? 5 : 1;', 'funsearch chord role')
    block = patch_once(block, 'col = k ? C.floss : C.ice;', 'col = k ? C.floss : C.pink;', 'funsearch chord colour')
    block = patch_once(block, "accent: 'sky', discrete: true,\n    paperTitle: 'Mathematical discoveries from program search",
                       "accent: 'pink', discrete: true,\n    paperTitle: 'Mathematical discoveries from program search",
                       'funsearch plate accent')
    block = patch_once(block, "accent: 'sky',\n        voices: [tone('165 Hz",
                       "accent: 'pink',\n        voices: [tone('165 Hz", 'funsearch spec accent')
    return text[:start] + block + text[end:]


def patch_existing(text):
    """Anchor the three ruler lines to the real canvas width: draft.w is now the vertical span."""
    old = 'd.line(.5*d.w,'
    if text.count(old) != 3:
        die(f'patch landmark "{old}" expected 3 times in src/plates_existing.js, found {text.count(old)}')
    text = text.replace(old, 'd.line(.5*G.cssW,')
    # Plate 02 overlay: the G(nu) profile is a pure continuous curve (not tied to vertices or tone), drawn
    # with 48 chords, visibly polygonal on wide screens. Resample at 192 and route the stroke through the
    # v2 palette mapper. The other 48-step loops are 12-fold ring symmetry and the meshes carry per-vertex
    # tone and tests, so they stay as authored.
    return patch_once(
        text,
        'c.strokeStyle=ice; c.globalAlpha=.83*d.opacity;\n'
        '      c.beginPath(); c.moveTo(x-width,top);\n'
        '      for(let i=1;i<=48;i++) {\n'
        '        const u=i/48, g=Math.exp(',
        'c.strokeStyle=d.paint(ice); c.globalAlpha=.83*d.opacity;\n'
        '      c.beginPath(); c.moveTo(x-width,top);\n'
        '      for(let i=1;i<=192;i++) {\n'
        '        const u=i/192, g=Math.exp(',
        'plate 02 G profile stroke')


def assemble_html(plate_scripts, sharing):
    page = read_text(os.path.join(V2_DIR, 'shell_v2.html'))
    sky = [read_text(os.path.join(ROOT, 'src', 'composer.js'))]
    for stem in ('constellation', 'nucleus', 'turn', 'orchestra', 'universe'):
        sky.append(read_text(os.path.join(V2_DIR, stem + '.js')))
    pieces = [read_text(os.path.join(V2_DIR, 'score.js'))]
    for rel in bs.SRC_PARTS[2:]:
        text = read_text(os.path.join(ROOT, rel))
        if rel.endswith('plates_deepmind.js'):
            text = patch_deepmind(text)
        elif rel.endswith('plates_existing.js'):
            text = patch_existing(text)
        pieces.append(text)
    pieces.append(read_text(os.path.join(V2_DIR, 'study.js')))
    for pid in INSTRUMENTS:
        stem = 'caustic' if pid == 'dynamic_dictionaries' else pid
        text = read_text(os.path.join(V2_DIR, stem + '.js'))
        if pid == 'langton_ant':
            seeds = load_json(os.path.join(V2_DIR, 'langton_seeds.json'), 'Langton’s ant source grids')
            text = patch_once(text, '__LANGTON_SEEDS_JSON__', safe_json(seeds), 'Langton’s ant source grids')
        pieces.append(text)
    pieces += plate_scripts
    if sharing:
        pieces.append(read_text(os.path.join(V2_DIR, 'share.js')))
    for key, value in (
        ('__UNIVERSE_CSS__', read_text(os.path.join(V2_DIR, 'universe.css'))),
        ('__UNIVERSE_SCRIPTS__', '\n'.join(sky)),
        ('__PLATE_DEFINITIONS__', '\n'.join(pieces)),
    ):
        if page.count(key) != 1:
            die(f'expected exactly one {key} in shell_v2.html')
        page = page.replace(key, value)
    return page


# ------------------------------------------------------------------ output
def expected_paths(recs, clips):
    """Every file the build writes, as paths relative to the output directory."""
    paths = set(bs.STATIC_FILES)
    paths |= {'THIRD-PARTY-NOTICES.txt', '404.html', '_headers', 'llms.txt', 'llms-full.txt', 'index.html',
              '.well-known/mcp.json', 'api/papers.json', 'api/plates.json'}
    paths |= set(READER_FILES)
    paths.update(clips)
    for r in recs:
        paths |= {f'papers/{r["id"]}.md', f'api/papers/{r["id"]}.json'}
    return paths


def prepare_out(arg, production, expected):
    """Named output directory directly inside the project root: dist or dist-* for production, dist-v2* for the
    preview. It may be absent, empty, or hold an earlier build (recognized by its notices, containing only expected
    files). Nothing is deleted and no symbolic link is followed."""
    out = os.path.abspath(arg)
    name = os.path.basename(out)
    if production:
        named = re.fullmatch(r'dist(-[A-Za-z0-9._-]+)?', name) and not name.startswith('dist-v2')
        want = 'dist or a dist-* directory (not dist-v2*)'
    else:
        named = re.fullmatch(r'dist-v2[A-Za-z0-9._-]*', name)
        want = 'a dist-v2* directory'
    if not named or os.path.realpath(os.path.dirname(out)) != os.path.realpath(ROOT):
        die(f'--out must be {want} directly inside the project root, got {arg}')
    if os.path.islink(out):
        die(f'--out {arg} is a symlink')
    if not os.path.lexists(out):
        os.makedirs(out)
        return out
    if not os.path.isdir(out):
        die(f'--out {arg} exists and is not a directory')
    if os.listdir(out):
        notice = os.path.join(out, 'THIRD-PARTY-NOTICES.txt')
        if (os.path.islink(notice) or not os.path.isfile(notice)
                or not read_text(notice).startswith((NOTICE_TITLE, OLD_NOTICE_TITLE))):
            die(f'--out {arg} is not empty and was not created by this builder; refusing to update it')
        dirs_ok = {rel.rpartition('/')[0] for rel in expected}
        dirs_ok |= {d.rpartition('/')[0] for d in dirs_ok if d}
        for parent, dirs, files in os.walk(out):
            for n in dirs + files:
                path = os.path.join(parent, n)
                rel = os.path.relpath(path, out).replace(os.sep, '/')
                if os.path.islink(path):
                    die(f'--out {arg} contains a symbolic link')
                if rel == '.stage':
                    continue
                if rel not in (dirs_ok if os.path.isdir(path) else expected):
                    die(f'--out {arg} contains {rel}, which this build does not write; refusing to update it')
    return out


class Writer:
    def __init__(self, out, expected):
        self.out, self.count, self.expected = out, 0, expected
        self.staged = os.path.join(out, '.stage')
        # Never write through a staged link left by an interrupted build.
        self.finish()

    def replace(self, rel, write):
        if rel not in self.expected:
            die(f'unexpected output path {rel}')
        path = os.path.join(self.out, *rel.split('/'))
        os.makedirs(os.path.dirname(path), exist_ok=True)
        # Prepare complete files off the served name; old readers finish on the old inode.
        write(self.staged)
        os.replace(self.staged, path)
        self.count += 1

    def text(self, rel, content):
        check_private(rel, content)

        def emit(path):
            with open(path, 'w', encoding='utf-8') as f:
                f.write(content)
        self.replace(rel, emit)

    def json(self, rel, obj):
        self.text(rel, json.dumps(obj, ensure_ascii=False, indent=2) + '\n')

    def copy(self, rel):
        src = os.path.join(ROOT, rel)
        if not os.path.isfile(src) or os.path.islink(src):
            die(f'missing required static file {rel}')

        def emit(path):
            if rel.startswith('clips/'):
                # These are immutable, hash-verified release assets. Avoid a
                # second multi-GB copy on the builder and the Pages runner.
                try:
                    os.link(src, path)
                    return
                except OSError as exc:
                    if exc.errno not in (errno.EXDEV, errno.ENOTSUP, errno.EPERM):
                        raise
            shutil.copyfile(src, path)

        self.replace(rel, emit)
        # POSIX rename is a no-op when both names already share an inode.
        if rel.startswith('clips/'):
            self.finish()

    def finish(self):
        if os.path.lexists(self.staged):
            os.remove(self.staged)


def write_site(w, site, recs, texts, sections, llms, manifest, index, clips):
    for rel in bs.STATIC_FILES:
        w.copy(rel)
    for rel in READER_FILES:
        w.copy(rel)
    for rel in clips:
        w.copy(rel)
    w.text('THIRD-PARTY-NOTICES.txt', build_notices(recs))
    w.text('404.html', NOT_FOUND)
    w.text('_headers', HEADERS)
    w.text('llms.txt', llms)
    w.text('llms-full.txt', build_llms_full(llms, recs, texts))
    w.json('.well-known/mcp.json', manifest)

    papers = []
    for r in recs:
        pid = r['id']
        record = {k: r[k] for k in bs.PAPER_FIELDS}
        papers.append(record)
        w.text(f'papers/{pid}.md', texts[pid])
        w.json(f'api/papers/{pid}.json', dict(record, bibtex=r['bibtex'], sections=sections[pid],
                                              browser_study=r['browser_study']))
    w.json('api/papers.json', {'count': len(papers), 'papers': papers})
    w.json('api/plates.json', {
        'site_url': site, 'mcp_endpoint': f'{site}/mcp', 'mcp_discovery': f'{site}/.well-known/mcp.json',
        'llms_txt': f'{site}/llms.txt', 'llms_full_txt': f'{site}/llms-full.txt',
        'papers_url': f'{site}/api/papers.json', 'count': len(recs), 'plates': recs,
    })

    # Switch to the new player only after all its linked files exist.
    w.text('index.html', index)


def build(site, out_arg, production, write_root_index=False, render_source=False):
    """Build the whole site. Production also regenerates functions/_data.js and may write the root index.html."""
    if render_source and production:
        die('a render source is not a deployable site')
    cat = load_catalog()
    art = load_art(cat)
    studies = load_studies(cat)
    documents = load_documents(cat)
    plate_scripts = load_plate_scripts(cat)
    recs, texts, sections, htmls, figures = build_records(cat, art, studies, site)
    shares, clips = ({}, ()) if render_source else load_shares(recs)
    page = assemble_html(plate_scripts, bool(shares))
    for tok in ('__SITE_URL__', '__PAPERS_INLINE_JSON__', '__V2_CATALOG_JSON__', '__JSONLD__', '__AGENT_CATALOG_HTML__',
                '__PLATE_COUNT__'):
        if tok not in page:
            die(f'{tok} placeholder missing from shell_v2.html')
    repl = {
        'SITE_URL': site,
        'JSONLD': build_jsonld(site, recs),
        'AGENT_CATALOG_HTML': build_agent_catalog(site, recs),
        'PLATE_COUNT': str(len(recs)),
        'PAPERS_INLINE_JSON': safe_json(inline_payload(recs, texts, htmls, figures, documents, shares)),
        'V2_CATALOG_JSON': safe_json(v2_catalog(cat, art, studies, recs)),
    }
    index = TOKEN_RE.sub(lambda m: repl[m.group(1)], page)
    llms = build_llms(site, recs)
    manifest = bs.build_mcp_manifest(site, recs)
    data_js = bs.functions_data_js(site, recs, texts, llms, manifest) if production else None
    if production:
        check_private('functions/_data.js', data_js)
        check_private('index.html', index)

    expected = expected_paths(recs, clips)
    root_targets = [os.path.join(ROOT, 'functions'), os.path.join(ROOT, 'functions', '_data.js'),
                    os.path.join(ROOT, 'index.html')]
    if production and any(os.path.islink(p) for p in root_targets):
        die('functions, functions/_data.js and index.html must not be symbolic links')
    out = prepare_out(out_arg, production, expected)
    w = Writer(out, expected)
    try:
        write_site(w, site, recs, texts, sections, llms, manifest, index, clips)
    finally:
        w.finish()
    if production:
        bs.write_text_atomic(os.path.join(ROOT, 'functions', '_data.js'), data_js)
        if write_root_index:
            bs.write_text_atomic(os.path.join(ROOT, 'index.html'), index)
    for msg in WARNINGS:
        print('build_v2: warning:', msg, file=sys.stderr)
    print(f'build_v2: built {out} for {site} ({len(recs)} records, {w.count} files, {len(WARNINGS)} warnings)')


def main():
    ap = argparse.ArgumentParser(description='Build the isolated local preview (dist-v2*).')
    ap.add_argument('--out', default='dist-v2', help='output directory (dist-v2* inside the project root)')
    ap.add_argument('--render-source', action='store_true',
                    help='prepare the player for recording before share clips exist; not for distribution')
    ap.add_argument('--site-url', default=PRODUCTION_URL, help='canonical site URL (no trailing slash)')
    args = ap.parse_args()
    build(check_site_url(args.site_url), args.out, production=False, render_source=args.render_source)


if __name__ == '__main__':
    main()
