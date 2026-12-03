/* Innocentrex website — bottom tab menu for phones (like the Instagram app).
   It only shows on screens 900px wide or less; the desktop menu is not touched.
   Load this file BEFORE i18n.js so the English switch also translates the tab names.
   To change a tab: edit the TABS list below. */
(function () {
  // Pages inside a folder (inhc/, agriculture/) need "../" in front of links
  var me = document.currentScript && document.currentScript.getAttribute('src') || '';
  var base = me.indexOf('../') === 0 ? '../' : '';
  var onHome = base === '';
  var page = document.body.className; // page-inhc, page-agri or empty (home)

  var ICON = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    produk: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    servis: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.6 17.2a1.9 1.9 0 0 0 2.7 2.7l5.7-5.7a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.4-.5-.5-2.4z"/>',
    tentang: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><path d="M12 7.5v.01"/>',
    hubungi: '<path d="M4 5h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H8l-4 3V6a1 1 0 0 1 1-1z"/><path d="M8 10h8M8 13.5h5"/>'
  };

  var TABS = [
    { id: 'utama',   label: 'Utama',   icon: 'home',    href: onHome ? '#top' : base },
    { id: 'produk',  label: 'Produk',  icon: 'produk',  sheet: true },
    { id: 'servis',  label: 'Servis',  icon: 'servis',  href: base + '#perkhidmatan', section: 'perkhidmatan' },
    { id: 'tentang', label: 'Tentang', icon: 'tentang', href: base + '#tentang', section: 'tentang' },
    { id: 'hubungi', label: 'Hubungi', icon: 'hubungi', href: base + '#hubungi', section: 'hubungi' }
  ];

  var css = '' +
    '.tabbar,.tb-sheet,.tb-scrim{display:none}' +
    '@media (max-width:900px){' +
      'body{padding-bottom:calc(96px + env(safe-area-inset-bottom))}' +
      '.wa-float{bottom:calc(98px + env(safe-area-inset-bottom))}' +
      /* Floating dark tab bar */
      '.tabbar{display:flex;position:fixed;left:14px;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:40;max-width:520px;margin:0 auto;padding:7px;gap:2px;border-radius:26px;background:rgba(12,20,36,.82);-webkit-backdrop-filter:blur(18px) saturate(160%);backdrop-filter:blur(18px) saturate(160%);border:1px solid rgba(255,255,255,.09);box-shadow:0 18px 40px -12px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.06);animation:tb-in .5s var(--ease) .3s both}' +
      '@keyframes tb-in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}' +
      '.tabbar a{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 2px 7px;color:rgba(255,255,255,.55);text-decoration:none;font-size:10.5px;line-height:13px;font-weight:600;position:relative;-webkit-tap-highlight-color:transparent;border-radius:19px;transition:color .25s,background .25s}' +
      '.tabbar svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s var(--ease)}' +
      '.tabbar a:active svg{transform:scale(.86)}' +
      '.tabbar a.on{color:#fff;background:linear-gradient(180deg,rgba(64,140,255,.38),rgba(0,87,217,.28));box-shadow:inset 0 0 0 1px rgba(120,170,255,.28)}' +
      '.tabbar a.on svg{stroke-width:2.2;color:#8fbcff}' +
      '.tabbar .tb-dot{position:absolute;top:6px;left:calc(50% + 8px);width:8px;height:8px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 2px rgba(12,20,36,.95),0 0 10px rgba(242,140,15,.8)}' +
      /* Produk panel, also dark and floating */
      '.tb-scrim{display:block;position:fixed;inset:0;z-index:41;background:rgba(3,8,18,.55);opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}' +
      '.tb-sheet{display:block;position:fixed;left:14px;right:14px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:42;max-width:520px;margin:0 auto;background:rgba(14,23,41,.96);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.09);border-radius:24px;padding:14px 10px 10px;opacity:0;visibility:hidden;transform:translateY(16px) scale(.97);transform-origin:50% 100%;transition:opacity .25s,visibility .25s,transform .3s var(--ease);box-shadow:0 24px 50px -14px rgba(0,0,0,.65)}' +
      '.tb-open .tb-scrim{opacity:1;visibility:visible}' +
      '.tb-open .tb-sheet{opacity:1;visibility:visible;transform:none}' +
      '.tb-open .tabbar{z-index:43}' +
      '.tb-grab{display:none}' +
      '.tb-sheet h4{margin:0 10px 6px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.45)}' +
      '.tb-sheet a{display:block;padding:12px 12px;border-radius:16px;text-decoration:none;color:#fff}' +
      '.tb-sheet a:active,.tb-sheet a[aria-current="page"]{background:rgba(64,140,255,.18)}' +
      '.tb-sheet b{display:flex;align-items:center;gap:8px;font-size:15.5px;font-weight:700}' +
      '.tb-sheet small{display:block;margin-top:2px;font-size:13px;line-height:18px;color:rgba(255,255,255,.6);font-weight:500}' +
      '.tb-sheet em{font-style:normal;font-size:10.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;padding:2px 7px;border-radius:999px;background:var(--accent);color:#fff;line-height:15px}' +
    '}' +
    '@media (prefers-reduced-motion:reduce){.tabbar{animation:none}.tb-sheet,.tb-scrim{transition:none}}';

  var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  // Tab bar
  var nav = document.createElement('nav');
  nav.className = 'tabbar'; nav.setAttribute('aria-label', 'Menu');
  nav.innerHTML = TABS.map(function (t) {
    return '<a href="' + (t.sheet ? '#' : t.href) + '" data-tab="' + t.id + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[t.icon] + '</svg>' +
      (t.sheet ? '<i class="tb-dot" aria-hidden="true"></i>' : '') +
      '<span>' + t.label + '</span></a>';
  }).join('');

  // "Produk" sheet — same three choices as the desktop dropdown
  var cur = function (p) { return page.indexOf(p) > -1 ? ' aria-current="page"' : ''; };
  var sheet = document.createElement('div');
  sheet.innerHTML =
    '<div class="tb-scrim"></div>' +
    '<div class="tb-sheet" role="dialog" aria-label="Produk"><div class="tb-grab"></div><h4>Produk</h4>' +
      '<a href="' + base + '#jenama"><b>ICT &amp; Rangkaian</b><small>SmartBoard, rangkaian, CCTV &amp; jenama yang kami bekalkan</small></a>' +
      '<a href="' + base + 'inhc/"' + cur('page-inhc') + '><b>Semakan Rangkaian <em>Percuma</em></b><small>Semakan kesihatan rangkaian INHC di premis anda</small></a>' +
      '<a href="' + base + 'agriculture/"' + cur('page-agri') + '><b>Pertanian &amp; Growmax</b><small>Growmax Booster Organik &amp; penyelesaian pertanian</small></a>' +
    '</div>';

  document.body.appendChild(nav);
  while (sheet.firstChild) document.body.appendChild(sheet.firstChild);

  var root = document.documentElement;
  function close() { root.classList.remove('tb-open'); }
  nav.querySelector('[data-tab="produk"]').addEventListener('click', function (e) { e.preventDefault(); root.classList.toggle('tb-open'); });
  document.querySelector('.tb-scrim').addEventListener('click', close);
  document.querySelectorAll('.tb-sheet a').forEach(function (a) { a.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  // Which tab is lit
  function setOn(id) {
    nav.querySelectorAll('a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-tab') === id); });
  }
  if (!onHome) { setOn('produk'); return; }

  setOn('utama');
  var secs = TABS.filter(function (t) { return t.section; })
    .map(function (t) { return { id: t.id, el: document.getElementById(t.section) }; })
    .filter(function (s) { return s.el; });
  var produkEl = document.getElementById('produk');
  if (produkEl) secs.push({ id: 'produk', el: produkEl });
  function update() {
    var mid = window.innerHeight * 0.4, best = 'utama', bestTop = -Infinity;
    secs.forEach(function (s) {
      var top = s.el.getBoundingClientRect().top;
      if (top <= mid && top > bestTop) { bestTop = top; best = s.id; }
    });
    setOn(best);
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
