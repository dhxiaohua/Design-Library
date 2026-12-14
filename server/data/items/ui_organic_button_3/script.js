/* 自然控件：色温开关、视角切换与音量滑块 */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.seg__item'));
  var thumb = document.getElementById('thumb');
  var tip = document.getElementById('tip');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var seek = document.getElementById('seek');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var cur = document.getElementById('cur');
  var dragging = false;

  function select(index) {
    items.forEach(function (item, i) { item.classList.toggle('is-on', i === index); });
    thumb.style.transform = 'translateX(' + index * 100 + '%)';
    tip.textContent = '视角：' + items[index].dataset.view;
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () { select(index); });
  });

  function toggleLight() {
    var off = sw.classList.toggle('is-off');
    document.body.classList.toggle('is-dusk', off);
    sw.setAttribute('aria-checked', String(!off));
    swText.textContent = off ? '黄昏 · 雾霭蓝' : '日间 · 苔绿';
    tip.textContent = off ? '已切到黄昏色温' : '已切回日间色温';
  }

  sw.addEventListener('click', toggleLight);
  sw.addEventListener('keydown', function (event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      toggleLight();
    }
  });

  function move(clientX) {
    var box = seek.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    var pct = (ratio * 100).toFixed(1);
    fill.style.width = pct + '%';
    knob.style.left = pct + '%';
    cur.textContent = String(Math.round(ratio * 100));
  }

  seek.addEventListener('mousedown', function (event) {
    dragging = true;
    move(event.clientX);
    event.preventDefault();
  });

  document.addEventListener('mousemove', function (event) {
    if (dragging) { move(event.clientX); }
  });

  document.addEventListener('mouseup', function () {
    if (dragging) {
      dragging = false;
      tip.textContent = '音量：' + cur.textContent;
    }
  });

  select(0);
})();