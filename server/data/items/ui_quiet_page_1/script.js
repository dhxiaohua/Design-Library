/* 滚动进度与字号调节 */
(function () {
  var progress = document.getElementById('progress');
  var value = document.getElementById('sizeValue');
  var size = 16;

  function sync() {
    var max = document.body.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    progress.style.width = (ratio * 100).toFixed(2) + '%';
  }

  function setSize(next) {
    size = Math.min(20, Math.max(13, next));
    document.documentElement.style.setProperty('--fs', size + 'px');
    value.textContent = String(size);
  }

  document.getElementById('smaller').addEventListener('click', function () { setSize(size - 1); });
  document.getElementById('bigger').addEventListener('click', function () { setSize(size + 1); });

  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
})();