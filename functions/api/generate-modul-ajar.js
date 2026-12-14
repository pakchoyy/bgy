// Cloudflare Pages Function untuk /api/generate-modul-ajar (logika tetap di api/generate-modul-ajar.js, dipakai juga oleh Vercel).
import handler from '../../api/generate-modul-ajar.js';
import { adapt } from '../../api/_cf.js';

export const onRequest = adapt(handler);
