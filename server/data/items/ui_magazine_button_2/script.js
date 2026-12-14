/* 图标按钮：收藏、字号调节与目录面板 */
(function () {
  var fav = document.getElementById('fav');
  var larger = document.getElementById('larger');
  var smaller = document.getElementById('smaller');
  var toc = document.getElementById('toc');
  var panel = document.getElementById('panel');
  var sample = document.getElementById('sample');
  var tip = document.getElementById('tip');
  var size = 18;

  function renderSize() {
    sample.querySelector('p').style.fontSize = size + 'px';
    tip.textContent = '正文字号：' + size + 'px';
  }

  fav.addEventListener('click', function () {
    var on = fav.classList.toggle('is-on');
    tip.textContent = '当前状态：' + (on ? '已收藏' : '未收藏');
  });

  larger.addEventListener('click', function () {
    size = Math.min(30, size + 3);
    renderSize();
  });

  smaller.addEventListener('click', function () {
    size = Math.max(13, size - 3);
    renderSize();
  });

  toc.addEventListener('click', function () {
    var on = toc.classList.toggle('is-on');
    panel.hidden = !on;
    tip.textContent = on ? '目录已展开' : '目录已收起';
  });

  document.querySelectorAll('.ico').forEach(function (ico) {
    if (ico === fav || ico === toc || ico === larger || ico === smaller) { return; }
    ico.addEventListener('click', function () {
      tip.textContent = '已触发：' + ico.dataset.label;
    });
  });
})();