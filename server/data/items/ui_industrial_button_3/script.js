/* 控制面板：开关、档位、负载条与旋钮联动 */
(function () {
  var sw = document.getElementById('sw');
  var swText = document.getElementById('swText');
  var gears = document.querySelectorAll('.gear');
  var loadFill = document.getElementById('loadFill');
  var loadVal = document.getElementById('loadVal');
  var feedFill = document.getElementById('feedFill');
  var feedVal = document.getElementById('feedVal');
  var knob = document.getElementById('knob');
  var knobVal = document.getElementById('knobVal');
  var tip = document.getElementById('tip');
  var running = true;
  var gear = '一档';
  var load = 54;
  var feed = 41;
  var ratio = 50;

  function sync() {
    sw.classList.toggle('is-on', running);
    sw.setAttribute('aria-checked', running ? 'true' : 'false');
    swText.textContent = running ? '运行' : '停止';
    swText.style.color = running ? 'var(--green)' : 'var(--ink-3)';

    loadFill.style.width = load + '%';
    loadVal.textContent = load + '%';
    feedFill.style.width = feed + '%';
    feedVal.textContent = feed + '%';

    knobVal.textContent = ratio + '%';
    knob.setAttribute('aria-valuenow', String(ratio));
    knob.querySelector('.knob__mark').style.transform = 'rotate(' + (ratio * 3.6 - 90) + 'deg)';

    tip.textContent = (running ? '运行' : '停止') + ' · ' + gear + ' · 负载 ' + load + '% · 进给 ' + feed + '%';
  }

  sw.addEventListener('click', function () {
    running = !running;
    if (!running) {
      load = 0;
      feed = 0;
    } else {
      load = 54;
      feed = 41;
    }
    sync();
  });

  gears.forEach(function (item) {
    item.addEventListener('click', function () {
      gears.forEach(function (other) { other.classList.remove('is-on'); });
      item.classList.add('is-on');
      gear = item.dataset.gear;
      var step = Array.prototype.indexOf.call(gears, item) + 1;
      load = Math.min(96, 40 + step * 14);
      feed = Math.min(95, 25 + step * 16);
      sync();
    });
  });

  function setRatio(event) {
    var rect = knob.getBoundingClientRect();
    var dx = event.clientX - (rect.left + rect.width / 2);
    var dy = event.clientY - (rect.top + rect.height / 2);
    var angle = Math.atan2(dy, dx) * 180 / Math.PI + 90;
    if (angle < 0) { angle += 360; }
    ratio = Math.round((angle / 360) * 100);
    if (ratio > 80) { ratio = 80; }
    sync();
  }

  knob.addEventListener('pointerdown', function (event) {
    try {
      knob.setPointerCapture(event.pointerId);
    } catch (error) {
      // 某些环境不支持指针捕获，忽略即可
    }
    setRatio(event);
  });
  knob.addEventListener('pointermove', function (event) {
    if (event.buttons === 1) { setRatio(event); }
  });
  knob.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
      ratio = Math.min(80, ratio + 5);
      sync();
      event.preventDefault();
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
      ratio = Math.max(0, ratio - 5);
      sync();
      event.preventDefault();
    }
  });

  sync();
})();