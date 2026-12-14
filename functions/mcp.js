// Stateless Streamable HTTP MCP server for aimath.lookmom.art (Cloudflare Pages Function, no dependencies).
import { SITE_URL, PLATES, PAPERS, PAPER_INDEX, SECTIONS, LLMS_TXT } from './_data.js';

const SERVER_INFO = { name: 'aimath-lookmom', version: '1.0.0' };
const PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const ENDPOINT = SITE_URL + '/mcp';
const ALLOW = 'POST, GET, OPTIONS, DELETE';
const COUNT = PLATES.length;
const YEARS = (() => {
  const ys = PLATES.flatMap((p) => [p.date, p.date_2, ...p.releases.map((r) => r.date)]).filter(Boolean).map((d) => String(d).slice(0, 4));
  return ys.length ? `${ys.reduce((a, b) => (a < b ? a : b))}–${ys.reduce((a, b) => (a > b ? a : b))}` : '';
})();

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': ALLOW,
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version',
  'Access-Control-Expose-Headers': 'MCP-Protocol-Version',
  'Access-Control-Max-Age': '86400',
};

const INSTRUCTIONS =
  `aimath.lookmom.art (What AI Math Looks Like) is a research index of ${COUNT} AI-assisted mathematics results (${YEARS}), in chronological order; each plate is an illustration of one of them, with a separate browser study written for this site. ` +
  'Start with list_papers (or resource aimath://papers): it gives each real paper title, dated release events, one-line result, AI role and primary sources (including original full text). ' +
  'Treat results as reported claims, not conclusions of the illustrations or of the browser study. Cite original manuscripts, not the site\'s dossiers, and distinguish dates of publication, revisions and proof releases. ' +
  'Each paper has JSON (get_paper with format "json", or /api/papers/{id}.json) and a Markdown dossier (get_paper) with sections: ' +
  Object.keys(SECTIONS).join(', ') + '. ' +
  'Tools: list_papers and list_plates (filter by lab/year/peer_reviewed/formalized), get_paper, get_plate, search_papers (ranked full-text over results, releases, sources and dossiers), ' +
  'compare_plates (side-by-side), get_citations (bibtex/markdown/json). Resources: aimath://papers, aimath://index, aimath://plates, aimath://paper/{id}. ' +
  'Prompts: brief_plate, compare_breakthroughs, verify_witness. Check each paper\'s peer_reviewed and formalization fields and caveats section before treating a result as established.';

// ---------- helpers ----------
function json(body, status = 200, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS, ...extra },
  });
}
const rpcResult = (id, result) => ({ jsonrpc: '2.0', id, result });
const rpcError = (id, code, message, data) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message, ...(data !== undefined ? { data } : {}) } });

class RpcError extends Error {
  constructor(code, message, data) { super(message); this.code = code; this.data = data; }
}
class ToolError extends Error {}

function findPlate(args) {
  if (args && args.id !== undefined && args.id !== null && args.id !== '') {
    const id = String(args.id).trim().toLowerCase();
    const p = PLATES.find((x) => x.id === id || String(x.plate) === id);
    if (!p) throw new ToolError(`Unknown plate id "${args.id}". Valid ids: ${PLATES.map((x) => x.id).join(', ')}.`);
    return p;
  }
  if (args && args.plate !== undefined && args.plate !== null && args.plate !== '') {
    const n = Number(args.plate);
    const p = Number.isInteger(n) ? PLATES.find((x) => x.plate === n) : null;
    if (!p) throw new ToolError(`Unknown plate number "${args.plate}". Valid plate numbers are 1..${PLATES.length}.`);
    return p;
  }
  throw new ToolError(`Provide "id" (e.g. "${PLATES[0].id}") or "plate" (1..${COUNT}).`);
}

function isFormalized(p) {
  return !!p.formalization && !/^\s*(none|no\b|not\b|n\/a)/i.test(p.formalization);
}

function filterPlates(args, records = PLATES) {
  let out = records;
  if (args.lab) {
    const l = String(args.lab).toLowerCase();
    out = out.filter((p) => p.lab_code.toLowerCase().includes(l) || p.lab.toLowerCase().includes(l));
  }
  if (args.year !== undefined && args.year !== null && args.year !== '') {
    const year = String(args.year);
    out = out.filter((p) => p.releases.some((r) => r.date.slice(0, 4) === year));
  }
  if (typeof args.peer_reviewed === 'boolean') out = out.filter((p) => p.peer_reviewed === args.peer_reviewed);
  if (typeof args.formalized === 'boolean') out = out.filter((p) => isFormalized(p) === args.formalized);
  return out;
}

const summary = (p) => ({
  id: p.id, plate: p.plate, title: p.title, paper_title: p.paper_title, date: p.date, lab: p.lab, lab_code: p.lab_code, system: p.system,
  result: p.result, ai_role: p.ai_role, domain: p.domain, status: p.status, peer_reviewed: p.peer_reviewed, formalization: p.formalization,
  paper_url: p.paper_url, plate_url: p.plate_url, dossier_url: p.dossier_url, paper_json_url: p.paper_json_url, mcp_resource: p.mcp_resource,
});

// Splits a dossier into { frontmatter, sections: [{ heading, body }] } on H2 headings.
function parseDossier(md) {
  let front = '';
  let rest = md;
  const m = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(md);
  if (m) { front = m[0]; rest = md.slice(m[0].length); }
  const sections = [];
  let cur = null;
  let inFence = false;
  for (const line of rest.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    const h = !inFence && /^##\s+(.+?)\s*$/.exec(line);
    if (h) { cur = { heading: h[1], lines: [] }; sections.push(cur); continue; }
    if (cur) cur.lines.push(line);
  }
  return { front, sections: sections.map((s) => ({ heading: s.heading, body: s.lines.join('\n').trim() })) };
}
const parsed = {};
function dossier(id) {
  return (parsed[id] ||= parseDossier(PAPERS[id] || ''));
}

const RECORDS = new Map(PAPER_INDEX.papers.map((r) => [r.id, r]));
const record = (p) => RECORDS.get(p.id);

// Single-paper JSON: index record + bibtex + section bodies (from the already-parsed dossier), optionally one section only.
function paperJson(p, only) {
  const d = dossier(p.id);
  const sections = {};
  for (const [key, heading] of Object.entries(SECTIONS)) {
    if (!only || key === only) sections[key] = d.sections.find((s) => s.heading === heading).body;
  }
  return { ...record(p), bibtex: p.bibtex, browser_study: p.browser_study ?? null, sections };
}

// The dossier already contains AI attribution, dated events and all source links.
function evidence(p) {
  return p.paper_title + ' — ' + p.status + '\nSource: ' + p.paper_url;
}

const text = (t, structured) => ({ content: [{ type: 'text', text: t }], ...(structured !== undefined ? { structuredContent: structured } : {}) });
const jsonText = (o) => JSON.stringify(o, null, 2);

// ---------- tools ----------
const plateRef = {
  id: { type: 'string', description: 'Plate id, e.g. "alphatensor", "kakeya".' },
  plate: { type: 'integer', minimum: 1, maximum: COUNT, description: `Chronological plate number 1..${COUNT} (alternative to id).` },
};

const filters = {
  type: 'object',
  properties: {
    lab: { type: 'string', description: 'Lab name or code, e.g. deepmind, openai, anthropic.' },
    year: { type: ['integer', 'string'], description: 'Year of any recorded release event, including revisions.' },
    peer_reviewed: { type: 'boolean' },
    formalized: { type: 'boolean', description: 'Some formalization is reported; read formalization for coverage and exceptions.' },
  },
};

const TOOLS = [
  {
    name: 'list_papers',
    description: 'Start here for papers and releases: titles, claims, AI roles, dated events, verification status and links to the original texts. Filter by lab, year, peer review or formalization.',
    inputSchema: filters,
    annotations: { readOnlyHint: true },
    run(args) {
      const papers = filterPlates(args, PAPER_INDEX.papers);
      const out = { count: papers.length, papers };
      return text(jsonText(out), out);
    },
  },
  {
    name: 'list_plates',
    description: 'List the chronological visual plates and corresponding research, with optional filters.',
    inputSchema: filters,
    annotations: { readOnlyHint: true },
    run(args) {
      const plates = filterPlates(args).map(summary);
      const out = { count: plates.length, plates };
      return text(jsonText(out), out);
    },
  },
  {
    name: 'get_plate',
    description: 'Get the full structured record of one plate (sources, authors, venue, status, formalization, URLs, BibTeX, browser study).',
    inputSchema: { type: 'object', properties: plateRef },
    annotations: { readOnlyHint: true },
    run(args) {
      const p = findPlate(args);
      return text(jsonText(p), p);
    },
  },
  {
    name: 'get_paper',
    description: 'Get the agent-friendly Markdown dossier of a paper, whole or one section; format "json" returns the paper record with bibtex, browser_study (null where the plate has none) and section bodies instead.',
    inputSchema: {
      type: 'object',
      properties: {
        ...plateRef,
        section: {
          type: 'string',
          enum: ['full', ...Object.keys(SECTIONS)],
          description: 'full (default) | metadata | abstract | theorems | proof | formalization | witness | caveats | bibtex',
        },
        format: { type: 'string', enum: ['markdown', 'json'], default: 'markdown', description: 'json: same record as /api/papers/{id}.json (with only the requested section when section is not full).' },
      },
    },
    annotations: { readOnlyHint: true },
    run(args) {
      const p = findPlate(args);
      const md = PAPERS[p.id];
      if (!md) throw new ToolError(`No dossier available for "${p.id}".`);
      const sec = args.section ? String(args.section).toLowerCase() : 'full';
      const fmt = args.format ? String(args.format).toLowerCase() : 'markdown';
      if (fmt !== 'markdown' && fmt !== 'json') throw new ToolError('Unknown format. Use markdown or json.');
      if (sec !== 'full' && !Object.hasOwn(SECTIONS, sec)) throw new ToolError(`Unknown section "${args.section}". Use one of: full, ${Object.keys(SECTIONS).join(', ')}.`);
      if (fmt === 'json') {
        const o = paperJson(p, sec === 'full' ? null : sec);
        return text(jsonText(o), o);
      }
      if (sec === 'full') return text(md);
      const heading = SECTIONS[sec];
      const d = dossier(p.id);
      const s = d.sections.find((x) => x.heading === heading);
      if (!s) throw new ToolError(`Section "${heading}" not found in dossier "${p.id}".`);
      const body = `## ${s.heading}\n\n${s.body}\n`;
      return text(sec === 'metadata' ? d.front + '\n' + body : body);
    },
  },
  {
    name: 'search_papers',
    description: 'Search papers and releases. Exact titles and ids come first, then coverage of distinct query terms and relevance of matching sections.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Whitespace-separated terms; all terms need not co-occur, more matches rank higher.' },
        limit: { type: 'integer', minimum: 1, maximum: COUNT, default: 5 },
        lab: { type: 'string', description: 'Restrict to a lab name or code.' },
      },
      required: ['query'],
    },
    annotations: { readOnlyHint: true },
    run(args) {
      const normalize = (value) => value.toLowerCase().replace(/[’‘]/g, "'").trim();
      const query = normalize(String(args.query || ''));
      const terms = [...new Set(query.split(/[\s,;]+/).filter(Boolean))];
      if (!terms.length) throw new ToolError('"query" must contain at least one term.');
      const limit = Math.min(Math.max(parseInt(args.limit, 10) || 5, 1), PLATES.length);
      const results = [];
      for (const p of filterPlates({ lab: args.lab })) {
        const d = dossier(p.id);
        const units = [
          { heading: 'Result', body: p.result + '\n' + p.ai_role },
          { heading: 'Releases', body: p.releases.map((r) => r.date + ': ' + r.event).join('\n') },
          { heading: 'Frontmatter', body: d.front },
          ...d.sections,
        ];
        const matched = [];
        const title = normalize(p.paper_title), companion = normalize(p.paper_title_2 || '');
        const exact = query === p.id || query === title || query === companion;
        const seen = new Set();
        let score = 0;
        const titleHay = [p.id, title, companion, normalize(p.title), normalize(p.system), normalize(p.domain)].join(' ');
        for (const term of terms) {
          if (titleHay.includes(term)) { score += 10; seen.add(term); }
        }
        for (const u of units) {
          const lines = u.body.split('\n');
          let secScore = 0;
          const snippets = [];
          for (const line of lines) {
            const low = normalize(line);
            let ls = 0;
            for (const t of terms) {
              if (low.includes(t)) { ls++; seen.add(t); }
            }
            if (!ls) continue;
            secScore += ls + (u.heading === 'Abstract & Main Result' || u.heading === 'Result' ? 0.5 * ls : 0);
            if (snippets.length < 2) snippets.push(snippet(line, terms));
          }
          if (secScore > 0) { matched.push({ section: u.heading, score: secScore, snippets }); score += secScore; }
        }
        if (!matched.length && score === 0) continue;
        matched.sort((a, b) => b.score - a.score);
        results.push({
          id: p.id, plate: p.plate, title: p.title, paper_title: p.paper_title, date: p.date, lab_code: p.lab_code, result: p.result,
          exact_match: exact, status: p.status, peer_reviewed: p.peer_reviewed,
          dossier_url: p.dossier_url, paper_json_url: p.paper_json_url,
          score: Math.round(score * 10) / 10, terms_matched: [...seen], best_section: matched[0] ? matched[0].section : null,
          matches: matched.slice(0, 3).map((m) => ({ section: m.section, snippets: m.snippets })),
        });
      }
      results.sort((a, b) => b.exact_match - a.exact_match || b.terms_matched.length - a.terms_matched.length ||
        b.score - a.score || a.plate - b.plate);
      const top = results.slice(0, limit);
      const out = { query: args.query, total_matches: results.length, results: top };
      return text(jsonText(out), out);
    },
  },
  {
    name: 'compare_plates',
    description: 'Side-by-side comparison of dates, labs, systems, peer-review and formalization status, domains and primary URLs for selected plates (by ids, or by lab; default all).',
    inputSchema: {
      type: 'object',
      properties: {
        ids: { type: 'array', items: { type: 'string' }, description: 'Plate ids to compare.' },
        lab: { type: 'string', description: 'Compare every plate of this lab (name or code).' },
      },
    },
    annotations: { readOnlyHint: true },
    run(args) {
      const plates = resolveSet(args);
      const rows = plates.map((p) => ({
        id: p.id, plate: p.plate, date: p.date, date_2: p.date_2, lab: p.lab, system: p.system, domain: p.domain,
        paper_title: p.paper_title, result: p.result, ai_role: p.ai_role, releases: p.releases,
        venue: p.venue, peer_reviewed: p.peer_reviewed, formalization: p.formalization, status: p.status,
        paper_url: p.paper_url, paper_url_2: p.paper_url_2, doi: p.doi, arxiv: p.arxiv, paper_json_url: p.paper_json_url,
      }));
      const esc = (v) => String(v ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
      const table = [
        '| Plate | Id | Date | Lab | System | Domain | Peer-reviewed | Formalization | Status | Paper |',
        '|---|---|---|---|---|---|---|---|---|---|',
        ...rows.map((r) => `| ${r.plate} | ${r.id} | ${esc(r.date)} | ${esc(r.lab)} | ${esc(r.system)} | ${esc(r.domain)} | ${r.peer_reviewed ? 'yes' : 'no'} | ${esc(r.formalization)} | ${esc(r.status)} | ${esc(r.paper_url)} |`),
      ].join('\n');
      const out = { count: rows.length, plates: rows };
      return text(table + '\n\n' + jsonText(out), out);
    },
  },
  {
    name: 'get_citations',
    description: `Citations for one plate (id) or all ${COUNT}, as BibTeX, Markdown list or JSON.`,
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Plate id; omit for all plates.' },
        format: { type: 'string', enum: ['bibtex', 'markdown', 'json'], default: 'bibtex' },
      },
    },
    annotations: { readOnlyHint: true },
    run(args) {
      const plates = args.id ? [findPlate({ id: args.id })] : PLATES;
      const format = args.format ? String(args.format).toLowerCase() : 'bibtex';
      if (format === 'bibtex') return text(plates.map((p) => String(p.bibtex || '').trim()).filter(Boolean).join('\n\n'));
      const cites = plates.map((p) => ({
        id: p.id, plate: p.plate, title: p.paper_title, authors: p.authors, venue: p.venue, date: p.date, url: p.paper_url,
        doi: p.doi, arxiv: p.arxiv, second_title: p.paper_title_2, second_url: p.paper_url_2, second_date: p.date_2,
        result: p.result, releases: p.releases, sources: p.sources, paper_json_url: p.paper_json_url,
      }));
      if (format === 'json') return text(jsonText({ count: cites.length, citations: cites }), { count: cites.length, citations: cites });
      if (format === 'markdown') {
        return text(cites.map((c) => {
          const au = Array.isArray(c.authors) ? c.authors.join(', ') : c.authors;
          let s = `- ${au}. "${c.title}". ${c.venue}, ${c.date}. <${c.url}>`;
          if (c.doi) s += ` doi:${c.doi}`;
          if (c.arxiv) s += ` arXiv:${c.arxiv}`;
          if (c.second_title) s += `; also "${c.second_title}" (${c.second_date || 'n.d.'}) <${c.second_url}>`;
          return s;
        }).join('\n'));
      }
      throw new ToolError('Unknown format. Use bibtex, markdown or json.');
    },
  },
];

function snippet(line, terms) {
  const clean = line.replace(/\s+/g, ' ').trim();
  if (clean.length <= 240) return clean;
  const low = clean.toLowerCase();
  let at = -1;
  for (const t of terms) { const i = low.indexOf(t); if (i !== -1 && (at === -1 || i < at)) at = i; }
  const start = Math.max(0, Math.min(at - 80, clean.length - 240));
  return (start > 0 ? '…' : '') + clean.slice(start, start + 240) + (start + 240 < clean.length ? '…' : '');
}

function resolveSet(args) {
  if (Array.isArray(args.ids) && args.ids.length) return args.ids.map((id) => findPlate({ id }));
  if (args.lab) {
    const set = filterPlates({ lab: args.lab });
    if (!set.length) throw new ToolError(`No plates for lab "${args.lab}".`);
    return set;
  }
  return PLATES;
}

// ---------- resources ----------
function listResources() {
  return [
    { uri: 'aimath://papers', name: 'AI-Math paper index', description: `Research entry point: all ${COUNT} papers with titles, dated releases, results, AI role and sources (same as /api/papers.json).`, mimeType: 'application/json' },
    { uri: 'aimath://index', name: 'AI-Math index (llms.txt)', description: 'Site overview for agents.', mimeType: 'text/markdown' },
    { uri: 'aimath://plates', name: 'All plates', description: `Structured records of all ${COUNT} plates, including each browser study.`, mimeType: 'application/json' },
    ...PLATES.map((p) => ({
      uri: p.mcp_resource, name: p.paper_title,
      description: `"${p.paper_title}" (${p.lab_code}, ${p.date}, ${p.system}): ${p.result} Markdown dossier.`, mimeType: 'text/markdown',
    })),
  ];
}

function readResource(uri) {
  if (uri === 'aimath://papers') return { uri, mimeType: 'application/json', text: JSON.stringify(PAPER_INDEX, null, 2) };
  if (uri === 'aimath://index') return { uri, mimeType: 'text/markdown', text: LLMS_TXT };
  if (uri === 'aimath://plates') return { uri, mimeType: 'application/json', text: JSON.stringify(PLATES, null, 2) };
  const m = /^aimath:\/\/paper\/([^/?#]+)$/.exec(uri || '');
  if (m && PAPERS[m[1].toLowerCase()]) return { uri, mimeType: 'text/markdown', text: PAPERS[m[1].toLowerCase()] };
  throw new RpcError(-32002, 'Resource not found', { uri });
}

// ---------- prompts ----------
const PROMPTS = [
  {
    name: 'brief_plate',
    description: 'Write a precise briefing on one plate from its dossier.',
    arguments: [{ name: 'id', description: 'Plate id, e.g. "kakeya".', required: true }],
    build(a) {
      const p = findPlate({ id: a.id });
      return [`Brief a researcher on the paper below. Distinguish the claim, human and AI contributions, release history, proof method, verification scope and peer review. Cite the original sources and flag unresolved issues. Do not treat the illustration as proof.\n\n${PAPERS[p.id]}`];
    },
  },
  {
    name: 'compare_breakthroughs',
    description: 'Compare several plates: methods, evidence level and verification status.',
    arguments: [
      { name: 'ids', description: 'Comma-separated plate ids.', required: false },
      { name: 'lab', description: 'Lab name or code (used when ids is empty).', required: false },
    ],
    build(a) {
      const ids = a.ids ? String(a.ids).split(',').map((s) => s.trim()).filter(Boolean) : [];
      const plates = resolveSet({ ids, lab: a.lab });
      const body = plates.map((p) => `# Plate ${p.plate}: ${p.id}\n${evidence(p)}\n\n${PAPERS[p.id]}`).join('\n\n---\n\n');
      return [`Compare these ${plates.length} results: type of mathematics, role of the AI system, strength of evidence (peer review, formalization), and what remains unverified. End with a ranked table of verification strength. Use only the dossiers below.\n\n${body}`];
    },
  },
  {
    name: 'verify_witness',
    description: 'Plan an independent check of a plate\'s in-browser witness.',
    arguments: [{ name: 'id', description: 'Plate id.', required: true }],
    build(a) {
      const p = findPlate({ id: a.id });
      const d = dossier(p.id);
      const pick = (h) => (d.sections.find((s) => s.heading === h) || { body: '' }).body;
      return [`Design a step-by-step procedure to independently verify the witness for plate ${p.plate} (${p.title}). State which claim the witness actually certifies, what it does not, and how to reproduce the check outside the browser.\n\n${evidence(p)}\n\n## ${SECTIONS.theorems}\n${pick(SECTIONS.theorems)}\n\n## ${SECTIONS.witness}\n${pick(SECTIONS.witness)}\n\n## ${SECTIONS.formalization}\n${pick(SECTIONS.formalization)}\n\n## ${SECTIONS.caveats}\n${pick(SECTIONS.caveats)}`];
    },
  },
];

// ---------- dispatch ----------
function handleMethod(method, params) {
  switch (method) {
    case 'initialize': {
      const req = params && params.protocolVersion;
      return {
        protocolVersion: PROTOCOLS.includes(req) ? req : PROTOCOLS[0],
        capabilities: { tools: { listChanged: false }, resources: { subscribe: false, listChanged: false }, prompts: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      };
    }
    case 'ping': return {};
    case 'tools/list':
      return { tools: TOOLS.map(({ name, description, inputSchema, annotations }) => ({ name, description, inputSchema, annotations })) };
    case 'tools/call': {
      const tool = TOOLS.find((t) => t.name === (params && params.name));
      if (!tool) throw new RpcError(-32602, `Unknown tool: ${params && params.name}`);
      const args = (params && params.arguments) || {};
      if (typeof args !== 'object' || Array.isArray(args)) throw new RpcError(-32602, 'arguments must be an object');
      try {
        return tool.run(args);
      } catch (e) {
        if (e instanceof ToolError) return { content: [{ type: 'text', text: e.message }], isError: true };
        throw e;
      }
    }
    case 'resources/list': return { resources: listResources() };
    case 'resources/templates/list':
      return { resourceTemplates: [{ uriTemplate: 'aimath://paper/{id}', name: 'Plate dossier', description: 'Markdown dossier for plate {id}.', mimeType: 'text/markdown' }] };
    case 'resources/read': {
      if (!params || typeof params.uri !== 'string') throw new RpcError(-32602, 'uri is required');
      return { contents: [readResource(params.uri)] };
    }
    case 'prompts/list':
      return { prompts: PROMPTS.map(({ name, description, arguments: a }) => ({ name, description, arguments: a })) };
    case 'prompts/get': {
      const pr = PROMPTS.find((x) => x.name === (params && params.name));
      if (!pr) throw new RpcError(-32602, `Unknown prompt: ${params && params.name}`);
      const a = (params && params.arguments) || {};
      for (const arg of pr.arguments) if (arg.required && !a[arg.name]) throw new RpcError(-32602, `Missing argument: ${arg.name}`);
      let texts;
      try { texts = pr.build(a); } catch (e) {
        if (e instanceof ToolError) throw new RpcError(-32602, e.message);
        throw e;
      }
      return { description: pr.description, messages: texts.map((t) => ({ role: 'user', content: { type: 'text', text: t } })) };
    }
    default:
      throw new RpcError(-32601, `Method not found: ${method}`);
  }
}

// Returns a response object, or null when nothing is to be sent back (notification / client response).
function handleMessage(msg) {
  if (!msg || typeof msg !== 'object' || Array.isArray(msg) || msg.jsonrpc !== '2.0') {
    return rpcError(msg && msg.id, -32600, 'Invalid Request');
  }
  const hasId = Object.prototype.hasOwnProperty.call(msg, 'id');
  if (typeof msg.method !== 'string') {
    return hasId && !('result' in msg) && !('error' in msg) ? rpcError(msg.id, -32600, 'Invalid Request') : null;
  }
  if (!hasId) return null; // notification (e.g. notifications/initialized, notifications/cancelled)
  try {
    return rpcResult(msg.id, handleMethod(msg.method, msg.params));
  } catch (e) {
    if (e instanceof RpcError) return rpcError(msg.id, e.code, e.message, e.data);
    return rpcError(msg.id, -32603, 'Internal error');
  }
}

// ---------- HTTP entry points ----------
function card() {
  return {
    name: SERVER_INFO.name,
    version: SERVER_INFO.version,
    description: `Read-only MCP server for the research behind ${COUNT} AI-assisted mathematics results (${YEARS}) at aimath.lookmom.art. Start with list_papers or aimath://papers; the plates are illustrations and the browser studies are separate from the sources.`,
    endpoint: ENDPOINT,
    transport: 'streamable-http (stateless, JSON responses)',
    protocolVersions: PROTOCOLS,
    capabilities: { tools: { listChanged: false }, resources: { subscribe: false, listChanged: false }, prompts: { listChanged: false } },
    tools: TOOLS.map((t) => ({ name: t.name, description: t.description })),
    resources: listResources().map((r) => r.uri),
    resource_templates: ['aimath://paper/{id}'],
    prompts: PROMPTS.map((p) => ({ name: p.name, description: p.description })),
    paper_count: COUNT,
    papers: PLATES.map((p) => ({ id: p.id, paper_title: p.paper_title, date: p.date, result: p.result, paper_json_url: p.paper_json_url, mcp_resource: p.mcp_resource })),
    docs: { papers_json: SITE_URL + '/api/papers.json', paper_json: SITE_URL + '/api/papers/{id}.json', llms_txt: SITE_URL + '/llms.txt', plates_json: SITE_URL + '/api/plates.json', discovery: SITE_URL + '/.well-known/mcp.json' },
    client_examples: {
      curl_initialize: `curl -s ${ENDPOINT} -H 'Content-Type: application/json' -H 'Accept: application/json, text/event-stream' -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}'`,
      curl_tool: `curl -s ${ENDPOINT} -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"list_papers","arguments":{}}}'`,
      claude_code: `claude mcp add --transport http aimath ${ENDPOINT}`,
      generic_client_config: { mcpServers: { aimath: { type: 'http', url: ENDPOINT } } },
    },
  };
}

export function onRequestOptions() {
  return new Response(null, { status: 204, headers: { ...CORS, Allow: ALLOW } });
}

export function onRequestGet({ request }) {
  const accept = (request.headers.get('Accept') || '').toLowerCase();
  if (accept.includes('text/event-stream') && !accept.includes('application/json')) {
    return new Response(null, { status: 405, headers: { ...CORS, Allow: ALLOW } });
  }
  return json(card());
}

export function onRequestDelete() {
  return json({ ok: true, stateless: true });
}

export async function onRequestPost({ request }) {
  let body;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return json(rpcError(null, -32700, 'Parse error'), 400);
  }
  const version = request.headers.get('MCP-Protocol-Version');
  const extra = { 'MCP-Protocol-Version': PROTOCOLS.includes(version) ? version : PROTOCOLS[0] };

  if (Array.isArray(body)) {
    if (!body.length) return json(rpcError(null, -32600, 'Invalid Request: empty batch'), 400, extra);
    const out = body.map(handleMessage).filter((r) => r !== null);
    if (!out.length) return new Response(null, { status: 202, headers: { ...CORS, ...extra } });
    return json(out, 200, extra);
  }
  const res = handleMessage(body);
  if (res === null) return new Response(null, { status: 202, headers: { ...CORS, ...extra } });
  if (res.error && res.error.code === -32600) return json(res, 400, extra);
  return json(res, 200, extra);
}
