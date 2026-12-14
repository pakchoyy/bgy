// Cloudflare Pages Function untuk /api/generate-soal (logika tetap di api/generate-soal.js, dipakai juga oleh Vercel).
import handler from '../../api/generate-soal.js';
import { adapt } from '../../api/_cf.js';

export const onRequest = adapt(handler);
