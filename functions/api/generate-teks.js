// Cloudflare Pages Function untuk /api/generate-teks (logika tetap di api/generate-teks.js, dipakai juga oleh Vercel).
import handler from '../../api/generate-teks.js';
import { adapt } from '../../api/_cf.js';

export const onRequest = adapt(handler);
