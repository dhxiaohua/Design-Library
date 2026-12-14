/* 接触点轻微漂移，模拟真实回波 */
(function () {
  var blips = document.querySelectorAll('.scope__blip');
  blips.forEach(function (blip, index) {
    var seed = index * 37;
    setInterval(function () {
      var dx = Math.round(Math.sin(Date.now() / 1400 + seed) * 9);
      var dy = Math.round(Math.cos(Date.now() / 1700 + seed) * 7);
      blip.style.translate = dx + 'px ' + dy + 'px';
    }, 90);
  });
})();

/* 列表行点击后高亮对应回波 */
(function () {
  var rows = document.querySelectorAll('.contact');
  var blips = document.querySelectorAll('.scope__blip');
  rows.forEach(function (row, index) {
    row.addEventListener('click', function () {
      rows.forEach(function (r) { r.style.background = ''; });
      row.style.background = 'rgba(34,211,238,.10)';
      if (blips[index]) {
        blips[index].style.scale = '1.8';
        setTimeout(function () { blips[index].style.scale = ''; }, 420);
      }
    });
  });
})();