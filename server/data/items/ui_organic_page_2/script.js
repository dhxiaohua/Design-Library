/* 图鉴长文：阅读进度条与正文字号切换 */
(function () {
  var bar = document.getElementById('progress');
  var doc = document.getElementById('doc');
  var sizeBtn = document.getElementById('size');
  var sizes = ['17px', '18px', '19.5px'];
  var index = 0;

  function sync() {
    var height = doc.offsetHeight - window.innerHeight * 0.6;
    var ratio = Math.min(1, Math.max(0, (window.scrollY + 60) / height));
    bar.style.width = (ratio * 100).toFixed(1) + '%';
  }

  window.addEventListener('scroll', sync, { passive: true });
  sync();

  sizeBtn.addEventListener('click', function () {
    index = (index + 1) % sizes.length;
    doc.style.fontSize = sizes[index];
    sizeBtn.textContent = '字号 ' + sizes[index];
  });
})();