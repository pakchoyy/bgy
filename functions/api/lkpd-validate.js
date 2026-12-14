// Cloudflare Pages Function untuk /api/lkpd-validate (logika tetap di api/lkpd-validate.js, dipakai juga oleh Vercel).
import handler from '../../api/lkpd-validate.js';
import { adapt } from '../../api/_cf.js';

export const onRequest = adapt(handler);
