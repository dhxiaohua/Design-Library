/* 滚动时同步当前作品与导航状态 */
(function () {
  var pieces = Array.prototype.slice.call(document.querySelectorAll('.piece'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.nav__dot'));
  var index = document.getElementById('index');
  var current = -1;

  function sync() {
    var mid = window.innerHeight / 2;
    var active = 0;
    pieces.forEach(function (piece, i) {
      if (piece.getBoundingClientRect().top <= mid) { active = i; }
    });
    if (active === current) { return; }
    current = active;
    index.textContent = ('0' + (active + 1)).slice(-2);
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-on', i === active);
    });
  }

  dots.forEach(function (dot, i) {
    dot.querySelector('button').addEventListener('click', function () {
      pieces[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
})();