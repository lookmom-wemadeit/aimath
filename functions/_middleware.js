// Agent-discovery Link headers and Accept: text/markdown negotiation for the plate index.
import { LLMS_TXT } from './_data.js';

const LINKS = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</mcp>; rel="service"; type="application/json"',
  '</api/plates.json>; rel="alternate"; type="application/json"',
];

// q-value of an explicit media type in an Accept header (wildcards ignored); 0 when absent.
function explicitQ(accept, type) {
  let best = 0;
  for (const part of accept.split(',')) {
    const [mt, ...params] = part.trim().split(';');
    if (mt.trim().toLowerCase() !== type) continue;
    let q = 1;
    for (const p of params) {
      const m = /^\s*q\s*=\s*([0-9.]+)\s*$/i.exec(p);
      if (m) q = parseFloat(m[1]);
    }
    if (q > best) best = q;
  }
  return best;
}

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const isRoot = url.pathname === '/';
  const isIndex = isRoot || url.pathname === '/index.html';
  const readOnly = request.method === 'GET' || request.method === 'HEAD';

  if (isRoot && readOnly) {
    const accept = request.headers.get('Accept') || '';
    const md = explicitQ(accept, 'text/markdown');
    if (md > 0 && md > explicitQ(accept, 'text/html')) {
      const headers = new Headers({
        'Content-Type': 'text/markdown; charset=utf-8',
        'Vary': 'Accept',
        'Cache-Control': 'public, max-age=300',
        'Access-Control-Allow-Origin': '*',
      });
      for (const l of LINKS) headers.append('Link', l);
      return new Response(request.method === 'HEAD' ? null : LLMS_TXT, { status: 200, headers });
    }
  }

  const response = await next();
  if (!isIndex) return response;
  const out = new Response(response.body, response);
  for (const l of LINKS) out.headers.append('Link', l);
  if (isRoot) out.headers.append('Vary', 'Accept');
  return out;
}
