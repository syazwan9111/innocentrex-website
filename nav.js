/* Innocentrex website — "Produk" dropdown: on touch screens the first tap opens the menu instead of jumping away. */
(function () {
  var dd = document.querySelector('.nav-dd'); if (!dd) return;
  var top = dd.querySelector('.dd-top');
  top.addEventListener('click', function (e) {
    if (window.matchMedia('(hover: none)').matches && !dd.classList.contains('open')) { e.preventDefault(); dd.classList.add('open'); }
  });
  document.addEventListener('click', function (e) { if (!dd.contains(e.target)) dd.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') dd.classList.remove('open'); });
})();
