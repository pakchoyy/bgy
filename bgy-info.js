/* Bantu Guru Yuk — iklan antar-tools yang dipakai bersama semua halaman.
   1. Bar "Info"  : ubah INFO_ITEMS. Tampil di <div data-bgy-info></div> jika ada, kalau tidak di atas <footer>.
   2. Menu tools  : ubah MENU_ITEMS (maks 4 supaya tidak membingungkan). Tampil hanya jika halaman punya
      <div data-bgy-menu></div> di dalam menu hamburger. Tombol "Install BGY" ikut tampil di atasnya,
      kecuali slot diberi atribut data-bgy-install="off".
      Teks mengikuti warna teks menu, jadi pastikan wadah menu punya `color` yang sesuai tema.
   3. Bar Info menempel di bawah layar (kecuali slot diberi data-bgy-info-static, mis. Simpan Sandi). Beranda tanpa bar Info.
   4. Judul header "BGY | ..." otomatis ditulis "Bantu Guru Yuk | ..." bila muat satu baris.
   5. Kartu di bawah layar muncul halus (fade + naik) saat digulir.
   Link ke halaman yang sedang dibuka otomatis disembunyikan. */
(function () {
  'use strict';
  // Nomor WhatsApp kontak hanya ada di kontak.js (satu-satunya tempat). Halaman yang belum memuatnya dimuatkan di sini,
  // dari lokasi yang sama dengan bgy-info.js supaya tetap jalan di situs lain yang memakai file ini.
  if (!window.bgyWaUrl) {
    var _me = document.currentScript, _ks = document.createElement('script');
    _ks.src = (_me && _me.src ? _me.src.replace(/[^\/]*$/, '') : '/') + 'kontak.js';
    _ks.async = true;
    document.head.appendChild(_ks);
  }

  var INFO_ITEMS = [
    { text: 'Bikin soal gak sampai 10 menit', url: 'https://www.bantuguruyuk.web.id/soal', path: '/soal' },
    { text: 'Bingung bikin prompt LKPD?', url: 'https://www.bantuguruyuk.web.id/lkpd', path: '/lkpd' },
    { text: 'Modul Ajar sat-set pakai AI', url: 'https://www.bantuguruyuk.web.id/modul-ajar', path: '/modul-ajar' },
    { text: 'Bingung buat prompt game IFP?', url: 'https://bmedia.bantuguruyuk.web.id/buat', path: '/buat' },
    { text: 'Presensi & rekap gak ribet', url: 'https://presiswa.bantuguruyuk.web.id' },
    { text: 'Katrol nilai otomatis', url: 'https://www.bantuguruyuk.web.id/katrol-nilai/', path: '/katrol-nilai' },
    { text: 'Modul Ajar Kokurikuler sat-set', url: 'https://www.bantuguruyuk.web.id/kokurikuler', path: '/kokurikuler' },
    { text: 'Kumpulan Tujuan Pembelajaran terupdate', url: 'https://www.bantuguruyuk.web.id/draft-tp/', path: '/draft-tp' },
    { text: 'Undangan rapor jadi dalam 1 menit', url: 'https://www.bantuguruyuk.web.id/teks-sekolah/', path: '/teks-sekolah' },
    { text: 'Simpan akun digital guru, aman & offline', url: 'https://www.bantuguruyuk.web.id/sandi/', path: '/sandi' },
    { text: 'Gabung, kompres & TTD PDF gratis', url: 'https://www.bantuguruyuk.web.id/pdf/', path: '/pdf' },
    { text: 'Bantu susun catatan wali kelas', url: 'https://www.bantuguruyuk.web.id/catatan-walas/', path: '/catatan-walas' },
    { text: 'Bagi kelompok & roda nama siswa', url: 'https://www.bantuguruyuk.web.id/acak/', path: '/acak' },
    { text: 'Pas foto latar merah/biru, gratis', url: 'https://www.bantuguruyuk.web.id/foto/', path: '/foto' },
    { text: 'Pasfoto satu kelas, latar otomatis', url: 'https://www.bantuguruyuk.web.id/pasfoto/', path: '/pasfoto' }
  ];
  // Ikon Lucide (lucide.dev, lisensi ISC) — isi <svg viewBox="0 0 24 24">
  var ICONS = {
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    install: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    installed: '<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
    soal: '<path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"/><path d="M14.487 7.858A1 1 0 0 1 14 7V2"/><path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"/><path d="M8 18h1"/>',
    modul: '<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
    lkpd: '<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>',
    game: '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>'
  };

  var MENU_ITEMS = [
    { icon: ICONS.soal, title: 'Buat Soal', desc: 'Buat soal gak sampai 10 menit', url: 'https://www.bantuguruyuk.web.id/soal', path: '/soal' },
    { icon: ICONS.modul, title: 'Modul Ajar', desc: 'Sat-set, anti bingung', url: 'https://www.bantuguruyuk.web.id/modul-ajar', path: '/modul-ajar' },
    { icon: ICONS.lkpd, title: 'Prompt LKPD', desc: 'Praktis buat prompt LKPD', url: 'https://www.bantuguruyuk.web.id/lkpd', path: '/lkpd' },
    { icon: ICONS.game, title: 'Game IFP', desc: 'Main game atau buat prompt game', url: 'https://www.bantuguruyuk.web.id/game-ifp/', path: '/game-ifp' }
  ];
  var ALL_TOOLS_URL = 'https://www.bantuguruyuk.web.id';
  var ROTATE_MS = 6000;
  var MARQUEE_PX_PER_SEC = 50;

  if (window.__bgyInfoLoaded) return;
  window.__bgyInfoLoaded = true;

  var here = location.pathname.replace(/\/+$/, '') || '/';
  var page = here === '/' ? 'home' : here.split('/')[1].replace(/\.html$/, '');
  // Link affiliate Buat Soal (?ref=KODE): simpan supaya terisi otomatis saat aktivasi paket.
  (function () {
    try {
      var ref = new URLSearchParams(location.search).get('ref');
      if (ref && /^[A-Z0-9][A-Z0-9-]{2,14}$/i.test(ref)) localStorage.setItem('bgy_ref', ref.toUpperCase());
    } catch (e) {}
  })();
  function notHere(it) {
    return !it.path || (here !== it.path && here.indexOf(it.path + '/') !== 0);
  }
  var items = INFO_ITEMS.filter(notHere);

  var css = [
    '.bgyi-wrap{position:relative;flex:none;display:flex;align-items:center;gap:10px;height:46px;padding:0 14px;overflow:hidden;',
    'background:linear-gradient(90deg,#fbbf24,#f59e0b);border-top:1px solid rgba(255,255,255,.3);font-family:inherit;box-sizing:border-box;width:100%;}',
    '.bgyi-wrap *{box-sizing:border-box;}',
    '.bgyi-badge{flex:none;background:#1e293b;color:#fff;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;',
    'padding:4px 11px;border-radius:999px;}',
    '.bgyi-box{position:relative;flex:1;min-width:0;height:100%;}',
    '.bgyi-track{position:absolute;inset:0;}',
    '.bgyi-item{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;text-decoration:none!important;',
    'color:#1e293b!important;opacity:0;pointer-events:none;transition:opacity .3s ease;}',
    '.bgyi-item.bgyi-active{opacity:1;pointer-events:auto;transition:opacity .3s ease .3s;}',
    '.bgyi-text{font-size:12.5px;font-weight:700;line-height:1.25;text-align:center;min-width:0;display:-webkit-box;',
    '-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}',
    '.bgyi-cta{flex:none;background:#dc2626;color:#fff;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:700;}',
    '.bgyi-clone{display:none!important;}',
    '@media (min-width:768px){',
    '.bgyi-box{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent);',
    'mask-image:linear-gradient(90deg,transparent,#000 24px,#000 calc(100% - 24px),transparent);}',
    '.bgyi-track{right:auto;display:flex;align-items:center;width:max-content;animation:bgyi-marquee var(--bgyi-dur,40s) linear infinite;}',
    '.bgyi-wrap:hover .bgyi-track,.bgyi-wrap:focus-within .bgyi-track{animation-play-state:paused;}',
    '.bgyi-item{position:static;opacity:1;pointer-events:auto;transition:none;flex:none;padding-right:40px;}',
    '.bgyi-text{display:block;white-space:nowrap;}',
    '.bgyi-clone{display:flex!important;}}',
    '@keyframes bgyi-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}',
    '@media (prefers-reduced-motion:reduce){.bgyi-track{animation:none}.bgyi-item{transition:none}}'
  ].join('');

  function withUtm(url, medium) {
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'utm_source=bgy-' + encodeURIComponent(page) + '&utm_medium=' + (medium || 'info');
  }
  function track(kind, text, url) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'bgy_' + kind + '_click', { link_text: text, link_url: url, from_page: page });
    }
  }

  function makeItem(it, clone) {
    var a = document.createElement('a');
    a.className = 'bgyi-item' + (clone ? ' bgyi-clone' : '');
    a.href = withUtm(it.url);
    a.target = '_blank';
    a.rel = 'noopener';
    if (clone) { a.setAttribute('aria-hidden', 'true'); a.tabIndex = -1; }
    var t = document.createElement('span');
    t.className = 'bgyi-text';
    t.textContent = it.text;
    var c = document.createElement('span');
    c.className = 'bgyi-cta';
    c.textContent = 'Klik di sini';
    a.appendChild(t);
    a.appendChild(c);
    a.addEventListener('click', function () { track('info', it.text, it.url); });
    return a;
  }

  var menuCss = [
    '.bgym-label{padding:8px 16px 4px;font-size:11px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;opacity:.65;}',
    '.bgym-item{display:flex;align-items:center;gap:10px;padding:8px 16px;text-decoration:none!important;color:inherit!important;}',
    '.bgym-item:hover,.bgym-item:active,.bgym-all:hover,.bgym-all:active{background:rgba(14,165,160,.1);}',
    '.bgym-icon{flex:none;width:32px;height:32px;border-radius:10px;background:rgba(14,165,160,.12);color:#0d9488;display:flex;align-items:center;justify-content:center;}',
    '.bgym-icon svg{width:18px;height:18px;}',
    '.bgym-title{display:block;font-size:13.5px;font-weight:700;line-height:1.3;}',
    '.bgym-desc{display:block;font-size:12px;opacity:.7;line-height:1.3;}',
    '.bgym-divider{height:1px;background:rgba(127,127,127,.2);margin:4px 0;}',
    '.bgym-all{display:flex;align-items:center;gap:10px;padding:12px 16px;font-size:13px;font-weight:700;color:#0d9488!important;text-decoration:none!important;white-space:nowrap;}',
    '.bgym-all span{min-width:0;overflow:hidden;text-overflow:ellipsis;}',
    '.bgym-all svg{flex:none;width:18px;height:18px;}',
    '.bgym-install{display:flex;align-items:center;gap:10px;width:100%;padding:11px 16px;border:none;background:none;color:inherit;font:inherit;font-size:14px;font-weight:600;text-align:left;cursor:pointer;}',
    '.bgym-install:hover,.bgym-install:active{background:rgba(14,165,160,.1);}',
    '.bgym-install svg{flex:none;width:18px;height:18px;color:#0d9488;}',
    '.bgym-toast{position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);max-width:calc(100vw - 32px);width:max-content;background:#1f2937;color:#fff;',
    'padding:11px 16px;border-radius:12px;font-size:13.5px;line-height:1.45;box-shadow:0 8px 24px rgba(0,0,0,.25);z-index:100000;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;}',
    '.bgym-toast-show{opacity:1;transform:translate(-50%,0);}'
  ].join('');

  /* ---- Install aplikasi (PWA halaman ini) ---- */
  var deferredInstall = null;
  var installKey = 'bgy_installed_' + page;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredInstall = e; updateInstallItem(); });
  window.addEventListener('appinstalled', function () {
    usage('install');
    deferredInstall = null;
    try { localStorage.setItem(installKey, '1'); } catch (e) {}
    updateInstallItem();
  });
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  function wasInstalled() {
    try { return localStorage.getItem(installKey) === '1'; } catch (e) { return false; }
  }
  function toast(msg) {
    var t = document.getElementById('bgym-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'bgym-toast';
      t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.className = 'bgym-toast bgym-toast-show';
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.className = 'bgym-toast'; }, 4200);
  }
  function doInstall() {
    if (isStandalone()) { toast('Kamu sudah install aplikasi ini dan sedang memakainya.'); return; }
    if (deferredInstall) {
      var ev = deferredInstall;
      deferredInstall = null;
      try {
        ev.prompt();
        ev.userChoice.then(function (c) {
          if (c && c.outcome === 'accepted') { try { localStorage.setItem(installKey, '1'); } catch (e) {} }
          updateInstallItem();
        });
        return;
      } catch (e) { /* prompt sudah dipakai banner halaman; lanjut ke petunjuk */ }
    }
    if (wasInstalled()) { toast('Kamu sudah install aplikasi ini. Buka dari ikon di layar HP.'); return; }
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    toast(ios
      ? 'Buka di Safari, ketuk tombol Bagikan lalu pilih "Tambah ke Layar Utama".'
      : 'Buka menu ⋮ di browser lalu pilih "Instal aplikasi" / "Tambahkan ke layar utama". Kalau tidak ada, berarti sudah terinstall.');
  }
  var installBtn = null;
  function updateInstallItem() {
    if (!installBtn) return;
    var done = isStandalone() || (wasInstalled() && !deferredInstall);
    installBtn.querySelector('svg').innerHTML = done ? ICONS.installed : ICONS.install;
    installBtn.querySelector('.bgym-install-text').textContent = done ? 'Sudah terinstall' : 'Install BGY';
  }

  window.bgyInstall = doInstall;

  /* Halaman dengan menu bersama: tombol "Install" di banner pengingat halaman ikut memakai install PWA ini. */
  function takeOverPageInstall() {
    var hide = function () {
      var pop = document.getElementById('installPopup');
      if (pop) pop.classList.remove('show');
    };
    window.installApp = function () { hide(); doInstall(); };
  }

  /* Banner "Install" bawaan tiap halaman (#installPopup / #installBanner): maks 1x per hari untuk SEMUA tools,
     dan tidak muncul bila sudah terinstall. Halaman menambah class "show" (atau membuang class "hidden"), di sini disaring. */
  var INSTALL_GAP_DAYS = 1;
  function limitInstallBanner() {
    ['installPopup', 'installBanner'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || !('MutationObserver' in window)) return;
      var usesHidden = el.classList.contains('hidden');
      var visible = function () { return usesHidden ? !el.classList.contains('hidden') : el.classList.contains('show'); };
      var hideEl = function () { if (usesHidden) el.classList.add('hidden'); else el.classList.remove('show'); };
      var check = function () {
        if (!visible()) return;
        var last = 0;
        try { last = Number(localStorage.getItem('bgy_install_banner_last') || 0); } catch (e) {}
        if (isStandalone() || wasInstalled() || (last && Date.now() - last < INSTALL_GAP_DAYS * 864e5 && !el._bgyOk)) {
          hideEl();
          return;
        }
        el._bgyOk = true;
        try { localStorage.setItem('bgy_install_banner_last', String(Date.now())); } catch (e) {}
      };
      new MutationObserver(check).observe(el, { attributes: true, attributeFilter: ['class'] });
      check();
    });
  }

  function mountMenu() {
    var slot = document.querySelector('[data-bgy-menu]');
    if (!slot) return;
    if (slot.getAttribute('data-bgy-install') !== 'off') takeOverPageInstall();
    var style = document.createElement('style');
    style.textContent = menuCss;
    document.head.appendChild(style);
    slot.innerHTML = '';
    if (slot.getAttribute('data-bgy-install') !== 'off') {
      installBtn = document.createElement('button');
      installBtn.type = 'button';
      installBtn.className = 'bgym-install';
      installBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg><span class="bgym-install-text"></span>';
      installBtn.addEventListener('click', function () { track('menu', 'Install', page); doInstall(); });
      slot.appendChild(installBtn);
      updateInstallItem();
      var d0 = document.createElement('div');
      d0.className = 'bgym-divider';
      slot.appendChild(d0);
    }
    // Halaman dengan navbar bawah: daftar tools ada di tombol Tools, jadi tidak diulang di menu.
    if (NAV_SKIP.test(here)) {
    var label = document.createElement('div');
    label.className = 'bgym-label';
    label.textContent = 'Tools Bantu Guru Yuk lainnya';
    slot.appendChild(label);
    MENU_ITEMS.filter(notHere).forEach(function (it) {
      var a = document.createElement('a');
      a.className = 'bgym-item';
      a.href = withUtm(it.url, 'menu');
      a.target = '_blank';
      a.rel = 'noopener';
      a.innerHTML = '<span class="bgym-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        it.icon + '</svg></span><span><span class="bgym-title"></span><span class="bgym-desc"></span></span>';
      a.querySelector('.bgym-title').textContent = it.title;
      a.querySelector('.bgym-desc').textContent = it.desc;
      a.addEventListener('click', function () { track('menu', it.title, it.url); });
      slot.appendChild(a);
    });
    var divider = document.createElement('div');
    divider.className = 'bgym-divider';
    slot.appendChild(divider);
    var all = document.createElement('a');
    all.className = 'bgym-all';
    all.href = withUtm(ALL_TOOLS_URL, 'menu');
    all.target = '_blank';
    all.rel = 'noopener';
    all.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg><span>Semua Tools Bantu Guru Yuk</span>';
    all.addEventListener('click', function () { track('menu', 'Semua Tools', ALL_TOOLS_URL); });
    slot.appendChild(all);
    var d2 = document.createElement('div');
    d2.className = 'bgym-divider';
    slot.appendChild(d2);
    }
    slot.appendChild(menuButton(ICONS.chat, 'Kritik & saran', function () {
      track('menu', 'Kritik & saran', 'wa');
      window.open(window.bgyWaUrl('Halo Pak Choy, saya pakai ' + toolName() + '. Kritik/saran/lapor bug: '), '_blank', 'noopener');
    }));
    slot.appendChild(menuButton(ICONS.users || ICONS.chat, 'Grup WA guru BGY', function () {
      track('menu', 'Grup WA', 'wa');
      window.open(GRUP_WA, '_blank', 'noopener');
    }));
    var tkBtn = menuButton(CUP, 'Traktir Pak Choy', function () { openTraktir('menu'); });
    tkBtn.style.display = 'none';
    slot.appendChild(tkBtn);
    traktirSetting().then(function (v) { if (v) tkBtn.style.display = ''; });
    slot.appendChild(menuButton(ICONS.share, 'Bagikan ke teman guru', shareTool));
  }
  // Grup WhatsApp guru BGY: tanya kendala & usulan.
  var GRUP_WA = 'https://chat.whatsapp.com/H5RcC4v3Age2C3nE37Vn3r';
  window.bgyGrupWa = GRUP_WA;
  function menuButton(icon, text, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'bgym-install';
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icon + '</svg><span></span>';
    b.querySelector('span').textContent = text;
    b.addEventListener('click', onClick);
    return b;
  }
  var SHARE_TEXT = {
    home: 'Cobain Bantu Guru Yuk: kumpulan tools buat guru, dari bikin soal, modul ajar, sampai administrasi. Banyak yang gratis!',
    soal: 'Cobain Buat Soal dari Bantu Guru Yuk: soal, kunci jawaban, dan kisi-kisi jadi gak sampai 10 menit, langsung PDF & Word.',
    'modul-ajar': 'Cobain Modul Ajar dari Bantu Guru Yuk: modul ajar lengkap CP, TP, kegiatan, sampai asesmen, sat-set pakai AI.',
    lkpd: 'Cobain Prompt LKPD dari Bantu Guru Yuk: isi form, prompt LKPD langsung siap ditempel ke ChatGPT atau Gemini.',
    kokurikuler: 'Cobain Kokurikuler dari Bantu Guru Yuk: modul kokurikuler lintas disiplin jadi sat-set.',
    'katrol-nilai': 'Cobain Katrol Nilai dari Bantu Guru Yuk: katrol nilai siswa otomatis, pilih metodenya, hasil langsung jadi.',
    'draft-tp': 'Cobain Draft TP dari Bantu Guru Yuk: TP siap tempel ke e-Rapor, plus ATP, Prota & Prosem otomatis.',
    'teks-sekolah': 'Cobain Teks Sekolah dari Bantu Guru Yuk: undangan rapor, rapat, dan pemberitahuan sekolah jadi dalam 1 menit.',
    dokumen: 'Cobain Dokumen Resmi dari Bantu Guru Yuk: peraturan & panduan kementerian untuk guru, lengkap dengan ringkasan, tinggal unduh.',
    'catatan-walas': 'Cobain Catatan Wali Kelas dari Bantu Guru Yuk: ketuk sikap siswa, draf catatan rapor TK, SD, SMP, SMA tersusun otomatis, tinggal disesuaikan. Gratis.',
    acak: 'Cobain Acak Kelas dari Bantu Guru Yuk: bagi kelompok siswa, roda putar nama, dan urutan maju acak. Gratis, bisa layar penuh di IFP.',
    foto: 'Cobain Foto Tools dari Bantu Guru Yuk: kompres foto untuk upload PMM/SPMB dan pas foto latar merah/biru siap cetak. Gratis.',
    pdf: 'Cobain PDF Tools dari Bantu Guru Yuk: gabung, pisah, kompres, foto ke PDF, sampai tanda tangan PDF. Gratis dan file tidak diunggah.',
    sandi: 'Cobain Simpan Sandi dari Bantu Guru Yuk: catat akun Dapodik, PMM, email sekolah, dan lainnya rapi di HP. Aman & bisa offline.'
  };
  function shareTool() {
    var name = toolName();
    var url = location.origin + location.pathname + '?utm_source=share&utm_medium=' + encodeURIComponent(page);
    var text = SHARE_TEXT[page] || ('Cobain ' + name + ' dari Bantu Guru Yuk, praktis buat guru.');
    if (promoNow && promoNow.voucher) text += ' Mau Pro? Pakai kode ' + promoNow.voucher.code + (promoNow.voucher.text ? ' (' + promoNow.voucher.text + ')' : '') + '.';
    track('menu', 'Bagikan', url);
    usage('share');
    if (navigator.share) {
      // Link ditaruh di dalam teks: sebagian aplikasi (termasuk WhatsApp) membuang salah satu dari text/url.
      navigator.share({ title: name, text: text + '\n' + url }).catch(function () {});
      return;
    }
    window.open('https://wa.me/?text=' + encodeURIComponent(text + ' ' + url), '_blank', 'noopener');
  }
  window.bgyShare = shareTool;

  /* ---- 3. Bar Info menempel di bawah layar ---- */
  var dockCss = [
    'html.bgyi-docked .bgyi-wrap{position:fixed;left:0;right:0;bottom:0;z-index:900;height:calc(46px + env(safe-area-inset-bottom));',
    'padding-bottom:env(safe-area-inset-bottom);box-shadow:0 -4px 16px rgba(0,0,0,.12);}',
    'html.bgyi-docked body{padding-bottom:calc(46px + env(safe-area-inset-bottom));}',
    'html.bgyi-docked #toast,html.bgyi-docked .toast,html.bgyi-docked .bgym-toast,html.bgyi-docked #installPopup[style*="bottom"],',
    'html.bgyi-docked [style*="position:fixed;bottom:24px"]{bottom:calc(70px + env(safe-area-inset-bottom))!important;}'
  ].join('');
  function dockBar(wrap, slot) {
    if (slot && slot.hasAttribute('data-bgy-info-static')) return;
    if (getComputedStyle(wrap).display === 'none') return;
    var st = document.createElement('style');
    st.textContent = dockCss;
    document.head.appendChild(st);
    document.documentElement.classList.add('bgyi-docked');
  }

  /* ---- 4. Judul header adaptif ---- */
  function adaptHeader() {
    var h1 = document.querySelector('header h1, .app-header h1');
    if (!h1) return;
    var st = document.createElement('style');
    st.textContent = '.bgyh-s{display:none}h1.bgyh-short .bgyh-l{display:none}h1.bgyh-short .bgyh-s{display:inline}.header-brand-text{min-width:0;overflow:hidden}h1.bgyh-tight{font-size:.86rem!important;letter-spacing:-.1px}';
    document.head.appendChild(st);
    var busy = false;
    function brand() {
      if (h1.querySelector('.bgyh')) return;
      var node = h1.firstChild;
      while (node && node.nodeType === 3 && !node.nodeValue.trim()) node = node.nextSibling;
      if (!node || node.nodeType !== 3) return;
      var m = node.nodeValue.match(/^(\s*)BGY\b/);
      if (!m) return;
      busy = true;
      var span = document.createElement('span');
      span.className = 'bgyh';
      span.innerHTML = '<span class="bgyh-l">Bantu Guru Yuk</span><span class="bgyh-s">BGY</span>';
      node.nodeValue = node.nodeValue.slice(m[0].length);
      h1.insertBefore(span, node);
      busy = false;
    }
    var hdr = h1.closest('header, .app-header');
    var actions = hdr && hdr.querySelector('.header-right, .header-actions');
    function tooWide() {
      if (h1.scrollWidth > h1.clientWidth + 1) return true;
      if (!actions) return false;
      return h1.getBoundingClientRect().right > actions.getBoundingClientRect().left - 4;
    }
    function fit() {
      if (!h1.clientWidth) return;
      h1.classList.remove('bgyh-short', 'bgyh-tight');
      if (tooWide()) h1.classList.add('bgyh-short');
      if (tooWide()) h1.classList.add('bgyh-tight');
    }
    brand();
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(h1);
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    if ('MutationObserver' in window) {
      new MutationObserver(function () { if (!busy) { brand(); fit(); } }).observe(h1, { childList: true });
    }
  }

  /* ---- 4b. Akses admin cepat: ketuk logo/judul header 4x cepat ---- */
  function mountAdminTap() {
    if (page === 'admin') return;
    // Ketuk di mana saja pada bar header (atau judul besar beranda) 5x.
    var target = document.querySelector('header, .app-header, .topbar') ||
      document.querySelector('header h1, .app-header h1') ||
      document.querySelector('h1.hero-title, h1');
    if (!target) return;
    // Tanpa ini HP menganggap ketukan cepat sebagai zoom ketuk-dua dan klik tidak sampai.
    target.style.touchAction = 'manipulation';
    var count = 0, timer = null;
    // capture=true: tetap terhitung walau tombol di dalam header menahan event.
    target.addEventListener('click', function (e) {
      // Ketukan tombol/link/kolom cari di header tidak ikut dihitung.
      if (e.target.closest && e.target.closest('button, a, input, select, textarea, label, [role="button"], .dropdown-menu, [data-cari]')) return;
      // Hanya logo atau judul yang dihitung.
      if (!(e.target.closest && e.target.closest('h1, .header-brand, .brand, .hero-title'))) return;
      count++;
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () { count = 0; }, 1500);
      if (count >= 4) {
        count = 0;
        if (timer) clearTimeout(timer);
        location.href = '/admin/';
      }
    }, true);
  }

  /* ---- 5. Animasi muncul saat digulir ---- */
  function revealOnScroll() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.documentElement.classList.contains('embed-mode')) return;
    var st = document.createElement('style');
    // Muncul pelan saat di-scroll, dengan jeda bertahap antar-elemen yang masuk bersamaan.
    st.textContent = '.bgy-reveal{opacity:0;transform:translateY(18px);}' +
      '.bgy-reveal.bgy-in{opacity:1;transform:none;transition:opacity .6s cubic-bezier(.22,1,.36,1),transform .6s cubic-bezier(.22,1,.36,1);}' +
      // Hover halus (hanya perangkat dengan kursor): tombol naik sedikit, kartu naik, gambar zoom lembut.
      '@media (hover:hover){' +
      '.btn-primary,.btn,.btn-action,.btn-secondary,.pk-beli{transition:transform .2s ease,box-shadow .2s ease,background-color .2s ease,border-color .2s ease;}' +
      '.btn-primary:hover:not(:disabled),.btn:hover:not(:disabled),.btn-action:hover,.btn-secondary:hover:not(:disabled),.pk-beli:hover{transform:translateY(-1px);}' +
      '.btn-primary:active,.btn:active,.btn-action:active,.btn-secondary:active,.pk-beli:active{transform:translateY(0) scale(.98);}' +
      '.contoh-item,.feat-card,.page-card{transition:transform .3s cubic-bezier(.22,1,.36,1),box-shadow .3s ease;}' +
      '.contoh-item:hover,.feat-card:hover,a.page-card:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(15,23,42,.08);}' +
      '.contoh-item img,.tool-card img,.feat-card img{transition:transform .6s cubic-bezier(.22,1,.36,1);}' +
      '.contoh-item:hover img,.tool-card:hover img,.feat-card:hover img{transform:scale(1.04);}' +
      '}';
    document.head.appendChild(st);
    var targets = document.querySelectorAll('.card, .page-card, .contoh-item, .tool-card, .settings-group, .feat-card');
    var batch = 0, batchTimer;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.style.transitionDelay = Math.min(batch++, 5) * 70 + 'ms';
        clearTimeout(batchTimer);
        batchTimer = setTimeout(function () { batch = 0; }, 120);
        el.classList.add('bgy-in');
        el.addEventListener('transitionend', function done() {
          el.classList.remove('bgy-reveal', 'bgy-in');
          el.style.transitionDelay = '';
          el.removeEventListener('transitionend', done);
        });
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    var vh = window.innerHeight;
    Array.prototype.forEach.call(targets, function (el) {
      var r = el.getBoundingClientRect();
      if (!r.height || r.top < vh) return;
      el.classList.add('bgy-reveal');
      io.observe(el);
    });
  }

  /* ---- 6. Form ulasan: panggil window.bgyAskReview() setelah pengguna berhasil memakai tool ---- */
  var SB_URL = 'https://xtmpiqpmwirsrcsphsto.supabase.co';
  var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh0bXBpcXBtd2lyc3Jjc3Boc3RvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0OTkyODMsImV4cCI6MjA5MzA3NTI4M30.yk1ZW3fxKn2lLoalJt97l34a80ERaGiVTIt09titk-w';
  var REVIEW_SNOOZE_DAYS = 14;   // "Nanti saja" → tool ini tidak ditanya lagi selama ini
  var REVIEW_GAP_DAYS = 3;       // jeda minimal antar-tanya di tools mana pun
  var reviewCss = [
    '.bgyr-bg{position:fixed;inset:0;z-index:100001;background:rgba(15,23,42,.55);display:flex;align-items:flex-end;justify-content:center;',
    'opacity:0;transition:opacity .2s;font-family:inherit;}',
    '.bgyr-bg.bgyr-show{opacity:1;}',
    '.bgyr{position:relative;background:#fff;color:#1e293b;width:100%;max-width:440px;border-radius:18px 18px 0 0;padding:20px 18px calc(18px + env(safe-area-inset-bottom));',
    'box-shadow:0 -8px 32px rgba(0,0,0,.2);transform:translateY(30px);transition:transform .25s;max-height:92vh;overflow-y:auto;box-sizing:border-box;}',
    '.bgyr *{box-sizing:border-box;}',
    '.bgyr-show .bgyr{transform:none;}',
    '@media (min-width:600px){.bgyr-bg{align-items:center;padding:16px}.bgyr{border-radius:18px;padding-bottom:18px}}',
    '.bgyr-x{position:absolute;top:10px;right:10px;width:32px;height:32px;border:none;background:none;color:#64748b;cursor:pointer;border-radius:8px;display:flex;align-items:center;justify-content:center;}',
    '.bgyr-x:hover{background:#f1f5f9;}',
    '.bgyr-t{font-size:16px;font-weight:800;line-height:1.35;padding-right:30px;}',
    '.bgyr-s{font-size:12.5px;color:#64748b;margin-top:4px;line-height:1.45;}',
    '.bgyr-stars{display:flex;justify-content:center;gap:6px;margin:14px 0 4px;}',
    '.bgyr-star{background:none;border:none;cursor:pointer;padding:2px;color:#cbd5e1;line-height:0;transition:transform .1s;}',
    '.bgyr-star svg{width:38px;height:38px;}',
    '.bgyr-star.on{color:#f59e0b;}',
    '.bgyr-star.on svg{fill:currentColor;}',
    '.bgyr-star:active{transform:scale(.9);}',
    '.bgyr-lbl{text-align:center;font-size:12px;font-weight:700;color:#0d7a8a;min-height:17px;margin-bottom:8px;}',
    '.bgyr textarea,.bgyr input{width:100%;padding:9px 11px;border:1.5px solid #e2e8f0;border-radius:9px;font-size:14px;font-family:inherit;',
    'background:#f8fafc;color:#1e293b;outline:none;margin-top:8px;}',
    '.bgyr textarea{resize:vertical;min-height:70px;}',
    '.bgyr textarea:focus,.bgyr input:focus{border-color:#0ea5a0;box-shadow:0 0 0 3px rgba(14,165,160,.12);}',
    '.bgyr-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;}',
    '.bgyr-note{font-size:11.5px;color:#64748b;margin-top:8px;line-height:1.4;}',
    '.bgyr-btns{display:flex;gap:8px;margin-top:14px;}',
    '.bgyr-btns button{flex:1;padding:12px;border-radius:10px;font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;border:1.5px solid #e2e8f0;background:#f8fafc;color:#64748b;}',
    '.bgyr-btns .bgyr-send{flex:1.6;border:none;background:linear-gradient(135deg,#0ea5a0,#0d7a8a,#2d6a7f);color:#fff;box-shadow:0 4px 14px rgba(14,165,160,.25);}',
    '.bgyr-btns .bgyr-send:disabled{opacity:.5;cursor:not-allowed;box-shadow:none;}',
    '.bgyr-done{text-align:center;padding:18px 6px 8px;}',
    '.bgyr-done svg{width:46px;height:46px;color:#059669;}',
    '.bgyr-done b{display:block;font-size:16px;margin-top:8px;}',
    '.bgyr-done span{display:block;font-size:13px;color:#64748b;margin-top:4px;}',
    'body.dark .bgyr{background:#1e293b;color:#f1f5f9;}',
    'body.dark .bgyr textarea,body.dark .bgyr input{background:#0f172a;border-color:#334155;color:#f1f5f9;}',
    'body.dark .bgyr-btns button{background:#0f172a;border-color:#334155;color:#94a3b8;}',
    'body.dark .bgyr-x:hover{background:#334155;}',
    'body.dark .bgyr-lbl{color:#5eead4;}',
    'body.dark .bgyr-star{color:#475569;}',
    'body.dark .bgyr-star.on{color:#fbbf24;}'
  ].join('');
  var STAR = '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>';
  var STAR_LABELS = ['', 'Kurang membantu', 'Lumayan', 'Cukup membantu', 'Membantu', 'Sangat membantu!'];
  var reviewAsked = false;
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function toolName() {
    var t = document.title.split('|');
    return (t.length > 1 ? t[t.length - 1] : 'Bantu Guru Yuk').trim();
  }
  function snooze(tool) {
    lsSet('bgy_review_snooze_' + tool, String(Date.now() + REVIEW_SNOOZE_DAYS * 864e5));
  }
  var TANPA_ULASAN = /^katrol-nilai$/;
  function askReview(opts) {
    opts = opts || {};
    if (!opts.force) usageHasil();
    var tool = String(opts.tool || page).toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40) || 'home';
    // Tool tanpa form ulasan (fokus ke Traktir): setelah berhasil, tawarkan Traktir saja.
    if (!opts.force && TANPA_ULASAN.test(page)) { traktirNudge(opts.delay); return; }
    if (!opts.force) {
      var skip = reviewAsked || nudgeShown || lsGet('bgy_review_done_' + tool) ||
        Number(lsGet('bgy_review_snooze_' + tool) || 0) > Date.now() ||
        Date.now() - Number(lsGet('bgy_review_last') || 0) < REVIEW_GAP_DAYS * 864e5;
      if (skip) { if (!reviewAsked && !nudgeShown) traktirNudge(opts.delay); return; }
    }
    reviewAsked = true;
    setTimeout(function () { openReview(tool); }, opts.delay == null ? 1200 : opts.delay);
  }
  function openReview(tool) {
    if (document.querySelector('.bgyr-bg')) return;
    lsSet('bgy_review_last', String(Date.now()));
    if (!document.getElementById('bgyr-css')) {
      var st = document.createElement('style');
      st.id = 'bgyr-css';
      st.textContent = reviewCss;
      document.head.appendChild(st);
    }
    var bg = document.createElement('div');
    bg.className = 'bgyr-bg';
    bg.innerHTML =
      '<div class="bgyr" role="dialog" aria-modal="true" aria-labelledby="bgyr-t">' +
      '<button type="button" class="bgyr-x" aria-label="Tutup"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>' +
      '<div class="bgyr-form"><div class="bgyr-t" id="bgyr-t"></div>' +
      '<div class="bgyr-s">Ulasanmu membantu guru lain menemukan tools ini. Hanya bintang yang wajib.</div>' +
      '<div class="bgyr-stars" role="radiogroup" aria-label="Beri bintang"></div><div class="bgyr-lbl" aria-live="polite"></div>' +
      '<textarea maxlength="600" placeholder="Ceritakan pengalamanmu (opsional)"></textarea>' +
      '<div class="bgyr-row"><input maxlength="60" placeholder="Nama atau nama samaran *" autocomplete="nickname"/>' +
      '<input maxlength="80" placeholder="Sekolah/instansi (opsional)"/></div>' +
      '<div class="bgyr-note">Ulasan bisa tampil di Beranda Bantu Guru Yuk.</div>' +
      '<div class="bgyr-btns"><button type="button" class="bgyr-later">Nanti saja</button><button type="button" class="bgyr-send" disabled>Kirim ulasan</button></div></div></div>';
    bg.querySelector('.bgyr-t').textContent = 'Gimana pengalamanmu pakai ' + toolName() + '?';
    var starsBox = bg.querySelector('.bgyr-stars');
    var lbl = bg.querySelector('.bgyr-lbl');
    var send = bg.querySelector('.bgyr-send');
    var rating = 0;
    for (var n = 1; n <= 5; n++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'bgyr-star';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-label', n + ' bintang');
      b.dataset.n = n;
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + STAR + '</svg>';
      starsBox.appendChild(b);
    }
    starsBox.addEventListener('click', function (e) {
      var s = e.target.closest('.bgyr-star');
      if (!s) return;
      rating = Number(s.dataset.n);
      Array.prototype.forEach.call(starsBox.children, function (c) {
        var on = Number(c.dataset.n) <= rating;
        c.classList.toggle('on', on);
        c.setAttribute('aria-checked', Number(c.dataset.n) === rating ? 'true' : 'false');
      });
      lbl.textContent = STAR_LABELS[rating];
      send.disabled = false;
    });
    function close(later) {
      if (later) snooze(tool);
      bg.classList.remove('bgyr-show');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { bg.remove(); }, 250);
    }
    function onKey(e) { if (e.key === 'Escape') close(true); }
    document.addEventListener('keydown', onKey);
    bg.querySelector('.bgyr-x').addEventListener('click', function () { close(true); });
    bg.querySelector('.bgyr-later').addEventListener('click', function () { close(true); });
    bg.addEventListener('click', function (e) { if (e.target === bg) close(true); });
    send.addEventListener('click', function () {
      if (!rating) return;
      var inputs = bg.querySelectorAll('input');
      // Nama wajib supaya ulasan tidak tampil anonim; nama samaran boleh.
      if (inputs[0].value.trim().length < 2) { toast('Isi nama dulu ya, boleh nama samaran.'); inputs[0].focus(); return; }
      send.disabled = true;
      send.textContent = 'Mengirim...';
      fetch(SB_URL + '/rest/v1/rpc/bgy_submit_review', {
        method: 'POST',
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          p_tool: tool, p_rating: rating,
          p_body: bg.querySelector('textarea').value,
          p_name: inputs[0].value, p_school: inputs[1].value
        })
      }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (!res.ok || (res.d !== 'ok' && res.d !== 'duplicate')) throw new Error(res.d === 'busy' ? 'busy' : 'fail');
          lsSet('bgy_review_done_' + tool, String(Date.now()));
          track('review', tool, String(rating));
          bg.querySelector('.bgyr-form').innerHTML = '<div class="bgyr-done"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/></svg><b>Terima kasih!</b><span>Ulasanmu sudah terkirim.</span></div>';
          setTimeout(function () { close(false); }, 1800);
        })
        .catch(function (err) {
          send.disabled = false;
          send.textContent = 'Kirim ulasan';
          toast(err.message === 'busy' ? 'Sedang ramai, coba kirim lagi beberapa menit lagi.' : 'Ulasan gagal terkirim. Cek internet lalu coba lagi.');
        });
    });
    document.body.appendChild(bg);
    requestAnimationFrame(function () { bg.classList.add('bgyr-show'); });
    track('review', tool, 'shown');
  }
  window.bgyAskReview = askReview;

  /* ---- 7. Bukti ulasan & tawaran Pro ----
     <div data-bgy-proof="soal"></div> → rating rata-rata + kutipan ulasan (tersembunyi bila ulasan < 3).
     window.bgyProNudge({url, perks:[...]}) → kartu kecil "coba Pro" setelah hasil jadi, maks 1x/hari per tool. */
  var nudgeShown = false;
  var proofData = null;
  function loadProof() {
    if (proofData) return proofData;
    var h = { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' };
    proofData = Promise.all([
      fetch(SB_URL + '/rest/v1/rpc/bgy_review_stats', { method: 'POST', headers: h, body: '{}' }).then(function (r) { return r.ok ? r.json() : []; }),
      fetch(SB_URL + '/rest/v1/bgy_reviews?select=tool,rating,body,name,school&approved=eq.true&body=not.is.null&rating=gte.4&order=created_at.desc&limit=30', { headers: h })
        .then(function (r) { return r.ok ? r.json() : []; })
    ]).then(function (res) {
      var st = Array.isArray(res[0]) && res[0][0];
      if (!st || Number(st.total) < 3) return null;
      return { avg: Number(st.avg_rating), total: Number(st.total), list: Array.isArray(res[1]) ? res[1] : [] };
    }).catch(function () { return null; });
    return proofData;
  }
  var promoData = null, promoNow = null;
  var _bgyLinks = null;
  (function loadLisensi() {
    fetch(SB_URL + '/rest/v1/bgy_settings?key=eq.lisensi&select=value', { headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        var v = (Array.isArray(rows) && rows[0] && rows[0].value) || {};
        if (Object.keys(v).length) { _bgyLinks = v; window._bgyLinks = v; applyBuyLinks(); }
      }).catch(function () {});
  })();
  // Semua tombol "Beli Pro" (link lynk.id/kreacy/... yang ditulis di halaman) ikut memakai link beli dari /admin.
  var BUY_SEL = 'a[href*="lynk.id/kreacy/"]';
  function buyUrlHere() { return _bgyLinks && httpsUrl((_bgyLinks[page] || {}).buy_url); }
  function swapBuyLink(a) {
    var u = buyUrlHere();
    if (u && a.getAttribute('href') !== u) { a.setAttribute('href', u); a.setAttribute('data-bgy-buy', ''); }
  }
  function applyBuyLinks() {
    if (!buyUrlHere()) return;
    var run = function () { document.querySelectorAll(BUY_SEL).forEach(swapBuyLink); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  }
  // Link yang dibuat belakangan oleh JS halaman: ganti tepat saat diklik.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest(BUY_SEL);
    if (a) swapBuyLink(a);
  }, true);
  function httpsUrl(u) { return /^https:\/\/[^\s"'<>]+$/i.test(String(u || '')) ? String(u) : ''; }
  function loadPromo() {
    if (promoData) return promoData;
    promoData = fetch(SB_URL + '/rest/v1/bgy_settings?key=eq.promo&select=value', { headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        var v = (Array.isArray(rows) && rows[0] && rows[0].value) || {};
        var out = {};
        var today = new Date(); today.setHours(0, 0, 0, 0);
        var until = v.promo_until ? new Date(v.promo_until + 'T00:00:00') : null;
        if (v.promo_active && v.promo_text && (!until || until >= today)) out.promo = { text: v.promo_text, url: httpsUrl(v.promo_url), until: until };
        if (v.voucher_code) out.voucher = { code: String(v.voucher_code), text: v.voucher_text || '' };
        if (v.bundle_url && httpsUrl(v.bundle_url)) out.bundle = { text: v.bundle_text || 'Paket hemat semua tool Pro', url: httpsUrl(v.bundle_url) };
        if (v.garansi_text) out.garansi = v.garansi_text;
        if (v.ann_text) out.ann = { text: String(v.ann_text).slice(0, 300), penting: v.ann_level === 'penting', id: String(v.ann_id || v.ann_text) };
        promoNow = Object.keys(out).length ? out : null;
        return promoNow;
      })
      .catch(function () { return null; });
    return promoData;
  }
  function buildPromo(p) {
    var box = document.createElement('div');
    box.className = 'bgyp bgyp-extra';
    var add = function (cls, parts, href) {
      var el = document.createElement(href ? 'a' : 'div');
      el.className = cls;
      if (href) { el.href = withUtm(href, 'promo'); el.target = '_blank'; el.rel = 'noopener'; el.addEventListener('click', function () { track('promo', cls, href); }); }
      parts.forEach(function (x) {
        var sp = document.createElement(x[0]);
        if (x[1]) sp.className = x[1];
        sp.textContent = x[2];
        el.appendChild(sp);
      });
      box.appendChild(el);
    };
    if (p.promo) {
      var tgl = p.promo.until ? ' · s.d. ' + p.promo.until.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '';
      add('bgyp-promo', [['span', 'bgyp-tag', 'PROMO'], ['span', '', p.promo.text + tgl]], p.promo.url);
    }
    if (p.voucher) add('bgyp-line', [['span', '', 'Kode voucher '], ['b', 'bgyp-code', p.voucher.code], ['span', '', p.voucher.text ? ' · ' + p.voucher.text : '']]);
    if (p.garansi) add('bgyp-line', [['span', '', '✓ ' + p.garansi]]);
    if (p.bundle) add('bgyp-bundle', [['span', '', p.bundle.text + ' →']], p.bundle.url);
    return box;
  }
  var proofCss = [
    '.bgyp-extra{margin-top:8px;display:flex;flex-direction:column;gap:5px;}',
    '.bgyp-promo{display:flex;align-items:center;gap:7px;flex-wrap:wrap;font-weight:700;color:#b45309!important;text-decoration:none!important;}',
    '.bgyp-tag{background:#f59e0b;color:#fff;font-size:12px;font-weight:800;letter-spacing:.5px;padding:2px 7px;border-radius:99px;}',
    '.bgyp-line{font-size:12.5px;}',
    '.bgyp-code{font-family:monospace;font-size:13px;letter-spacing:1px;background:rgba(245,158,11,.14);padding:1px 6px;border-radius:5px;}',
    '.bgyp-bundle{font-weight:700;color:#0d9488!important;text-decoration:none!important;}',
    'body.dark .bgyp-promo{color:#fbbf24!important;}body.dark .bgyp-bundle{color:#5eead4!important;}',
    '.bgyp{font-size:12.5px;line-height:1.45;margin-top:10px;}',
    '.bgyp-top{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-weight:700;}',
    '.bgyp-stars{color:#f59e0b;letter-spacing:1px;font-size:14px;}',
    '.bgyp-q{margin-top:5px;padding:8px 10px;border-radius:9px;background:rgba(14,165,160,.07);font-style:italic;}',
    '.bgyp-who{display:block;font-style:normal;font-size:12px;opacity:.7;margin-top:3px;}',
    '.bgyn{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:100000;max-width:380px;margin:0 auto;',
    'background:#fff;color:#1e293b;border-radius:16px;padding:16px 16px 14px;box-shadow:0 12px 40px rgba(15,23,42,.28);border:1px solid #e2e8f0;',
    'transform:translateY(20px);opacity:0;transition:transform .25s,opacity .25s;font-family:inherit;box-sizing:border-box;}',
    '.bgyn.show{transform:none;opacity:1;}',
    '@media (min-width:700px){.bgyn{left:auto;right:20px;bottom:20px;}}',
    '.bgyn-t{font-size:15px;font-weight:800;padding-right:26px;}',
    '.bgyn ul{margin:8px 0 0;padding:0;list-style:none;font-size:13px;}',
    '.bgyn li{display:flex;gap:7px;align-items:flex-start;margin-top:4px;}',
    '.bgyn li svg{flex:none;width:16px;height:16px;color:#0d9488;margin-top:1px;}',
    '.bgyn-btns{display:flex;gap:8px;margin-top:12px;}',
    '.bgyn-btns a,.bgyn-btns button{flex:1;padding:10px;border-radius:10px;font-size:13.5px;font-weight:700;text-align:center;cursor:pointer;font-family:inherit;text-decoration:none;}',
    '.bgyn-go{flex:1.6!important;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff!important;border:none;}',
    '.bgyn-later{background:#f8fafc;color:#64748b;border:1.5px solid #e2e8f0;}',
    '.bgyn-x{position:absolute;top:8px;right:8px;width:30px;height:30px;border:none;background:none;color:#64748b;cursor:pointer;border-radius:8px;font-size:18px;line-height:1;}',
    'body.dark .bgyn{background:#1e293b;color:#f1f5f9;border-color:#334155;}',
    'body.dark .bgyn-later{background:#0f172a;border-color:#334155;color:#94a3b8;}',
    'body.dark .bgyp-q{background:rgba(94,234,212,.08);}'
  ].join('');
  function ensureProofCss() {
    if (document.getElementById('bgyp-css')) return;
    var st = document.createElement('style');
    st.id = 'bgyp-css';
    st.textContent = proofCss;
    document.head.appendChild(st);
  }
  function buildProof(d, tool) {
    var box = document.createElement('div');
    box.className = 'bgyp';
    var top = document.createElement('div');
    top.className = 'bgyp-top';
    var stars = document.createElement('span');
    stars.className = 'bgyp-stars';
    stars.textContent = '★★★★★';
    var txt = document.createElement('span');
    txt.textContent = d.avg.toFixed(1).replace('.', ',') + ' dari ' + d.total + ' ulasan guru';
    top.appendChild(stars);
    top.appendChild(txt);
    box.appendChild(top);
    var q = d.list.filter(function (r) { return r.tool === tool; })[0] || d.list[0];
    if (q && q.body) {
      var qe = document.createElement('div');
      qe.className = 'bgyp-q';
      qe.textContent = '"' + (q.body.length > 140 ? q.body.slice(0, 137) + '...' : q.body) + '"';
      var who = document.createElement('span');
      who.className = 'bgyp-who';
      who.textContent = [q.name || 'Guru', q.school].filter(Boolean).join(' · ');
      qe.appendChild(who);
      box.appendChild(qe);
    }
    return box;
  }
  function mountProof() {
    var slots = document.querySelectorAll('[data-bgy-proof]');
    if (!slots.length) return;
    Promise.all([loadPromo(), loadProof()]).then(function (res) {
      var p = res[0], d = res[1];
      if (!p && !d) return;
      ensureProofCss();
      Array.prototype.forEach.call(slots, function (el) {
        el.innerHTML = '';
        if (p) el.appendChild(buildPromo(p));
        if (d) el.appendChild(buildProof(d, el.getAttribute('data-bgy-proof') || page));
      });
    });
  }
  function proNudge(opts) {
    opts = opts || {};
    // Gunakan URL dari pengaturan admin (bgy_settings key 'lisensi') jika ada
    var settingsUrl = _bgyLinks && httpsUrl((_bgyLinks[page] || {}).buy_url);
    if (settingsUrl) opts = Object.assign({}, opts, { url: settingsUrl });
    if (!opts.url || document.querySelector('.bgyn')) return;
    var key = 'bgy_nudge_' + page, today = new Date().toDateString();
    if (lsGet(key) === today) return;
    lsSet(key, today);
    nudgeShown = true;
    ensureProofCss();
    var check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
    var card = document.createElement('div');
    card.className = 'bgyn';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', 'Tawaran Pro');
    card.innerHTML = '<button type="button" class="bgyn-x" aria-label="Tutup">&times;</button><div class="bgyn-t"></div><ul></ul><div class="bgyn-proof"></div>' +
      '<div class="bgyn-btns"><button type="button" class="bgyn-later">Nanti</button><a class="bgyn-go" target="_blank" rel="noopener">Lihat Pro</a></div>';
    card.querySelector('.bgyn-t').textContent = opts.title || 'Hasilnya jadi! Mau tanpa batas?';
    var ul = card.querySelector('ul');
    (opts.perks || ['Pakai tanpa batas harian']).forEach(function (t) {
      var li = document.createElement('li');
      li.innerHTML = check + '<span></span>';
      li.querySelector('span').textContent = t;
      ul.appendChild(li);
    });
    var go = card.querySelector('.bgyn-go');
    go.href = withUtm(opts.url, 'nudge');
    function close() {
      card.classList.remove('show');
      setTimeout(function () { card.remove(); }, 250);
    }
    go.addEventListener('click', function () { track('nudge', 'Lihat Pro', opts.url); close(); });
    card.querySelector('.bgyn-later').addEventListener('click', function () { track('nudge', 'Nanti', page); close(); });
    card.querySelector('.bgyn-x').addEventListener('click', close);
    Promise.all([loadPromo(), loadProof()]).then(function (res) {
      var slot = card.querySelector('.bgyn-proof');
      if (res[0]) slot.appendChild(buildPromo(res[0]));
      if (res[1]) slot.appendChild(buildProof(res[1], page));
    });
    setTimeout(function () {
      document.body.appendChild(card);
      requestAnimationFrame(function () { card.classList.add('show'); });
      track('nudge', 'shown', page);
    }, opts.delay == null ? 2500 : opts.delay);
  }
  window.bgyProNudge = proNudge;
  // Pengumuman dari /admin (Promo): tampil sekali per pengumuman; "penting" hanya bisa ditutup lewat "Saya mengerti".
  function mountAnn() {
    if (page === 'admin') return;
    loadPromo().then(function (p) {
      var a = p && p.ann;
      if (!a || lsGet('bgy_ann_seen') === a.id || document.querySelector('.bgyn')) return;
      ensureProofCss();
      var card = document.createElement('div');
      card.className = 'bgyn';
      card.setAttribute('role', a.penting ? 'alertdialog' : 'dialog');
      card.setAttribute('aria-label', 'Pengumuman');
      card.innerHTML = (a.penting ? '' : '<button type="button" class="bgyn-x" aria-label="Tutup">&times;</button>') +
        '<div class="bgyn-t"></div><p style="margin:8px 0 0;font-size:13.5px;line-height:1.5;white-space:pre-line;"></p>' +
        '<div class="bgyn-btns"><button type="button" class="bgyn-go">' + (a.penting ? 'Saya mengerti' : 'Tutup') + '</button></div>';
      card.querySelector('.bgyn-t').textContent = a.penting ? 'Pengumuman penting' : 'Pengumuman';
      card.querySelector('p').textContent = a.text;
      function close() {
        lsSet('bgy_ann_seen', a.id);
        card.classList.remove('show');
        setTimeout(function () { card.remove(); }, 250);
      }
      card.querySelector('.bgyn-go').addEventListener('click', close);
      var x = card.querySelector('.bgyn-x');
      if (x) x.addEventListener('click', close);
      document.body.appendChild(card);
      requestAnimationFrame(function () { card.classList.add('show'); });
    });
  }
  // bgyBuyUrl(tool?) → URL beli dari settings admin, atau null (tool pakai fallback hardcode)
  window.bgyBuyUrl = function (tool) {
    var t = tool || page;
    return (_bgyLinks && httpsUrl((_bgyLinks[t] || {}).buy_url)) || null;
  };

  /* ---- 8. Galeri contoh hasil ----
     <div data-bgy-contoh="/soal/contoh/hal-{n}.webp" data-bgy-count="5" data-bgy-title="Contoh hasil Buat Soal"></div>
     {n} diganti 01, 02, ... */
  var contohCss = [
    '.bgyc-card{display:flex;align-items:center;gap:12px;width:100%;padding:10px 12px;border:1.5px solid rgba(14,165,160,.35);border-radius:12px;',
    'background:rgba(14,165,160,.06);color:inherit;font:inherit;text-align:left;cursor:pointer;box-sizing:border-box;}',
    '.bgyc-card:hover{border-color:#0ea5a0;}',
    '.bgyc-card img{flex:none;width:52px;height:72px;object-fit:cover;object-position:top;border-radius:6px;border:1px solid rgba(127,127,127,.25);background:#fff;}',
    '.bgyc-card b{display:block;font-size:14px;}',
    '.bgyc-card span{display:block;font-size:12.5px;opacity:.75;margin-top:2px;}',
    '.bgyc-bg{position:fixed;inset:0;z-index:2147483000;background:#0f172a;display:flex;flex-direction:column;font-family:inherit;}',
    '.bgyc-top{display:flex;align-items:center;gap:10px;padding:10px 12px;color:#fff;font-size:14px;font-weight:700;}',
    '.bgyc-top span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
    '.bgyc-btn{flex:none;min-width:44px;height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;}',
    '.bgyc-btn:disabled{opacity:.3;}',
    '.bgyc-view{flex:1;overflow:auto;padding:0 12px;display:flex;justify-content:center;align-items:flex-start;touch-action:pan-y;}',
    '.bgyc-view img{width:100%;max-width:760px;height:auto;border-radius:6px;background:#fff;}',
    '.bgyc-nav{display:flex;align-items:center;justify-content:center;gap:16px;padding:10px 12px calc(12px + env(safe-area-inset-bottom));color:#fff;font-size:14px;font-weight:700;}',
    'body.dark .bgyc-card{background:rgba(94,234,212,.06);}'
  ].join('');
  function contohUrl(pattern, n) { return pattern.replace('{n}', (n < 10 ? '0' : '') + n); }
  function openContoh(pattern, count, title) {
    var i = 1;
    var bg = document.createElement('div');
    bg.className = 'bgyc-bg';
    bg.setAttribute('role', 'dialog');
    bg.setAttribute('aria-modal', 'true');
    bg.innerHTML = '<div class="bgyc-top"><span></span><button type="button" class="bgyc-btn bgyc-x" aria-label="Tutup">&times;</button></div>' +
      '<div class="bgyc-view"><img alt=""/></div>' +
      '<div class="bgyc-nav"><button type="button" class="bgyc-btn bgyc-prev" aria-label="Halaman sebelumnya">&#8249;</button><b></b><button type="button" class="bgyc-btn bgyc-next" aria-label="Halaman berikutnya">&#8250;</button></div>';
    bg.querySelector('.bgyc-top span').textContent = title;
    var img = bg.querySelector('img'), info = bg.querySelector('.bgyc-nav b'), view = bg.querySelector('.bgyc-view');
    var prev = bg.querySelector('.bgyc-prev'), next = bg.querySelector('.bgyc-next');
    function go(n) {
      i = Math.max(1, Math.min(count, n));
      img.src = contohUrl(pattern, i);
      img.alt = title + ' halaman ' + i;
      info.textContent = i + ' / ' + count;
      prev.disabled = i === 1;
      next.disabled = i === count;
      view.scrollTop = 0;
      if (i < count) new Image().src = contohUrl(pattern, i + 1);
    }
    function close() { document.removeEventListener('keydown', onKey); bg.remove(); }
    function onKey(e) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(i + 1);
      else if (e.key === 'ArrowLeft') go(i - 1);
    }
    prev.addEventListener('click', function () { go(i - 1); });
    next.addEventListener('click', function () { go(i + 1); });
    bg.querySelector('.bgyc-x').addEventListener('click', close);
    var sx = null;
    view.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    view.addEventListener('touchend', function (e) {
      if (sx == null) return;
      var dx = e.changedTouches[0].clientX - sx;
      sx = null;
      if (Math.abs(dx) > 60) go(i + (dx < 0 ? 1 : -1));
    });
    document.addEventListener('keydown', onKey);
    document.body.appendChild(bg);
    go(1);
    track('contoh', 'open', pattern);
  }
  function mountContoh() {
    var slots = document.querySelectorAll('[data-bgy-contoh]');
    if (!slots.length) return;
    if (!document.getElementById('bgyc-css')) {
      var st = document.createElement('style');
      st.id = 'bgyc-css';
      st.textContent = contohCss;
      document.head.appendChild(st);
    }
    Array.prototype.forEach.call(slots, function (el) {
      var pattern = el.getAttribute('data-bgy-contoh');
      var count = Math.max(1, parseInt(el.getAttribute('data-bgy-count'), 10) || 1);
      var title = el.getAttribute('data-bgy-title') || 'Contoh hasil';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'bgyc-card';
      b.innerHTML = '<img alt="" loading="lazy"/><span><b></b><span></span></span>';
      b.querySelector('img').src = contohUrl(pattern, 1);
      b.querySelector('b').textContent = title;
      b.querySelector('span span').textContent = 'Lihat ' + count + ' halaman hasil asli sebelum mencoba';
      b.addEventListener('click', function () { openContoh(pattern, count, title); });
      el.innerHTML = '';
      el.appendChild(b);
    });
  }

  /* ---- 9. Ukuran sentuh & teks yang nyaman di HP (semua tool) ---- */
  var TOUCH_CSS = '@media (max-width:640px){' +
    'body :is(input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=color]):not([type=hidden]),select)' +
    ':not(#previewBox *):not(.pk-preview *):not(.pin-input){min-height:42px;font-size:15px;}' +
    'body textarea:not(#previewBox *):not(.pk-preview *){font-size:15px;}' +
    ':is(.hdr-btn,.hdr-menu-btn,#darkBtn,#darkToggle,#menuBtn,.theme-btn,#btn-theme-toggle,#btn-hamburger){min-width:40px;min-height:40px;}' +
    ':is(.filter-btn,.chip,.pk-btn,.pk-tab,.preset-chip,.btn-sm,.tp-copy,.materi-mode-btn,.btn-pilih-semua,.btn-guide,#btnPrev,#btnNext,#prevPage,#nextPage):not(#previewBox *){min-height:40px;}' +
    '}';
  function mountTouch() {
    var st = document.createElement('style');
    st.id = 'bgy-touch-css';
    st.textContent = TOUCH_CSS;
    document.head.appendChild(st);
  }

  /* ---- 10. Statistik pemakaian anonim (tab Statistik di /admin) ----
     ID acak per browser, tanpa nama/email/IP. "open" maks 1x/hari per tool. */
  function visitorId() {
    var id = lsGet('bgy_vid');
    if (!/^[0-9a-f-]{36}$/.test(id || '')) {
      id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
        : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
      lsSet('bgy_vid', id);
    }
    return id;
  }
  function usage(event) {
    if (page === 'admin' || !window.fetch) return;
    try {
      fetch(SB_URL + '/rest/v1/rpc/bgy_track', {
        method: 'POST',
        keepalive: true,
        headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_tool: (page || 'home').slice(0, 40), p_event: event, p_vid: visitorId() })
      }).catch(function () {});
    } catch (e) {}
  }
  var lastHasil = 0;
  function usageHasil() {
    if (Date.now() - lastHasil < 20000) return;
    lastHasil = Date.now();
    usage('hasil');
  }
  function mountUsage() {
    var key = 'bgy_trk_open_' + page, today = new Date().toDateString();
    if (lsGet(key) !== today) { lsSet(key, today); usage('open'); }
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href*="lynk.id"],a[data-bgy-buy]');
      if (a) usage('pro');
    }, true);
  }
  window.bgyUsage = usage;

  function mount() {
    mountTouch();
    limitInstallBanner();
    mountUsage();
    adaptHeader();
    mountAdminTap();
    mountAnn();
    revealOnScroll();
    mountMenu();
    mountProof();
    mountContoh();
    // Halaman dengan navbar bawah sudah punya tombol Tools, jadi bar Info (teks jalan) tidak dipasang.
    if (items.length < 2 || page === 'home' || !NAV_SKIP.test(here)) return;
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var wrap = document.createElement('div');
    wrap.className = 'bgyi-wrap';
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', 'Info tools Bantu Guru Yuk');
    var badge = document.createElement('span');
    badge.className = 'bgyi-badge';
    badge.textContent = 'Info';
    var box = document.createElement('div');
    box.className = 'bgyi-box';
    var track = document.createElement('div');
    track.className = 'bgyi-track';
    var slides = items.map(function (it, i) {
      var el = makeItem(it, false);
      if (i === 0) el.classList.add('bgyi-active');
      track.appendChild(el);
      return el;
    });
    items.forEach(function (it) { track.appendChild(makeItem(it, true)); });
    box.appendChild(track);
    wrap.appendChild(badge);
    wrap.appendChild(box);

    var slot = document.querySelector('[data-bgy-info]');
    var footer = document.querySelector('footer');
    if (slot) slot.appendChild(wrap);
    else if (footer) footer.parentNode.insertBefore(wrap, footer);
    else document.body.appendChild(wrap);
    dockBar(wrap, slot);

    var wide = window.matchMedia('(min-width: 768px)');
    function setSpeed() {
      if (wide.matches && track.scrollWidth) {
        track.style.setProperty('--bgyi-dur', Math.max(20, track.scrollWidth / 2 / MARQUEE_PX_PER_SEC) + 's');
      }
    }
    if ('ResizeObserver' in window) new ResizeObserver(setSpeed).observe(track);
    else window.addEventListener('load', setSpeed);
    if (wide.addEventListener) wide.addEventListener('change', setSpeed);

    var paused = false;
    wrap.addEventListener('mouseenter', function () { paused = true; });
    wrap.addEventListener('mouseleave', function () { paused = false; });
    wrap.addEventListener('focusin', function () { paused = true; });
    wrap.addEventListener('focusout', function () { paused = false; });

    var i = 0;
    setInterval(function () {
      if (paused || wide.matches) return;
      slides[i].classList.remove('bgyi-active');
      i = (i + 1) % slides.length;
      slides[i].classList.add('bgyi-active');
    }, ROTATE_MS);
  }


  /* ---- 5. Navbar bawah: Tools · Soal · Beranda · Modul · LKPD ---- */
  var NAV_SKIP = /^\/(admin|k|sandi)(\/|$)/;
  var NAV_ICONS = {
    tools: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };
  var NAV_ITEMS = [
    { key: 'tools', label: 'Tools' },
    { key: 'soal', label: 'Soal', path: '/soal', icon: ICONS.soal },
    { key: 'home', label: 'Beranda', path: '/', icon: NAV_ICONS.home },
    { key: 'modul', label: 'Modul', path: '/modul-ajar', icon: ICONS.modul },
    { key: 'lkpd', label: 'LKPD', path: '/lkpd', icon: ICONS.lkpd }
  ];
  var ALL_TOOLS = [
    ['Draft TP', 'Tujuan Pembelajaran siap e-Rapor', '/draft-tp/', '<path d="M13 5h8" /><path d="M13 12h8" /><path d="M13 19h8" /><path d="m3 17 2 2 4-4" /><path d="m3 7 2 2 4-4" />', 'Persiapan Mengajar'],
    ['Galeri Prompt', 'Prompt gambar siap salin', '/prompt/', '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>', 'Persiapan Mengajar'],
    ['Modul Kokurikuler', 'Sesuai Panduan Kokurikuler 2025', '/kokurikuler/', '<path d="m11 17 2 2a1 1 0 1 0 3-3" /><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" /><path d="m21 3 1 11h-2" /><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" /><path d="M3 4h8" />', 'Pembelajaran'],
    ['Katrol Nilai', 'Hitung & katrol nilai otomatis', '/katrol-nilai/', '<path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />', 'Administrasi'],
    ['Teks Sekolah', 'Undangan rapor & surat, sekali klik', '/teks-sekolah/', '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />', 'Administrasi'],
    ['Simpan Sandi', 'Akun digital guru, aman & offline', '/sandi/', '<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" /><circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />', 'Administrasi'],
    ['Buat Jadwal', 'Jadwal pelajaran tanpa bentrok', 'https://bjadwal.bantuguruyuk.web.id', '<path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M8 13h.01" /><path d="M12 13h.01" /><path d="M16 13h.01" /><path d="M8 17h.01" /><path d="M12 17h.01" /><path d="M16 17h.01" />', 'Administrasi'],
    ['PDF Tools', 'Gabung, kompres & TTD PDF', '/pdf/', '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>', 'Tools Lainnya'],
    ['Catatan Wali Kelas', 'Catatan rapor sapaan Ananda', '/catatan-walas/', '<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>', 'Administrasi'],
    ['Acak Kelas', 'Kelompok & roda nama siswa', '/acak/', '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', 'Tools Lainnya'],
    ['Foto Tools', 'Kompres foto & pas foto', '/foto/', '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/>', 'Tools Lainnya'],
    ['Presensi', 'Presensi siswa & presensi guru', '/presensi/', '<rect width="8" height="4" x="8" y="2" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="m9 14 2 2 4-4" />', 'Web Lainnya'],
    ['Game IFP', 'Main game atau buat prompt game', '/game-ifp/', '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.885 8.06A2 2 0 0 0 3.8 19c.786 0 1.524-.388 1.968-1.036L7.4 15.6a1 1 0 0 1 .826-.43h7.548a1 1 0 0 1 .826.43l1.632 2.364A2.39 2.39 0 0 0 20.2 19a2 2 0 0 0 1.983-2.35l-.885-8.06A4 4 0 0 0 17.32 5z"/>', 'Web Lainnya'],
    ['CBT Yuk', 'Ujian online untuk siswa', 'https://cbt-yuk.web.id', '<path d="m9 10 2 2 4-4"/><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M12 17v4"/><path d="M8 21h8"/>', 'Web Lainnya'],
    ['Wali Kelas', 'Administrasi wali kelas', 'https://wkelas.web.id', '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', 'Web Lainnya'],
    ['SPMB Zone', 'Halaman SPMB sekolah', 'https://spmbz.web.id', '<path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10"/><path d="M18 5v17"/><path d="m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6"/><path d="M6 5v17"/><circle cx="12" cy="9" r="2"/>', 'Web Lainnya']
  ];
  var navCss = [
    '.bgnv{position:fixed!important;left:0;right:0;bottom:0;top:auto;z-index:950;display:flex!important;box-sizing:content-box;height:58px;margin:0;width:auto;transform:none;zoom:1;background:#fff;border-top:1px solid #e2e8f0;',
    'box-shadow:0 -4px 16px rgba(0,0,0,.06);padding-bottom:env(safe-area-inset-bottom);font-family:inherit;}',
    '.bgnv a,.bgnv button{flex:1;min-width:0;height:58px;min-height:0;margin:0;padding:0;border-radius:0;box-shadow:none;letter-spacing:0;text-transform:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;',
    'font-family:inherit;font-size:12px;font-weight:600;line-height:1.2;color:#64748b;text-decoration:none;background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent;}',
    '.bgnv svg{width:22px;height:22px;padding:3px 12px;box-sizing:content-box;border-radius:12px;}',
    '.bgnv .on{color:#0d7a8a;}.bgnv .on svg{background:#e6f6f5;}',
    'html.bgnv-on body{padding-bottom:calc(58px + env(safe-area-inset-bottom))!important;}',
    'html.bgnv-on.bgyi-docked body{padding-bottom:calc(104px + env(safe-area-inset-bottom))!important;}',
    'html.bgnv-on.bgyi-docked .bgyi-wrap{bottom:calc(58px + env(safe-area-inset-bottom))!important;height:46px!important;padding-bottom:0!important;}',
    'html.bgnv-on #toast,html.bgnv-on .toast,html.bgnv-on .bgym-toast{bottom:calc(120px + env(safe-area-inset-bottom))!important;}',
    '.bgnv-sheet{position:fixed;inset:0;z-index:960;background:rgba(15,23,42,.5);display:none;}',
    '.bgnv-sheet.open{display:block;}',
    '.bgnv-panel{position:absolute;left:0;top:0;bottom:0;width:min(300px,82vw);background:#fbf8f1;overflow-y:auto;overscroll-behavior:contain;',
    'padding-bottom:calc(76px + env(safe-area-inset-bottom));box-shadow:4px 0 24px rgba(0,0,0,.18);animation:bgnvIn .25s cubic-bezier(.22,1,.36,1);}',
    '@keyframes bgnvIn{from{transform:translateX(-100%);}to{transform:none;}}',
    '.bgnv-head{display:flex;align-items:center;gap:12px;padding:20px 16px 16px 20px;border-bottom:1px solid #e6e0d3;}',
    '.bgnv-logo{width:44px;height:44px;flex:none;border-radius:12px;background:#fff;border:1px solid #e6e0d3;overflow:hidden;}',
    '.bgnv-logo img{width:100%;height:100%;object-fit:contain;display:block;}',
    '.bgnv-name{flex:1;min-width:0;font-weight:700;font-size:15px;color:#14161a;line-height:1.2;}',
    '.bgnv-name small{display:block;margin-top:3px;font-size:12px;font-weight:500;letter-spacing:.4px;color:#4a4f57;}',
    '.bgnv-head button{width:40px;height:40px;flex:none;border:0;background:#fff;border:1px solid #e6e0d3;border-radius:999px;color:#14161a;cursor:pointer;display:flex;align-items:center;justify-content:center;}',
    '.bgnv-sec{display:flex;align-items:center;gap:8px;padding:18px 20px 6px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#4a4f57;}',
    '.bgnv-sec::after{content:"";flex:1;height:1px;background:#e6e0d3;}',
    '.bgnv-grid a{display:flex;align-items:center;gap:12px;margin:2px 12px;padding:8px 12px;min-height:44px;border-radius:10px;',
    'color:#14161a;font-size:15px;font-weight:600;text-decoration:none;}',
    '.bgnv-grid a:active,.bgnv-grid a:hover{background:#f1ece0;}',
    '.bgnv-ic{flex:none;width:34px;height:34px;border-radius:9px;background:#f1ece0;color:#0b7f7b;display:flex;align-items:center;justify-content:center;}',
    '.bgnv-ic svg{width:18px;height:18px;}',
    'html.bgnv-on footer{display:none!important;}',
    '.bgnv{transition:transform .28s cubic-bezier(.22,1,.36,1);}html.bgnv-off .bgnv{transform:translateY(calc(100% + 2px))!important;}',
    '.bgnv-tog{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:951;width:48px;height:48px;border-radius:50%;border:0;padding:0;display:flex;align-items:center;justify-content:center;cursor:grab;touch-action:none;background:#0ea5a0;color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.9),0 6px 18px rgba(13,122,138,.45);transition:bottom .28s cubic-bezier(.22,1,.36,1),opacity .2s;-webkit-tap-highlight-color:transparent;user-select:none;}',
    'html.bgnv-off .bgnv-tog.ajak::before,html.bgnv-off .bgnv-tog.ajak::after{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid #0ea5a0;animation:bgnvAjak 1.8s ease-out infinite;pointer-events:none;}.bgnv-tog.ajak::after{animation-delay:.9s;}html.bgnv-off .bgnv-tog.ajak svg{animation:bgnvGoyang 1.8s ease-in-out infinite;}',
    '.bgnv-lbl{position:absolute;top:50%;transform:translateY(-50%);right:calc(100% + 10px);white-space:nowrap;background:#0b7f7b;color:#fff;font-size:13px;font-weight:700;padding:7px 12px;border-radius:999px;box-shadow:0 6px 16px rgba(0,0,0,.18);pointer-events:none;animation:bgnvLbl .35s ease-out both;transition:opacity .35s}.bgnv-lbl.pergi{opacity:0}.bgnv-tog.kiri .bgnv-lbl{right:auto;left:calc(100% + 10px)}html.bgnv-on .bgnv-lbl{display:none}@keyframes bgnvLbl{from{opacity:0;transform:translate(6px,-50%)}to{opacity:1;transform:translateY(-50%)}}',
    'html.bgnv-off .bgnv-tog.ajak2::before{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #0ea5a0;animation:bgnvAjak2 2.6s ease-out infinite;pointer-events:none;}@keyframes bgnvAjak2{from{transform:scale(1);opacity:.6}to{transform:scale(1.45);opacity:0}}@keyframes bgnvAjak{from{transform:scale(1);opacity:.9}to{transform:scale(1.9);opacity:0}}@keyframes bgnvGoyang{0%,70%,100%{transform:none}78%{transform:rotate(-14deg)}86%{transform:rotate(12deg)}94%{transform:rotate(-6deg)}}',
    '.bgnv-tog svg{width:22px;height:22px;pointer-events:none;}.bgnv-tog.drag{transition:none;cursor:grabbing;transform:scale(1.08);}',
    'html.bgnv-on .rk-nav,html.bgnv-on .nav-wrap,html.bgnv-on .bnav,html.bgnv-off .rk-nav,html.bgnv-off .nav-wrap,html.bgnv-off .bnav{padding-right:72px!important;}',
    'html.bgnv-on .bgnv-tog:not(.moved){bottom:calc(70px + env(safe-area-inset-bottom));}',
    'html.bgnv-off .bgnv-tog{background:#fff;color:#7b8189;opacity:.82;box-shadow:0 0 0 2px #c9ced4,0 4px 12px rgba(0,0,0,.14);}html.bgnv-off .bgnv-tog.ajak,html.bgnv-off .bgnv-tog.ajak2{color:#0b7f7b;opacity:1;box-shadow:0 0 0 3px #0ea5a0,0 6px 18px rgba(0,0,0,.2);}html.bgnv-off .bgnv-tog:hover{opacity:1;color:#0b7f7b;}',
    'body.dark .bgnv-tog,[data-theme="dark"] .bgnv-tog{box-shadow:0 0 0 3px #1a1d21,0 6px 18px rgba(0,0,0,.5);}html.bgnv-off body.dark .bgnv-tog{background:#1a1d21;color:#2dd4bf;}',
    'body.dark .bgnv-panel,[data-theme="dark"] .bgnv-panel{background:#111315;}body.dark .bgnv-name,body.dark .bgnv-grid a,body.dark .bgnv-head button{color:#f3f1ec;}body.dark .bgnv-head button,body.dark .bgnv-logo{background:#1a1d21;border-color:#2a2e33;}body.dark .bgnv-head,body.dark .bgnv-sec::after{border-color:#2a2e33;background-color:transparent;}body.dark .bgnv-sec::after{background:#2a2e33;}body.dark .bgnv-sec,body.dark .bgnv-name small{color:#b4b8be;}body.dark .bgnv-ic{background:#23272c;color:#5eead4;}body.dark .bgnv-grid a:hover{background:#23272c;}'+
    'body.dark .bgnv,[data-theme="dark"] .bgnv{background:#0f172a;border-color:#1e293b;}',
    'body.dark .bgnv a,body.dark .bgnv button,[data-theme="dark"] .bgnv a,[data-theme="dark"] .bgnv button{color:#94a3b8;}',
    'body.dark .bgnv .on,[data-theme="dark"] .bgnv .on{color:#2dd4bf;}body.dark .bgnv .on svg,[data-theme="dark"] .bgnv .on svg{background:#134e4a;}',
    'html.bgnv-on .bgyn{bottom:calc(116px + env(safe-area-inset-bottom))!important;}',
    'html.bgnv-on #mobMenu{display:none!important;}',
    'html.bgnv-on #sidebar{padding-bottom:calc(76px + env(safe-area-inset-bottom));}',
    '@media print{.bgnv,.bgnv-sheet{display:none!important;}}'
  ].join('');
  function svgIcon(d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  }
  function isHere(path) {
    return path === '/' ? here === '/' : (here === path || here.indexOf(path + '/') === 0);
  }
  function mountNav() {
    if (NAV_SKIP.test(here) || !/(^|\.)bantuguruyuk\.web\.id$|^localhost$|^127\.0\.0\.1$/.test(location.hostname) || document.querySelector('.bgnv')) return;
    var st = document.createElement('style');
    st.textContent = navCss;
    document.head.appendChild(st);
    var sheet = document.createElement('div');
    sheet.className = 'bgnv-sheet';
    sheet.innerHTML = '<div class="bgnv-panel" role="dialog" aria-label="Tools"><div class="bgnv-head"><span class="bgnv-logo"><img src="/img/logo-bgy.webp?v=3" alt=""></span>' +
      '<span class="bgnv-name">Bantu Guru Yuk<small>Semua tool untuk guru</small></span><button type="button" aria-label="Tutup">' +
      svgIcon(NAV_ICONS.x) + '</button></div><div class="bgnv-grid"></div></div>';
    var grid = sheet.querySelector('.bgnv-grid'), lastGroup = '';
    // Kelompokkan per kategori sesuai urutan kategori pertama muncul, supaya judul tidak berulang.
    var grupUrut = [];
    ALL_TOOLS.forEach(function (t) { if (grupUrut.indexOf(t[4]) < 0) grupUrut.push(t[4]); });
    ALL_TOOLS.slice().sort(function (a, b) { return grupUrut.indexOf(a[4]) - grupUrut.indexOf(b[4]); }).forEach(function (t) {
      if (t[2].charAt(0) === '/' && isHere(t[2].replace(/\/$/, ''))) return;
      if (t[4] !== lastGroup) {
        lastGroup = t[4];
        var sec = document.createElement('div');
        sec.className = 'bgnv-sec';
        sec.textContent = t[4];
        grid.appendChild(sec);
      }
      var a = document.createElement('a');
      a.href = t[2];
      var luar = /^https?:/.test(t[2]);
      if (luar) { a.target = '_blank'; a.rel = 'noopener'; }
      a.innerHTML = '<span class="bgnv-ic">' + svgIcon(t[3]) + '</span><span></span>' +
        (luar ? '<span style="margin-left:auto;opacity:.6;display:flex">' + svgIcon('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>').replace('<svg ', '<svg width="14" height="14" ') + '</span>' : '');
      a.children[1].textContent = t[0];
      a.addEventListener('click', function () { track('nav', t[0], t[2]); });
      grid.appendChild(a);
    });
    function close() { sheet.classList.remove('open'); }
    sheet.addEventListener('click', function (e) { if (e.target === sheet) close(); });
    sheet.querySelector('.bgnv-head button').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    var nav = document.createElement('div');
    nav.setAttribute('role', 'navigation');
    nav.className = 'bgnv';
    nav.setAttribute('aria-label', 'Navigasi utama');
    NAV_ITEMS.forEach(function (it) {
      var el;
      if (it.key === 'tools') {
        el = document.createElement('button');
        el.type = 'button';
        el.addEventListener('click', function () {
          track('nav', 'Tools', '');
          // Beranda punya menu samping sendiri: tombol Tools membukanya, tombol hamburger disembunyikan.
          if (document.getElementById('sidebar') && typeof window.openSidebar === 'function') window.openSidebar();
          else sheet.classList.add('open');
        });
      } else {
        el = document.createElement('a');
        el.href = it.path === '/' ? '/' : it.path + '/';
        if (isHere(it.path)) { el.className = 'on'; el.setAttribute('aria-current', 'page'); }
        el.addEventListener('click', function () { track('nav', it.label, it.path); });
      }
      el.innerHTML = svgIcon(it.icon || NAV_ICONS[it.key]) + '<span>' + it.label + '</span>';
      nav.appendChild(el);
    });
    document.body.appendChild(nav);
    document.body.appendChild(sheet);
    var H = document.documentElement, tog = document.createElement('button');
    tog.type = 'button'; tog.className = 'bgnv-tog';
    tog.innerHTML = svgIcon('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>');
    function setNav(on) {
      H.classList.toggle('bgnv-on', on); H.classList.toggle('bgnv-off', !on);
      tog.setAttribute('aria-pressed', on ? 'true' : 'false');
      tog.setAttribute('aria-label', on ? 'Sembunyikan menu bawah' : 'Tampilkan menu bawah');
      tog.title = tog.getAttribute('aria-label');
    }
    var off = true; try { off = localStorage.getItem('bgy_nav_off') !== '0'; } catch (e) {}
    // Tiap kali halaman dibuka (menu mati): denyut kuat + label "Ketuk untuk buka menu" yang tetap tampil sampai tombol ditekan.
    tog.classList.add('ajak');
    if (off) {
      var lbl = document.createElement('span'); lbl.className = 'bgnv-lbl'; lbl.textContent = 'Ketuk untuk buka menu';
      tog.appendChild(lbl);
    }
    setTimeout(function () { tog.classList.replace('ajak', 'ajak2'); }, 10000);
    setNav(!off);
    var POS = 'bgy_nav_tog_pos', dr = null, geser = false;
    function taruh(x, y) {
      var w = tog.offsetWidth || 48, m = 8;
      var VW = document.documentElement.clientWidth || innerWidth, VH = document.documentElement.clientHeight || innerHeight;
      x = Math.max(m, Math.min(VW - w - m, x)); y = Math.max(m, Math.min(VH - w - m, y));
      tog.style.left = x + 'px'; tog.classList.toggle('kiri', x < document.documentElement.clientWidth / 2); tog.style.top = y + 'px'; tog.style.right = 'auto'; tog.style.bottom = 'auto';
      tog.classList.add('moved');
    }
    try { var ps = JSON.parse(localStorage.getItem(POS) || 'null'); if (ps) taruh(ps.x * document.documentElement.clientWidth, ps.y * document.documentElement.clientHeight); } catch (e) {}
    tog.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') e.preventDefault();
      var r = tog.getBoundingClientRect(); dr = { dx: e.clientX - r.left, dy: e.clientY - r.top, sx: e.clientX, sy: e.clientY }; geser = false;
      try { tog.setPointerCapture(e.pointerId); } catch (_) {}
    });
    tog.addEventListener('pointermove', function (e) {
      if (!dr) return;
      if (!geser && Math.abs(e.clientX - dr.sx) + Math.abs(e.clientY - dr.sy) < 8) return;
      geser = true; tog.classList.add('drag'); taruh(e.clientX - dr.dx, e.clientY - dr.dy);
    });
    function lepas() {
      if (!dr) return; dr = null; tog.classList.remove('drag');
      if (geser) { var r = tog.getBoundingClientRect(), VWx = document.documentElement.clientWidth, x = r.left + r.width / 2 < VWx / 2 ? 8 : VWx - r.width - 8;
        taruh(x, r.top); try { localStorage.setItem(POS, JSON.stringify({ x: x / VWx, y: r.top / document.documentElement.clientHeight })); } catch (_) {} }
    }
    tog.addEventListener('dragstart', function (e) { e.preventDefault(); });
    tog.addEventListener('pointerup', lepas); tog.addEventListener('pointercancel', lepas);
    addEventListener('resize', function () { if (tog.classList.contains('moved')) { var r = tog.getBoundingClientRect(); taruh(r.left, r.top); } });
    tog.addEventListener('click', function (e) {
      if (geser) { geser = false; e.preventDefault(); return; }
      if (tog.classList.contains('ajak')) tog.classList.replace('ajak', 'ajak2');
      var l0 = tog.querySelector('.bgnv-lbl'); if (l0) l0.remove();
      var on = !H.classList.contains('bgnv-on'); setNav(on);
      try { localStorage.setItem('bgy_nav_off', on ? '0' : '1'); } catch (e) {}
      track('nav', on ? 'Menu bawah on' : 'Menu bawah off', '');
    });
    document.body.appendChild(tog);
  }


  /* ---- Traktir Pak Choy (QRIS). Diatur di /admin > Promo, bgy_settings key 'traktir'. ---- */
  var CUP = '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>';
  var TRAKTIR_GAP_DAYS = 3;
  var traktirData = null;
  function traktirSetting() {
    if (!traktirData) {
      traktirData = fetch(SB_URL + '/rest/v1/bgy_settings?key=eq.traktir&select=value', { headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY } })
        .then(function (r) { return r.ok ? r.json() : []; })
        .then(function (rows) { var v = rows && rows[0] && rows[0].value; return v && v.aktif && v.qris ? v : null; })
        .catch(function () { return null; });
    }
    return traktirData;
  }
  function qrisCrc(s) {
    var c = 0xFFFF;
    for (var i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (var j = 0; j < 8; j++) c = (c & 0x8000) ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; }
    return ('000' + c.toString(16).toUpperCase()).slice(-4);
  }
  // QRIS statis -> dinamis dengan nominal (tag 54), CRC dihitung ulang.
  function qrisAmount(base, amount) {
    var list = [], i = 0;
    while (i + 4 <= base.length) { var tag = base.substr(i, 2), n = parseInt(base.substr(i + 2, 2), 10); if (isNaN(n)) break; list.push([tag, base.substr(i + 4, n)]); i += 4 + n; }
    list = list.filter(function (x) { return x[0] !== '54' && x[0] !== '63'; });
    if (!amount) return base;
    list.forEach(function (x) { if (x[0] === '01') x[1] = '12'; });
    var at = list.findIndex(function (x) { return x[0] > '54'; });
    list.splice(at < 0 ? list.length : at, 0, ['54', String(amount)]);
    var s = list.map(function (x) { return x[0] + ('0' + x[1].length).slice(-2) + x[1]; }).join('') + '6304';
    return s + qrisCrc(s);
  }
  var qrLib = null;
  function needQr() {
    if (!qrLib) qrLib = new Promise(function (res, rej) {
      if (window.qrcode) return res(window.qrcode);
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';
      s.onload = function () { res(window.qrcode); };
      s.onerror = function () { qrLib = null; rej(new Error('qr')); };
      document.head.appendChild(s);
    });
    return qrLib;
  }
  function rupiah(n) { return 'Rp' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  var traktirCss = [
    '.bgyt-bg{position:fixed;inset:0;z-index:100000;background:rgba(15,23,42,.6);display:flex;align-items:center;justify-content:center;padding:16px;font-family:inherit}',
    '.bgyt{background:#fff;color:#1e293b;border-radius:18px;width:100%;max-width:380px;max-height:calc(100vh - 32px);overflow:auto;padding:20px 18px 16px;position:relative;box-shadow:0 12px 40px rgba(0,0,0,.3);text-align:center}',
    '.bgyt-x{position:absolute;top:8px;right:8px;width:40px;height:40px;border:none;background:none;color:#64748b;cursor:pointer;display:flex;align-items:center;justify-content:center;border-radius:10px}',
    '.bgyt-ic{width:52px;height:52px;border-radius:16px;margin:0 auto 8px;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;display:flex;align-items:center;justify-content:center}',
    '.bgyt-ic svg{width:28px;height:28px}',
    '.bgyt h3{font-size:1.1rem;font-weight:800;margin:0 0 6px}',
    '.bgyt p{font-size:.85rem;color:#475569;line-height:1.5;margin:0 0 12px}',
    '.bgyt-nom{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px}',
    '.bgyt-nom button{min-height:42px;padding:0 14px;border-radius:10px;border:1.5px solid #e2e8f0;background:#f8fafc;color:#1e293b;font-weight:800;font-size:.88rem;cursor:pointer;font-family:inherit}',
    '.bgyt-nom button.on{border-color:#0ea5a0;background:rgba(14,165,160,.12);color:#0d7a8a}',
    '.bgyt-qr{width:230px;max-width:100%;aspect-ratio:1;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;padding:8px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:.8rem;color:#64748b}',
    '.bgyt-qr img{width:100%;height:100%;image-rendering:pixelated}',
    '.bgyt-amt{font-weight:800;font-size:1rem;margin:8px 0 2px}',
    '.bgyt-nm{font-size:.75rem;color:#64748b;margin-bottom:10px}',
    '.bgyt-save{width:100%;min-height:46px;border:none;border-radius:12px;background:linear-gradient(135deg,#0ea5a0,#0d7a8a);color:#fff;font-weight:800;font-size:.92rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;font-family:inherit}',
    '.bgyt-save svg{width:18px;height:18px}',
    '.bgyt-how{font-size:.75rem;color:#64748b;line-height:1.5;margin-top:10px;text-align:left;background:#f8fafc;border-radius:10px;padding:8px 10px}',
    '.bgyt-chip{position:fixed;left:50%;transform:translate(-50%,20px);bottom:150px;z-index:99990;background:#1e293b;color:#fff;border-radius:14px;padding:6px 6px 6px 14px;display:flex;align-items:center;gap:8px;box-shadow:0 8px 24px rgba(0,0,0,.25);opacity:0;transition:all .35s;font-size:.85rem;font-weight:600;width:max-content;max-width:calc(100vw - 24px);font-family:inherit}',
    '.bgyt-chip span{white-space:nowrap}',
    '.bgyt-chip.show{opacity:1;transform:translate(-50%,0)}',
    '.bgyt-chip svg{width:18px;height:18px;color:#fbbf24;flex:none}',
    '.bgyt-chip .go{min-height:40px;padding:0 12px;border:none;border-radius:10px;background:#f59e0b;color:#1e293b;font-weight:800;cursor:pointer;white-space:nowrap;font-family:inherit;font-size:.82rem}',
    '.bgyt-chip .no{width:40px;height:40px;border:none;background:none;color:#cbd5e1;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:none}'
  ].join('');
  function traktirStyle() {
    if (document.getElementById('bgyt-css')) return;
    var st = document.createElement('style'); st.id = 'bgyt-css'; st.textContent = traktirCss; document.head.appendChild(st);
  }
  var XSVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  function openTraktir(from) {
    traktirSetting().then(function (v) {
      if (!v || document.querySelector('.bgyt-bg')) return;
      track('traktir', 'open', from || '');
      usage('traktir'); // Statistik admin: jendela Traktir dibuka, per tool
      traktirStyle();
      var nominal = (v.nominal && v.nominal.length ? v.nominal : [5000, 10000, 25000]).slice(0, 6);
      var amt = nominal[Math.min(1, nominal.length - 1)];
      var bg = document.createElement('div');
      bg.className = 'bgyt-bg';
      bg.innerHTML = '<div class="bgyt" role="dialog" aria-modal="true" aria-labelledby="bgyt-t">' +
        '<button type="button" class="bgyt-x" aria-label="Tutup">' + XSVG + '</button>' +
        '<div class="bgyt-ic">' + svgIcon(CUP) + '</div><h3 id="bgyt-t"></h3><p></p>' +
        '<div class="bgyt-nom" role="group" aria-label="Pilih nominal"></div>' +
        '<div class="bgyt-qr">Memuat QR...</div><div class="bgyt-amt"></div><div class="bgyt-nm">QRIS a.n. Pak Choy Kreacy · bisa semua e-wallet &amp; m-banking</div>' +
        '<button type="button" class="bgyt-save">' + svgIcon('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>') + '<span>Simpan gambar QR</span></button>' +
        '<div class="bgyt-how">Bayar dari HP yang sama: simpan gambar QR, buka DANA/GoPay/OVO/ShopeePay/m-banking, pilih scan dari galeri. Terima kasih banyak!</div></div>';
      bg.querySelector('h3').textContent = v.judul || 'Traktir Kopi Pak Choy';
      bg.querySelector('p').textContent = v.pesan || 'Semua tools BGY gratis dipakai. Kalau terbantu, boleh traktir kopi supaya BGY terus jalan.';
      var nomBox = bg.querySelector('.bgyt-nom'), qrBox = bg.querySelector('.bgyt-qr'), amtBox = bg.querySelector('.bgyt-amt');
      var opts = nominal.concat([0]);
      opts.forEach(function (n) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = n ? rupiah(n) : 'Bebas';
        b.addEventListener('click', function () { amt = n; draw(); });
        nomBox.appendChild(b);
      });
      var lastUrl = '';
      function draw() {
        Array.prototype.forEach.call(nomBox.children, function (b, i) { b.classList.toggle('on', opts[i] === amt); });
        amtBox.textContent = amt ? rupiah(amt) : 'Nominal bebas (isi sendiri di aplikasi)';
        needQr().then(function (qrcode) {
          var q = qrcode(0, 'M'); q.addData(qrisAmount(v.qris, amt)); q.make();
          var cnt = q.getModuleCount(), cell = 8, pad = 4 * cell, size = cnt * cell + pad * 2;
          var c = document.createElement('canvas'); c.width = size; c.height = size + 70;
          var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#000';
          for (var r = 0; r < cnt; r++) for (var k = 0; k < cnt; k++) if (q.isDark(r, k)) x.fillRect(pad + k * cell, pad + r * cell, cell, cell);
          x.font = 'bold 26px sans-serif'; x.textAlign = 'center';
          x.fillText((amt ? rupiah(amt) : 'Nominal bebas') + ' - Traktir Pak Choy', size / 2, size + 40);
          lastUrl = c.toDataURL('image/png');
          qrBox.innerHTML = '<img alt="QRIS Traktir Pak Choy">';
          qrBox.firstChild.src = lastUrl;
        }).catch(function () { qrBox.textContent = 'QR gagal dimuat. Cek koneksi internet.'; });
      }
      bg.querySelector('.bgyt-save').addEventListener('click', function () {
        if (!lastUrl) return;
        var a = document.createElement('a'); a.href = lastUrl; a.download = 'QRIS-Traktir-Pak-Choy' + (amt ? '-' + amt : '') + '.png';
        document.body.appendChild(a); a.click(); a.remove();
        track('traktir', 'save', String(amt));
        usage('traktir_qr'); // Statistik admin: gambar QR disimpan
      });
      function close() { bg.remove(); document.removeEventListener('keydown', onKey); }
      function onKey(e) { if (e.key === 'Escape') close(); }
      bg.querySelector('.bgyt-x').addEventListener('click', close);
      bg.addEventListener('click', function (e) { if (e.target === bg) close(); });
      document.addEventListener('keydown', onKey);
      document.body.appendChild(bg);
      draw();
    });
  }
  function traktirNudge(delay) {
    if (Date.now() - Number(lsGet('bgy_traktir_last') || 0) < TRAKTIR_GAP_DAYS * 864e5) return;
    traktirSetting().then(function (v) {
      if (!v) return;
      setTimeout(function () {
        if (document.querySelector('.bgyt-chip,.bgyr-bg,.bgyt-bg')) return;
        lsSet('bgy_traktir_last', String(Date.now()));
        traktirStyle();
        var c = document.createElement('div');
        c.className = 'bgyt-chip'; c.setAttribute('role', 'status');
        c.innerHTML = svgIcon(CUP) + '<span>Terbantu? Traktir Pak Choy</span><button type="button" class="go">Traktir</button><button type="button" class="no" aria-label="Tutup">' + XSVG + '</button>';
        function hide() { c.classList.remove('show'); setTimeout(function () { c.remove(); }, 400); }
        c.querySelector('.go').addEventListener('click', function () { hide(); openTraktir('nudge'); });
        c.querySelector('.no').addEventListener('click', hide);
        document.body.appendChild(c);
        requestAnimationFrame(function () { c.classList.add('show'); });
        setTimeout(hide, 12000);
      }, (delay == null ? 1200 : delay) + 1500);
    });
  }
  window.bgyTraktir = openTraktir;
  // Baris "Terbantu? Traktir kopi Pak Choy" di dalam tool: taruh <div data-bgy-traktir></div>,
  // lalu panggil bgyTraktirIsi() kalau elemennya dibuat belakangan. Hanya tampil kalau Traktir aktif.
  var traktirBarisCss = '.bgytr{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:12px;padding:10px 12px;' +
    'border-radius:12px;background:rgba(245,158,11,.08);border:1.5px solid rgba(245,158,11,.35);font-size:13px;font-weight:600;line-height:1.4}' +
    '.bgytr button{min-height:40px;padding:0 14px;border:none;border-radius:10px;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;' +
    'font-weight:800;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-family:inherit}.bgytr svg{width:18px;height:18px}';
  window.bgyTraktirIsi = function (wadah) {
    traktirSetting().then(function (v) {
      if (!v) return;
      var els = (wadah || document).querySelectorAll('[data-bgy-traktir]:not([data-isi])');
      if (!els.length) return;
      if (!document.getElementById('bgytr-css')) {
        var st = document.createElement('style'); st.id = 'bgytr-css'; st.textContent = traktirBarisCss; document.head.appendChild(st);
      }
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        el.setAttribute('data-isi', '1');
        el.className = 'bgytr';
        el.innerHTML = '<span>Terbantu? Traktir kopi Pak Choy</span><button type="button">' + svgIcon(CUP) + '<span>Traktir</span></button>';
        el.querySelector('button').addEventListener('click', function () { openTraktir(page); });
      }
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { window.bgyTraktirIsi(); });
  else window.bgyTraktirIsi();
  window.bgyTraktirReady = function () { return traktirSetting().then(function (v) { return !!v; }); };


  /* ---- Promo Buat Soal (sementara): kartu kecil di bawah layar, maks 2x sehari per perangkat, jeda 3 jam.
     Matikan: PROMO_SOAL.aktif = false. Tidak tampil di Buat Soal & admin, dan berhenti sendiri setelah 'selesai'. ---- */
  var PROMO_SOAL = {
    aktif: true,
    mulai: '2026-12-01T00:00:00+07:00',
    selesai: '2026-12-06T00:00:00+07:00', // sampai Sabtu 5 Des 23.59 WIB
    maksSehari: 2,
    jedaJam: 3,
    url: 'https://www.bantuguruyuk.web.id/soal/',
    kampanye: 'promo-soal-des26',
    varian: [
      { judul: 'Soal ujian akhir semester belum jadi?', isi: 'Buat Soal menyusun soal, kunci jawaban, dan kisi-kisi sekaligus. Tinggal unduh PDF atau Word.', tombol: 'Coba gratis' },
      { judul: 'Bikin soal gak sampai 10 menit', isi: 'Pilih materi, atur jumlah PG, isian, dan uraian. Kunci dan kisi-kisi ikut jadi.', tombol: 'Buat soal sekarang' },
      { judul: 'Paket PRO Buat Soal Rp27.000', isi: 'Aktif 6 bulan, 50 kali generate. Versi gratis tetap bisa dipakai 1 kali sehari.', tombol: 'Lihat paket', v: 'pro' }
    ]
  };
  var promoCss = [
    '.bgyx{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:99980;max-width:400px;margin:0 auto;',
    'background:#fff;color:#1e293b;border:1.5px solid rgba(14,165,160,.35);border-radius:16px;box-shadow:0 12px 32px rgba(15,23,42,.25);',
    'padding:14px 46px 14px 14px;display:flex;gap:12px;align-items:flex-start;font-family:inherit;opacity:0;transform:translateY(16px);transition:opacity .3s,transform .3s}',
    '.bgyx.on{opacity:1;transform:none}',
    'html.bgyi-docked .bgyx{bottom:calc(58px + env(safe-area-inset-bottom))}',
    'html.bgnv-on .bgyx{bottom:calc(70px + env(safe-area-inset-bottom))}',
    'html.bgnv-on.bgyi-docked .bgyx{bottom:calc(116px + env(safe-area-inset-bottom))}',
    '@media (min-width:720px){.bgyx{left:auto;right:20px;margin:0}}',
    '@media (prefers-reduced-motion:reduce){.bgyx{transition:none;transform:none}}',
    '.bgyx-ic{width:44px;height:44px;flex:none;border-radius:12px;background:linear-gradient(135deg,#0ea5a0,#0d7a8a);color:#fff;display:flex;align-items:center;justify-content:center}',
    '.bgyx-ic svg{width:24px;height:24px}',
    '.bgyx b{display:block;font-size:15px;font-weight:800;line-height:1.3}',
    '.bgyx p{margin:4px 0 10px;font-size:13px;line-height:1.45;color:#475569}',
    '.bgyx .go{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border-radius:10px;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff!important;font-weight:800;font-size:14px;text-decoration:none!important}',
    '.bgyx .x{position:absolute;top:6px;right:6px;width:40px;height:40px;border:none;background:none;color:#94a3b8;cursor:pointer;display:flex;align-items:center;justify-content:center;border-radius:10px;padding:0}',
    'body.dark .bgyx,html.dark .bgyx,[data-theme="dark"] .bgyx{background:#1e293b;color:#f1f5f9;border-color:rgba(94,234,212,.3)}',
    'body.dark .bgyx p,html.dark .bgyx p,[data-theme="dark"] .bgyx p{color:#cbd5e1}'
  ].join('');
  function promoSoal() {
    var P = PROMO_SOAL, now = Date.now();
    if (!P.aktif || now < Date.parse(P.mulai) || now >= Date.parse(P.selesai)) return;
    if (/^\/(soal|admin|katrol-nilai|catatan-walas)(\/|$)/.test(here)) return; // Katrol & Catatan Wali: fokus ke alur kerja
    var KEY = 'bgy_promo_soal', store = null, s;
    try { localStorage.setItem(KEY + '_t', '1'); localStorage.removeItem(KEY + '_t'); store = localStorage; } catch (e) {
      try { store = sessionStorage; } catch (e2) { return; }
    }
    try { s = JSON.parse(store.getItem(KEY) || '{}') || {}; } catch (e) { s = {}; }
    var hari = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date());
    if (s.klik === hari) return;
    var n = s.d === hari ? (s.n || 0) : 0;
    if (n >= (store === localStorage ? P.maksSehari : 1)) return;
    if (s.last && now - s.last < P.jedaJam * 3600e3) return;
    function sibuk() {
      var a = document.activeElement;
      if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return true;
      return !!document.querySelector('.bgyr-bg,.bgyt-bg,.bgyt-chip,.bgyn,.bgnv-sheet.open,[aria-modal="true"],.modal-overlay.open,.modal-bg:not([hidden]),#installPopup.show,.bgyx');
    }
    var coba = 0;
    function tampil() {
      if (sibuk()) { if (++coba < 8) setTimeout(tampil, 15000); return; }
      var pilihan = [];
      for (var i = 0; i < P.varian.length; i++) if (i !== s.v) pilihan.push(i);
      var idx = pilihan[Math.floor(Math.random() * pilihan.length)], V = P.varian[idx];
      s = { d: hari, n: n + 1, last: Date.now(), v: idx, klik: s.klik };
      try { store.setItem(KEY, JSON.stringify(s)); } catch (e) {}
      if (!document.getElementById('bgyx-css')) {
        var st = document.createElement('style'); st.id = 'bgyx-css'; st.textContent = promoCss; document.head.appendChild(st);
      }
      var url = P.url + '?utm_source=' + encodeURIComponent('bgy-' + page) + '&utm_medium=popup&utm_campaign=' + P.kampanye + (V.v ? '&v=' + V.v : '');
      var box = document.createElement('div');
      box.className = 'bgyx'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'bgyx-t');
      box.innerHTML = '<span class="bgyx-ic">' + svgIcon(ICONS.soal) + '</span><div><b id="bgyx-t"></b><p></p><a class="go" target="_blank" rel="noopener"></a></div>' +
        '<button type="button" class="x" aria-label="Tutup"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>';
      box.querySelector('b').textContent = V.judul;
      box.querySelector('p').textContent = V.isi;
      var go = box.querySelector('.go'); go.textContent = V.tombol; go.href = url;
      function tutup() {
        box.classList.remove('on'); document.removeEventListener('keydown', onKey);
        setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 350);
      }
      function onKey(e) { if (e.key === 'Escape') tutup(); }
      go.addEventListener('click', function () {
        s.klik = hari; try { store.setItem(KEY, JSON.stringify(s)); } catch (e) {}
        track('promo_soal', V.tombol + ' #' + (idx + 1), url); tutup();
      });
      box.querySelector('.x').addEventListener('click', tutup);
      document.addEventListener('keydown', onKey);
      document.body.appendChild(box);
      requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('on'); }); });
    }
    function mulai() { setTimeout(tampil, 4000); }
    if (document.readyState === 'complete') mulai(); else window.addEventListener('load', mulai);
  }


  /* ── Asisten Bantuan lokal: halaman mengisi window.BGY_FAQ = {judul, items:[{q, a, k, el, go}]} ── */
  function mountHelp() {
    var F = window.BGY_FAQ; if (!F || !F.items || !F.items.length || document.querySelector('.bgyb-fab')) return;
    var st = document.createElement('style');
    st.textContent = [
      '.bgyb-fab{position:fixed;right:12px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:940;display:inline-flex;align-items:center;gap:6px;height:44px;padding:0 14px 0 12px;border:0;border-radius:999px;background:#0d7a8a;color:#fff;font:inherit;font-size:13px;font-weight:700;box-shadow:0 6px 18px rgba(13,122,138,.35);cursor:pointer}',
      'html.bgnv-on .bgyb-fab{bottom:calc(70px + env(safe-area-inset-bottom))}',
      'html.bgnv-on.bgyi-docked .bgyb-fab{bottom:calc(116px + env(safe-area-inset-bottom))}',
      '.bgyb-fab svg{width:18px;height:18px}',
      '.bgyb-fab span{transition:opacity .15s}.bgyb-fab.bgyb-kecil{width:44px;padding:0;justify-content:center;gap:0}.bgyb-fab.bgyb-kecil span{display:none}.bgyb-fab.bgyb-kecil svg{width:22px;height:22px}',
      '.bgyb-bg{position:fixed;inset:0;z-index:100002;background:rgba(15,23,42,.55);display:flex;align-items:flex-end;justify-content:center}',
      '.bgyb{background:#fff;color:#1f2937;width:100%;max-width:520px;max-height:86vh;border-radius:18px 18px 0 0;display:flex;flex-direction:column;font-family:inherit;padding-bottom:env(safe-area-inset-bottom)}',
      'body.dark .bgyb{background:#1e293b;color:#e2e8f0}',
      '@media (min-width:600px){.bgyb-bg{align-items:center;padding:16px}.bgyb{border-radius:18px}}',
      '.bgyb-top{display:flex;align-items:center;gap:8px;padding:14px 14px 8px}.bgyb-top b{font-size:15px;flex:1}',
      '.bgyb-x{width:40px;height:40px;border:0;border-radius:10px;background:transparent;color:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}',
      '.bgyb-q{margin:0 14px 8px;min-height:44px;padding:0 12px;border-radius:12px;border:1.5px solid #cbd5e1;background:#f8fafc;color:inherit;font:inherit;font-size:14px}',
      'body.dark .bgyb-q{background:#0f172a;border-color:#334155}',
      '.bgyb-list{overflow-y:auto;overscroll-behavior:contain;padding:0 14px 8px}',
      '.bgyb-it{border-top:1px solid rgba(148,163,184,.3)}',
      '.bgyb-it>button{width:100%;min-height:44px;padding:10px 0;border:0;background:none;color:inherit;font:inherit;font-size:14px;font-weight:700;text-align:left;cursor:pointer;display:flex;gap:8px;align-items:center}',
      '.bgyb-it>button:after{content:"";margin-left:auto;width:8px;height:8px;border-right:2px solid #94a3b8;border-bottom:2px solid #94a3b8;transform:rotate(45deg);flex:none}',
      '.bgyb-it.on>button:after{transform:rotate(-135deg)}',
      '.bgyb-a{display:none;font-size:13px;line-height:1.55;padding:0 0 12px}.bgyb-it.on .bgyb-a{display:block}',
      '.bgyb-go{margin-top:8px;min-height:40px;padding:0 14px;border-radius:10px;border:1.5px solid #0d7a8a;background:rgba(13,122,138,.08);color:#0d7a8a;font:inherit;font-size:13px;font-weight:700;cursor:pointer}',
      'body.dark .bgyb-go{color:#5eead4;border-color:#5eead4}',
      '.bgyb-no{font-size:13px;padding:10px 0;color:#64748b}',
      '.bgyb-wa{display:flex;align-items:center;justify-content:center;gap:6px;margin:6px 14px 12px;min-height:44px;border-radius:12px;background:#16a34a;color:#fff;font-size:14px;font-weight:700;text-decoration:none}',
      '@keyframes bgybPulse{0%,100%{box-shadow:0 0 0 0 rgba(245,158,11,0)}50%{box-shadow:0 0 0 6px rgba(245,158,11,.55)}}',
      '.bgyb-sorot{animation:bgybPulse .8s ease 3;border-radius:10px;outline:2px solid #f59e0b;outline-offset:2px}'
    ].join('');
    document.head.appendChild(st);
    var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>';
    var fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'bgyb-fab'; fab.setAttribute('aria-label', 'Bantuan: tanya cara pakai');
    fab.innerHTML = ICON + '<span>Bantuan</span>';
    if (F.naik) fab.style.transform = 'translateY(-' + (+F.naik) + 'px)';
    document.body.appendChild(fab);
    var kecilT = 0; window.addEventListener('scroll', function () { if (kecilT) return; kecilT = requestAnimationFrame(function () { kecilT = 0; fab.classList.toggle('bgyb-kecil', window.scrollY > 120); }); }, { passive: true });
    function norm(t) { return String(t || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' '); }
    function skor(it, q) {
      var w = norm(q).split(/\s+/).filter(function (x) { return x.length > 1; }); if (!w.length) return 1;
      var h = norm(it.q + ' ' + (it.k || '')), ha = norm(it.a), n = 0;
      w.forEach(function (x) { if (h.indexOf(x) >= 0) n += 3; else if (ha.indexOf(x) >= 0) n += 1; else if (x.length > 4 && (h + ' ' + ha).indexOf(x.slice(0, 4)) >= 0) n += 1; });
      return n;
    }
    function sorot(sel) {
      var el = typeof sel === 'string' ? document.querySelector(sel) : sel; if (!el) return;
      var d = el.closest('details'); if (d) d.open = true;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.remove('bgyb-sorot'); void el.offsetWidth; el.classList.add('bgyb-sorot');
      setTimeout(function () { el.classList.remove('bgyb-sorot'); }, 2600);
    }
    window.bgySorot = sorot;
    function buka() {
      var bg = document.createElement('div'); bg.className = 'bgyb-bg';
      bg.innerHTML = '<div class="bgyb" role="dialog" aria-modal="true" aria-labelledby="bgyb-t"><div class="bgyb-top">' + ICON.replace('<svg', '<svg width="20" height="20"') +
        '<b id="bgyb-t"></b><button type="button" class="bgyb-x" aria-label="Tutup"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
        '<input class="bgyb-q" type="search" placeholder="Tanya apa? mis. ganti kelas" aria-label="Ketik pertanyaan"/><div class="bgyb-list"></div>' +
        '<a class="bgyb-wa" target="_blank" rel="noopener">Belum ketemu? Tanya Pak Choy di WA</a></div>';
      bg.querySelector('#bgyb-t').textContent = 'Bantuan ' + (F.judul || '');
      var list = bg.querySelector('.bgyb-list'), q = bg.querySelector('.bgyb-q'), wa = bg.querySelector('.bgyb-wa');
      function isiWa() { if (window.bgyWaUrl) wa.href = window.bgyWaUrl('Halo Pak Choy, saya mau tanya soal ' + (F.judul || 'aplikasi BGY') + (q.value.trim() ? ': ' + q.value.trim() : '')); }
      function render() {
        var v = q.value.trim(), arr = F.items.map(function (it, i) { return { it: it, i: i, s: skor(it, v) }; }).filter(function (x) { return x.s > 0; });
        if (v) arr.sort(function (a, b) { return b.s - a.s; });
        list.innerHTML = arr.length ? '' : '<p class="bgyb-no">Belum ada jawabannya di sini. Coba kata lain, atau tanya lewat WA di bawah.</p>';
        arr.forEach(function (x, n) {
          var d = document.createElement('div'); d.className = 'bgyb-it' + (v && n === 0 ? ' on' : '');
          var b = document.createElement('button'); b.type = 'button'; b.textContent = x.it.q; b.setAttribute('aria-expanded', v && n === 0 ? 'true' : 'false');
          var a = document.createElement('div'); a.className = 'bgyb-a'; a.textContent = x.it.a;
          if (x.it.el || x.it.go) { var g = document.createElement('button'); g.type = 'button'; g.className = 'bgyb-go'; g.textContent = 'Tunjukkan';
            g.addEventListener('click', function () { tutup(); setTimeout(function () { try { if (x.it.go) x.it.go(); } catch (e) {} if (x.it.el) setTimeout(function () { sorot(x.it.el); }, 250); }, 120); track('bantuan_tunjukkan', x.it.q, location.pathname); });
            a.appendChild(document.createElement('br')); a.appendChild(g); }
          b.addEventListener('click', function () { var on = d.classList.toggle('on'); b.setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) track('bantuan_buka', x.it.q, location.pathname); });
          d.appendChild(b); d.appendChild(a); list.appendChild(d);
        });
        isiWa();
      }
      function tutup() { document.removeEventListener('keydown', onKey); if (bg.parentNode) bg.parentNode.removeChild(bg); fab.focus(); }
      function onKey(e) { if (e.key === 'Escape') tutup(); }
      bg.addEventListener('click', function (e) { if (e.target === bg) tutup(); });
      bg.querySelector('.bgyb-x').addEventListener('click', tutup);
      var _t; q.addEventListener('input', function () { clearTimeout(_t); _t = setTimeout(render, 150); });
      document.addEventListener('keydown', onKey);
      document.body.appendChild(bg); render();
      track('bantuan_open', F.judul || '', location.pathname);
    }
    fab.addEventListener('click', buka);
  }

  /* Perbarui otomatis: cek versi baru saat app dibuka lagi; muat ulang sendiri bila aman. */
  (function autoUpdate() {
    if (!('serviceWorker' in navigator)) return;
    var sw = navigator.serviceWorker, punya = !!sw.controller, mulai = Date.now(), sentuh = 0, sembunyi = 0, siap = false;
    ['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, function () { sentuh = Date.now(); }, { capture: true, passive: true }); });
    function cek() { sw.getRegistration().then(function (r) { if (r) r.update().catch(function () {}); }).catch(function () {}); }
    function muat() { if (siap === 'done') return; siap = 'done'; try { sessionStorage.setItem('bgy_upd', '1'); } catch (e) {} location.reload(); }
    function banner() {
      if (document.querySelector('.bgyu')) return;
      var d = document.createElement('div'); d.className = 'bgyu'; d.setAttribute('role', 'status');
      d.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:99990;display:flex;gap:10px;align-items:center;padding:8px 8px 8px 14px;border-radius:12px;background:#0f172a;color:#fff;font:600 13px/1.3 inherit;box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:calc(100vw - 24px)';
      d.innerHTML = '<span>Versi baru siap.</span><button type="button" style="min-height:40px;padding:0 14px;border:0;border-radius:9px;background:#0ea5a0;color:#fff;font:inherit;font-weight:700;cursor:pointer">Muat ulang</button>';
      d.querySelector('button').onclick = muat; document.body.appendChild(d);
    }
    sw.addEventListener('controllerchange', function () {
      if (!punya) { punya = true; return; }
      siap = true;
      var a = document.activeElement, ngetik = a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName);
      var isi = false; document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),textarea').forEach(function (el) { if (el.value && el.value !== el.defaultValue) isi = true; });
      if (!window.BGY_NO_AUTORELOAD && (document.hidden || (!ngetik && !isi))) muat(); else banner();
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { sembunyi = Date.now(); if (siap === true && !window.BGY_NO_AUTORELOAD) muat(); return; }
      if (sembunyi && Date.now() - sembunyi > 5 * 60 * 1000) { mulai = Date.now(); cek(); }
    });
    try { if (sessionStorage.getItem('bgy_upd')) { sessionStorage.removeItem('bgy_upd'); setTimeout(function () { var t = document.createElement('div'); t.textContent = 'Aplikasi sudah versi terbaru.'; t.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:99990;padding:10px 16px;border-radius:12px;background:#0f172a;color:#fff;font:600 13px inherit;box-shadow:0 6px 24px rgba(0,0,0,.25)'; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2500); }, 600); } } catch (e) {}
  })();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(); mountNav(); mountHelp(); });
  else { mount(); mountNav(); mountHelp(); }
  window.bgyBantuanMount = mountHelp;
  try { promoSoal(); } catch (e) {}

  // Aksesibilitas: isian tanpa label terhubung diberi aria-label dari teks label terdekat.
  function labeliIsian() {
    document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),select,textarea').forEach(function (el) {
      if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || (el.labels && el.labels.length)) return;
      var t = '', p = el.previousElementSibling;
      while (p && !t) { if (/^(LABEL|SPAN|DIV|P|B|STRONG)$/.test(p.tagName)) t = (p.innerText || '').trim(); p = p.previousElementSibling; }
      if (!t && el.parentElement) { var l = el.parentElement.querySelector('label'); if (l) t = (l.innerText || '').trim(); }
      t = t || el.placeholder || el.title || el.name || el.id;
      if (t) el.setAttribute('aria-label', t.split('\n')[0].slice(0, 80));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', labeliIsian); else labeliIsian();
})();

/* Badge paket gratis di header tampil "Gratis*" (ada batas pemakaian), bukan "FREE". */
(function () {
  function rapi(el) {
    if (el && el.textContent.trim() === 'FREE') {
      el.textContent = 'Gratis*';
      el.title = 'Gratis dengan batas pemakaian';
    }
  }
  function pasang() {
    ['hBadge', 'headerBadge'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el || el._bgyRapi) return;
      el._bgyRapi = 1; rapi(el);
      new MutationObserver(function () { rapi(el); }).observe(el, { childList: true, characterData: true, subtree: true });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
  // Modul Ajar menulis ulang isi <h1>, jadi pasang lagi kalau badge diganti elemen baru.
  new MutationObserver(function () { var e = document.getElementById('hBadge') || document.getElementById('headerBadge'); if (e && !e._bgyRapi) pasang(); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();
