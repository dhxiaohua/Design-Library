/* 色相主题切换：整体渐变随选中的色相旋转 */
(function () {
  var root = document.documentElement;
  var chips = document.querySelectorAll('.chip');
  var badge = document.getElementById('badge');
  var start = document.getElementById('start');
  var names = { '190': '青蓝', '265': '紫罗兰', '330': '品红', '35': '琥珀' };

  function apply(base) {
    root.style.setProperty('--h1', base);
    root.style.setProperty('--h2', (base + 62) % 360);
    root.style.setProperty('--h3', (base + 124) % 360);
    root.style.setProperty('--h4', (base + 186) % 360);
    badge.textContent = '多模态推理 · ' + names[String(base)] + '主题';
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.toggle('is-on', c === chip); });
      apply(Number(chip.dataset.hue));
    });
  });

  start.addEventListener('click', function () {
    start.textContent = '正在创建…';
    start.disabled = true;
    setTimeout(function () {
      start.textContent = '立即开始';
      start.disabled = false;
    }, 1400);
  });
})();