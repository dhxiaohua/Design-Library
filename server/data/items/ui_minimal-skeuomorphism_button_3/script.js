/* 开关行程、旋钮拖动与滑块读数 */
(function () {
  var knob = document.getElementById('knob');
  var knobValue = document.getElementById('knobValue');
  var bass = document.getElementById('bass');
  var bassValue = document.getElementById('bassValue');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var readout = document.getElementById('readout');
  var gain = 55;
  var on = false;

  function refresh() {
    knobValue.textContent = (gain >= 50 ? '+' : '') + (gain / 10).toFixed(1) + ' dB';
    bassValue.textContent = bass.value + '%';
    readout.textContent = '监听' + (on ? '开启' : '关闭') + ' · 增益 ' +
      (gain >= 50 ? '+' : '') + (gain / 10).toFixed(1) + ' dB · 低频 ' + bass.value + '%';
  }

  sw.addEventListener('click', function () {
    on = !on;
    sw.classList.toggle('is-on', on);
    sw.setAttribute('aria-checked', String(on));
    swText.textContent = on ? '开启' : '关闭';
    refresh();
  });

  var dragging = false;
  var last = 0;

  function angle(event) {
    var box = knob.querySelector('.knob__dial').getBoundingClientRect();
    var cx = box.left + box.width / 2;
    var cy = box.top + box.height / 2;
    return Math.atan2(event.clientY - cy, event.clientX - cx) * 180 / Math.PI;
  }

  knob.addEventListener('mousedown', function (event) {
    dragging = true;
    last = angle(event);
    event.preventDefault();
  });

  window.addEventListener('mousemove', function (event) {
    if (!dragging) { return; }
    var current = angle(event);
    var delta = current - last;
    if (delta > 180) { delta -= 360; }
    if (delta < -180) { delta += 360; }
    last = current;
    gain = Math.min(100, Math.max(0, gain + delta * 0.55));
    knob.setAttribute('aria-valuenow', String(Math.round(gain)));
    knob.querySelector('.knob__mark').style.transform = 'rotate(' + (-135 + gain * 2.7) + 'deg)';
    refresh();
  });

  window.addEventListener('mouseup', function () { dragging = false; });

  knob.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown' &&
        event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') { return; }
    event.preventDefault();
    var step = event.shiftKey ? 10 : 2;
    gain = Math.min(100, Math.max(0, gain + (event.key === 'ArrowUp' || event.key === 'ArrowRight' ? step : -step)));
    knob.setAttribute('aria-valuenow', String(Math.round(gain)));
    knob.querySelector('.knob__mark').style.transform = 'rotate(' + (-135 + gain * 2.7) + 'deg)';
    refresh();
  });

  bass.addEventListener('input', refresh);

  refresh();
})();