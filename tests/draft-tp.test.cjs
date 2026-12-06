// Cek bank TP Draft TP. Jalankan dari root repo: node --test tests/*.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('draft-tp/index.html', 'utf8');
const line = html.split('\n').find(l => l.startsWith('const BANK = '));
const BANK = JSON.parse(line.replace(/^const BANK = /, '').replace(/;\s*$/, ''));

function semuaTp() {
  const out = [];
  for (const cp in BANK) for (const k in BANK[cp]) for (const sm in BANK[cp][k])
    for (const m in BANK[cp][k][sm]) BANK[cp][k][sm][m].forEach(t => out.push({ cp, k, sm, m, t }));
  return out;
}

test('semua TP maksimal 100 karakter (batas e-Rapor)', () => {
  const lebih = semuaTp().filter(x => x.t.length > 100);
  assert.deepEqual(lebih.map(x => `${x.cp} K${x.k} S${x.sm} ${x.m}: ${x.t.length}`), []);
});

test('TP tidak diakhiri titik, kecuali singkatan (saw., a.s., Swt., ra.)', () => {
  const titik = semuaTp().filter(x => /\.$/.test(x.t) && !/(\bsaw\.|\ba\.s\.|\bSwt\.|\bra\.)$/.test(x.t));
  assert.deepEqual(titik.map(x => `${x.cp} K${x.k} ${x.m}: ${x.t}`), []);
});

test('tidak ada TP kosong atau berspasi di ujung', () => {
  const salah = semuaTp().filter(x => !x.t || x.t !== x.t.trim());
  assert.equal(salah.length, 0);
});

test('mapel yang ada di semester 1 juga terisi di semester 2', () => {
  const hilang = [];
  for (const cp in BANK) for (const k in BANK[cp]) {
    const a = BANK[cp][k]['1'] || {}, b = BANK[cp][k]['2'] || {};
    for (const m in a) if (a[m].length && !(b[m] || []).length) hilang.push(`${cp} K${k} ${m}`);
  }
  assert.deepEqual(hilang, []);
});

test('TP tidak diawali label elemen', () => {
  const re = /^(Akidah|Akhlak|Fikih|Al-Qur.an Hadis|Sejarah Peradaban Islam|Sraddha dan Bhakti|Acara|Susila|Kitab Suci Weda|Sejarah Agama Hindu|Tata Ibadah) (Me|Ber)[a-z]/;
  assert.deepEqual(semuaTp().filter(x => re.test(x.t)).map(x => x.t), []);
});
