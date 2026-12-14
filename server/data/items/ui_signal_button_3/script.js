/* 控制器件：旋钮拖动、推子定位、开关与频道步进 */
(function () {
  var knob = document.getElementById('knob');
  var arc = document.getElementById('arc');
  var freqEl = document.getElementById('freq');
  var bandEl = document.getElementById('band');
  var faderTrack = document.getElementById('faderTrack');
  var faderFill = document.getElementById('faderFill');
  var faderKnob = document.getElementById('faderKnob');
  var faderVal = document.getElementById('faderVal');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var chValue = document.getElementById('chValue');
  var tip = document.getElementById('tip');
  var value = 101.9;
  var gain = 62;
  var channel = 3;
  var dragging = false;
  var faderDragging = false;

  function bandOf(f) {
    if (f < 100) { return '低频段'; }
    if (f < 130) { return '中频段'; }
    return '高频段';
  }

  function renderKnob() {
    var ratio = (value - 88) / (160 - 88);
    var angle = -135 + ratio * 270;
    var pointer = knob.querySelector('.knob__pointer');
    pointer.style.transform = 'rotate(' + angle.toFixed(2) + 'deg)';    arc.style.strokeDasharray = (212 * ratio).toFixed(1) + ' 283';
    knob.setAttribute('aria-valuenow', value.toFixed(1));
    freqEl.textContent = value.toFixed(1);
    bandEl.textContent = bandOf(value);
  }

  function setValue(f) {
    value = Math.max(88, Math.min(160, f));
    renderKnob();
    tip.textContent = '频率 ' + value.toFixed(1) + ' MHz · 频道 CH-0' + channel;
  }

  function fromPointer(event) {
    var box = knob.getBoundingClientRect();
    var cx = box.left + box.width / 2;
    var cy = box.top + box.height / 2;
    var deg = Math.atan2(event.clientY - cy, event.clientX - cx) * 180 / Math.PI;
    var norm = ((deg % 360) + 360) % 360;
    var sweep = norm - 135;
    if (sweep < 0) { sweep += 360; }
    var ratio;
    if (sweep <= 270) {
      ratio = sweep / 270;
    } else {
      ratio = sweep < 315 ? 1 : 0;
    }
    setValue(88 + ratio * 72);
  }

  knob.addEventListener('mousedown', function (event) {
    dragging = true;
    fromPointer(event);
    event.preventDefault();
  });

  document.addEventListener('mousemove', function (event) {
    if (dragging) { fromPointer(event); }
  });

  document.addEventListener('mouseup', function () {
    dragging = false;
  });

  knob.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      setValue(value + 0.5);
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      setValue(value - 0.5);
    }
  });

  function setGain(ratio) {
    gain = Math.max(0, Math.min(100, ratio * 100));
    faderFill.style.width = gain + '%';
    faderKnob.style.left = gain + '%';
    faderVal.textContent = (gain - 50 >= 0 ? '+' : '') + Math.round(gain - 50) + ' dB';
  }

  function fromFader(event) {
    var box = faderTrack.getBoundingClientRect();
    var ratio = (event.clientX - box.left) / box.width;
    setGain(ratio);
  }

  faderTrack.addEventListener('mousedown', function (event) {
    faderDragging = true;
    fromFader(event);
    event.preventDefault();
  });

  document.addEventListener('mousemove', function (event) {
    if (faderDragging) { fromFader(event); }
  });

  document.addEventListener('mouseup', function () {
    faderDragging = false;
  });

  sw.addEventListener('click', function () {
    var on = sw.classList.toggle('is-on');
    sw.setAttribute('aria-checked', String(on));
    swText.textContent = '发射允许：' + (on ? '开' : '关');
    tip.textContent = '发射允许已' + (on ? '开启' : '关闭');
  });

  sw.addEventListener('keydown', function (event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      sw.click();
    }
  });

  function setChannel(next) {
    channel = Math.max(1, Math.min(6, next));
    chValue.textContent = 'CH-0' + channel;
    tip.textContent = '频率 ' + value.toFixed(1) + ' MHz · 频道 CH-0' + channel;
  }

  document.getElementById('chDown').addEventListener('click', function () { setChannel(channel - 1); });
  document.getElementById('chUp').addEventListener('click', function () { setChannel(channel + 1); });

  renderKnob();
  setGain(gain / 100);
  setChannel(channel);
})();