import documents from '../../v2/documents.json';

// Serves pinned, license-cleared PDF copies at /originals/<sha256>.pdf.
// Bytes come only from catalog URLs on the allowed hosts and are served
// only after the full SHA-256 matches the catalog.

const ALLOWED_HOSTS = new Set(['pmc-oa-opendata.s3.amazonaws.com', 'isa-afp.org']);
const MAX_BYTES = 20 * 1024 * 1024;
const NAME = /^([0-9a-f]{64})\.pdf$/;
const CACHEABLE = 'public, max-age=31536000, s-maxage=31536000, immutable';

const catalog = new Map();
for (const records of Object.values(documents)) {
  for (const d of records) {
    if (d.format !== 'pdf' || d.src !== 'originals/' + d.sha256 + '.pdf') continue;
    const u = new URL(d.url);
    if (u.protocol !== 'https:' || !ALLOWED_HOSTS.has(u.host) || u.username || u.password || u.search || u.hash) {
      throw new Error('Unexpected licensed document URL');
    }
    catalog.set(d.sha256, u.href);
  }
}

function headers(length) {
  return {
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'inline',
    'Content-Length': String(length),
    'Cache-Control': CACHEABLE,
    'CDN-Cache-Control': CACHEABLE,
    'X-Content-Type-Options': 'nosniff',
    'Access-Control-Allow-Origin': '*',
  };
}

function plain(status, extra) {
  return new Response(status === 405 ? 'Method not allowed' : status === 404 ? 'Not found' : 'Bad gateway', {
    status,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extra,
    },
  });
}

async function download(href) {
  try {
    const res = await fetch(href, { redirect: 'manual', credentials: 'omit', headers: { 'Accept-Encoding': 'identity' } });
    const length = Number(res.headers.get('content-length'));
    if (res.status !== 200 || !(length > 0 && length <= MAX_BYTES)) {
      await res.body?.cancel();
      return null;
    }
    const bytes = await res.arrayBuffer();
    return bytes.byteLength === length ? bytes : null;
  } catch {
    return null;
  }
}

function hex(buf) {
  let s = '';
  for (const b of new Uint8Array(buf)) s += b.toString(16).padStart(2, '0');
  return s;
}

export async function onRequest({ request, params, waitUntil }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return plain(405, { Allow: 'GET, HEAD' });

  const url = new URL(request.url);
  const file = Array.isArray(params.file) ? '' : String(params.file || '');
  const m = NAME.exec(file);
  const href = m && catalog.get(m[1]);
  if (!href || url.search || url.pathname !== '/originals/' + file) return plain(404);
  const sha = m[1];
  const head = request.method === 'HEAD';

  const cache = globalThis.caches?.default;
  const key = new Request(url.href);
  const hit = await cache?.match(key);
  if (hit) return head ? new Response(null, { headers: hit.headers }) : hit;

  const bytes = await download(href);
  if (!bytes) return plain(502);
  const digest = hex(await crypto.subtle.digest('SHA-256', bytes));
  if (digest !== sha) return plain(502);

  const response = new Response(bytes, { headers: headers(bytes.byteLength) });
  if (cache) waitUntil(cache.put(key, head ? response : response.clone()));
  return head ? new Response(null, { headers: response.headers }) : response;
}
