// Adaptor agar handler gaya Vercel/Node (req, res) bisa jalan sebagai Cloudflare Pages Function.
// Berawalan "_" sehingga Vercel tidak menjadikannya endpoint.
export function adapt(handler) {
  return async ({ request, env }) => {
    if (typeof process !== 'undefined' && process.env && env) {
      for (const [k, v] of Object.entries(env)) if (typeof v === 'string' && !(k in process.env)) process.env[k] = v;
    }
    const headers = {};
    request.headers.forEach((v, k) => { headers[k] = v; });
    const ip = request.headers.get('cf-connecting-ip');
    if (ip) { headers['x-forwarded-for'] = ip; headers['x-real-ip'] = ip; headers['x-vercel-forwarded-for'] = ip; }
    let body;
    if (request.method !== 'GET' && request.method !== 'HEAD' && request.method !== 'OPTIONS') {
      const text = await request.text();
      try { body = text ? JSON.parse(text) : undefined; } catch { body = text; }
    }
    const req = { method: request.method, url: new URL(request.url).pathname, headers, body, socket: {}, query: Object.fromEntries(new URL(request.url).searchParams) };
    let status = 200, out = null, done = false;
    const outHeaders = new Headers();
    const res = {
      statusCode: 200,
      setHeader(k, v) { outHeaders.set(k, String(v)); return res; },
      getHeader(k) { return outHeaders.get(k); },
      status(n) { status = n; res.statusCode = n; return res; },
      json(o) { if (!outHeaders.has('content-type')) outHeaders.set('content-type', 'application/json; charset=utf-8'); out = JSON.stringify(o); done = true; return res; },
      send(x) { out = typeof x === 'object' && x !== null ? JSON.stringify(x) : x ?? ''; done = true; return res; },
      end(x) { if (x !== undefined) out = x; done = true; return res; },
      write(x) { out = (out || '') + x; return true; },
    };
    await handler(req, res);
    if (!done && out === null) out = '';
    return new Response(status === 204 || status === 304 ? null : out, { status, headers: outHeaders });
  };
}
