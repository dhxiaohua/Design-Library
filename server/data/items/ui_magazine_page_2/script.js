/* 栏数切换、字号切换与阅读进度 */
(function () {
  var body = document.getElementById('body');
  var colsBtn = document.getElementById('cols');
  var sizeBtn = document.getElementById('size');
  var fill = document.getElementById('progress');
  var folio = document.getElementById('folio');
  var wide = false;
  var scales = [1, 1.08, 1.16];
  var scaleIndex = 0;

  colsBtn.addEventListener('click', function () {
    wide = !wide;
    body.classList.toggle('is-wide', wide);
    colsBtn.textContent = '版式：' + (wide ? '三栏密排' : '两栏宽排');
  });

  sizeBtn.addEventListener('click', function () {
    scaleIndex = (scaleIndex + 1) % scales.length;
    body.style.fontSize = (16 * scales[scaleIndex]).toFixed(1) + 'px';
    sizeBtn.textContent = '字号：' + Math.round(scales[scaleIndex] * 100) + '%';
  });

  function sync() {
    var max = document.body.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    var pct = Math.min(1, Math.max(0, ratio));
    fill.style.width = (pct * 100).toFixed(2) + '%';
    folio.textContent = 'P. ' + (12 + Math.round(pct * 36));
  }

  window.addEventListener('scroll', sync, { passive: true });
  sync();
})();