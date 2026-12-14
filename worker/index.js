// Worker Cloudflare untuk BGY: /api/* ke handler (dipakai bersama Vercel), sisanya file statis.
import { adapt } from '../api/_cf.js';
import soal from '../api/generate-soal.js';
import modulAjar from '../api/generate-modul-ajar.js';
import teks from '../api/generate-teks.js';
import lkpd from '../api/lkpd-validate.js';

const API = {
  '/api/generate-soal': adapt(soal),
  '/api/generate-modul-ajar': adapt(modulAjar),
  '/api/generate-teks': adapt(teks),
  '/api/lkpd-validate': adapt(lkpd),
};

export default {
  async fetch(request, env, ctx) {
    const path = new URL(request.url).pathname.replace(/\/$/, '');
    const fn = API[path];
    if (fn) return fn({ request, env, ctx });
    if (path.startsWith('/api/')) return new Response(JSON.stringify({ error: 'Tidak ditemukan' }), { status: 404, headers: { 'content-type': 'application/json' } });
    return env.ASSETS.fetch(request);
  },
};
