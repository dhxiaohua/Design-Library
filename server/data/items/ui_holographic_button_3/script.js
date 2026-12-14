/* 色相控制器：拖动滑块旋转渐变，开关与分段器控制动效 */
(function () {
  var root = document.documentElement;
  var hue = document.getElementById('hue');
  var fill = document.getElementById('hueFill');
  var knob = document.getElementById('hueKnob');
  var hueText = document.getElementById('hueText');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var items = document.querySelectorAll('.seg__item');
  var thumb = document.getElementById('thumb');
  var tip = document.getElementById('tip');
  var value = 190;
  var mode = 'flow';
  var dragging = false;
  var modeNames = { flow: '流动', pulse: '脉冲', still: '静止' };

  function applyHue(next) {
    value = (next + 360) % 360;
    root.style.setProperty('--h1', value);
    root.style.setProperty('--h2', (value + 62) % 360);
    root.style.setProperty('--h3', (value + 124) % 360);
    root.style.setProperty('--h4', (value + 186) % 360);
    var ratio = value / 360 * 100;
    fill.style.width = ratio + '%';
    knob.style.left = ratio + '%';
    hueText.textContent = value + '°';
    hue.setAttribute('aria-valuenow', String(value));
    tip.textContent = '色相 ' + value + '° · 动效：' + modeNames[mode];
  }

  function move(clientX) {
    var box = hue.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    applyHue(Math.round(ratio * 360));
  }

  hue.addEventListener('mousedown', function (event) {
    dragging = true;
    move(event.clientX);
    event.preventDefault();
  });

  document.addEventListener('mousemove', function (event) {
    if (dragging) { move(event.clientX); }
  });

  document.addEventListener('mouseup', function () { dragging = false; });

  hue.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      applyHue(value + 6);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      applyHue(value - 6);
    }
  });

  function toggleFlow() {
    var off = sw.classList.toggle('is-off');
    sw.setAttribute('aria-checked', String(!off));
    swText.textContent = '流动：' + (off ? '关' : '开');
    document.body.classList.toggle('no-flow', off);
    tip.textContent = '色相 ' + value + '° · 动效：' + modeNames[mode] + '（流动' + (off ? '关闭' : '开启') + '）';
  }

  sw.addEventListener('click', toggleFlow);
  sw.addEventListener('keydown', function (event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      toggleFlow();
    }
  });

  items.forEach(function (item, index) {
    item.addEventListener('click', function () {
      items.forEach(function (i) { i.classList.toggle('is-on', i === item); });
      thumb.style.transform = 'translateX(' + index * 100 + '%)';
      mode = item.dataset.mode;
      document.body.classList.remove('is-flow', 'is-pulse');
      if (mode === 'flow') { document.body.classList.add('is-flow'); }
      if (mode === 'pulse') { document.body.classList.add('is-pulse'); }
      tip.textContent = '色相 ' + value + '° · 动效：' + modeNames[mode];
    });
  });

  applyHue(value);
})();