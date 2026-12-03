/* Innocentrex website — photo gallery on the SmartBoard cards: swipe on phones, arrows and dots on desktop. */
(function () {
  document.querySelectorAll('.pc-media').forEach(function (m) {
    var track = m.querySelector('.pc-track');
    var dots = m.querySelectorAll('.pc-dots button');
    var n = dots.length;
    function idx() { return Math.round(track.scrollLeft / track.clientWidth); }
    function go(i) { i = (i + n) % n; track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    var p = m.querySelector('.prev'), nx = m.querySelector('.next');
    if (p) p.addEventListener('click', function () { go(idx() - 1); });
    if (nx) nx.addEventListener('click', function () { go(idx() + 1); });
    track.addEventListener('scroll', function () {
      var i = idx();
      dots.forEach(function (d, j) { d.classList.toggle('on', j === i); });
    }, { passive: true });
  });
})();
