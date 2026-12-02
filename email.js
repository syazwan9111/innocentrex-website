/* Innocentrex website — e-mail links.
   Clicking an e-mail address shows a small menu (Gmail, Outlook, e-mail app, copy address),
   because a plain mailto: link does nothing on computers that have no e-mail app set up. */
(function () {
  var en = document.documentElement.lang === 'en';
  var T = en
    ? { gmail: 'Open in Gmail', outlook: 'Open in Outlook', app: 'Open e-mail app', copy: 'Copy address', copied: 'Address copied' }
    : { gmail: 'Buka di Gmail', outlook: 'Buka di Outlook', app: 'Buka aplikasi e-mel', copy: 'Salin alamat', copied: 'Alamat disalin' };

  var css = document.createElement('style');
  css.textContent = '.em-pop{position:absolute;z-index:60;min-width:220px;background:#fff;color:#0f1b2d;border:1px solid #dbe4f0;border-radius:14px;box-shadow:0 18px 40px rgba(0,40,110,.2);padding:6px;font-size:15px}.em-pop b{display:block;padding:8px 12px 6px;font-size:13px;color:#5b6b80;font-weight:600;word-break:break-all}.em-pop a,.em-pop button{display:block;width:100%;text-align:left;padding:10px 12px;border:0;background:none;font:inherit;color:inherit;border-radius:9px;cursor:pointer;text-decoration:none}.em-pop a:hover,.em-pop button:hover{background:#eef4ff;color:#0060f0}';
  document.head.appendChild(css);

  var pop = null;
  function close() { if (pop) { pop.remove(); pop = null; } }

  function copy(text, btn) {
    function done() { btn.textContent = T.copied + ' ✓'; setTimeout(close, 1200); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch (e) {}
      t.remove(); done();
    }
  }

  document.addEventListener('click', function (e) {
    if (pop && pop.contains(e.target)) return;
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    close();
    if (!a) return;
    e.preventDefault();
    var addr = a.getAttribute('href').slice(7).split('?')[0];
    var to = encodeURIComponent(addr);
    pop = document.createElement('div');
    pop.className = 'em-pop';
    pop.innerHTML =
      '<b></b>' +
      '<a target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=' + to + '">' + T.gmail + '</a>' +
      '<a target="_blank" rel="noopener" href="https://outlook.office.com/mail/deeplink/compose?to=' + to + '">' + T.outlook + '</a>' +
      '<a href="mailto:' + addr + '">' + T.app + '</a>' +
      '<button type="button">' + T.copy + '</button>';
    pop.querySelector('b').textContent = addr;
    pop.querySelector('button').addEventListener('click', function () { copy(addr, this); });
    pop.querySelectorAll('a').forEach(function (x) { x.addEventListener('click', function () { setTimeout(close, 50); }); });
    document.body.appendChild(pop);
    var r = a.getBoundingClientRect();
    var left = Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 12);
    pop.style.left = Math.max(12, left) + 'px';
    pop.style.top = (r.bottom + window.scrollY + 8) + 'px';
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
