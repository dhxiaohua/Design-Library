/* 控制面板：频道切换、扫描线开关与进度拖动 */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.capsule__item'));
  var thumb = document.getElementById('thumb');
  var tip = document.getElementById('tip');
  var scan = document.getElementById('scan');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var seek = document.getElementById('seek');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var cur = document.getElementById('cur');
  var total = 204;
  var dragging = false;

  function selectChannel(index) {
    items.forEach(function (item, i) { item.classList.toggle('is-on', i === index); });
    thumb.style.transform = 'translateX(' + index * 100 + '%)';
    tip.textContent = '频道：' + items[index].dataset.name;
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () { selectChannel(index); });
  });

  function toggleScan() {
    var off = sw.classList.toggle('is-off');
    scan.classList.toggle('is-off', off);
    sw.setAttribute('aria-checked', String(!off));
    swText.textContent = '扫描线：' + (off ? '关' : '开');
    tip.textContent = off ? '扫描线已关闭' : '扫描线已开启';
  }

  sw.addEventListener('click', toggleScan);
  sw.addEventListener('keydown', function (event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      toggleScan();
    }
  });

  function format(s) {
    var m = Math.floor(s / 60);
    var r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' + r : r);
  }

  function move(clientX) {
    var box = seek.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    var pct = ratio * 100;
    fill.style.width = pct + '%';
    knob.style.left = pct + '%';
    cur.textContent = format(Math.round(ratio * total));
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
      tip.textContent = '进度：' + cur.textContent + ' / ' + format(total);
    }
  });

  selectChannel(0);
})();