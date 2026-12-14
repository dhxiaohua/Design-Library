/* 面板切换、旋钮拖动与推子联动 */
(function () {
  var VIEWS = {
    source: {
      title: '音源',
      sub: '当前输入：光学同轴',
      lamp: '监听中',
      volume: 72,
      stats: ['02:14', '-3.1 dB', '42 kHz'],
      logs: [
        ['09:41', '切换到光学同轴输入'],
        ['09:38', '锁定采样率为 96 kHz'],
        ['09:30', '时钟源同步完成']
      ]
    },
    mic: {
      title: '麦克风',
      sub: '通道一：电容麦 · 48V 幻象供电',
      lamp: '录音中',
      volume: 58,
      stats: ['01:02', '-1.4 dB', '48 kHz'],
      logs: [
        ['09:52', '通道一打开增益 24 dB'],
        ['09:50', '防喷罩检测：已安装'],
        ['09:47', '低切滤波器 80 Hz 启用']
      ]
    },
    room: {
      title: '监听室',
      sub: '房间声学：低频峰值 -2.1 dB',
      lamp: '测量中',
      volume: 44,
      stats: ['00:38', '-6.8 dB', '24 kHz'],
      logs: [
        ['10:06', '低频峰值 -2.1 dB，建议移动监听位'],
        ['10:02', '房间尺寸 4.2 × 3.6 × 2.7 m'],
        ['09:58', '吸音板覆盖 62% 墙面']
      ]
    },
    power: {
      title: '电源',
      sub: '隔离变压器：正常',
      lamp: '待机',
      volume: 12,
      stats: ['00:00', '-30.0 dB', '0 kHz'],
      logs: [
        ['10:11', '进入待机，功放切断'],
        ['10:10', '电源纹波 4 mV'],
        ['10:09', '接地环路检测：通过']
      ]
    }
  };

  var title = document.getElementById('viewTitle');
  var sub = document.getElementById('viewSub');
  var lamp = document.getElementById('lamp');
  var meterFill = document.getElementById('meterFill');
  var meterValue = document.getElementById('meterValue');
  var logList = document.getElementById('logList');
  var stats = [document.getElementById('statA'), document.getElementById('statB'), document.getElementById('statC')];
  var buttons = document.querySelectorAll('.rail__btn');
  var setVolume = null;

  function render(view) {
    var data = VIEWS[view];
    title.textContent = data.title;
    sub.textContent = data.sub;
    lamp.textContent = data.lamp;
    stats.forEach(function (node, index) { node.textContent = data.stats[index]; });
    logList.innerHTML = '';
    data.logs.forEach(function (row) {
      var li = document.createElement('li');
      var time = document.createElement('span');
      var text = document.createElement('span');
      time.textContent = row[0];
      text.textContent = row[1];
      li.appendChild(time);
      li.appendChild(text);
      logList.appendChild(li);
    });
    if (setVolume) { setVolume(data.volume); }
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (item) { item.classList.remove('is-on'); });
      button.classList.add('is-on');
      render(button.getAttribute('data-view'));
    });
  });

  function bindKnob(id, valueId, onChange) {
    var knob = document.getElementById(id);
    var output = document.getElementById(valueId);
    var value = Number(knob.getAttribute('aria-valuenow'));
    var dragging = false;
    var last = 0;

    function paint() {
      knob.setAttribute('aria-valuenow', String(value));
      output.textContent = value + '%';
      knob.querySelector('.knob__mark').style.transform = 'rotate(' + (-135 + value * 2.7) + 'deg)';
      if (onChange) { onChange(value); }
    }

    function set(next) {
      value = Math.min(100, Math.max(0, next));
      paint();
    }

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
      set(value + delta * 0.55);
    });

    window.addEventListener('mouseup', function () { dragging = false; });

    knob.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown' &&
          event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') { return; }
      event.preventDefault();
      var step = event.shiftKey ? 10 : 3;
      set(value + (event.key === 'ArrowUp' || event.key === 'ArrowRight' ? step : -step));
    });

    paint();
    return set;
  }

  setVolume = bindKnob('knob', 'knobValue', function (value) {
    meterFill.style.width = value + '%';
    meterValue.textContent = Math.round(-60 + value * 0.6) + ' dB';
  });
  var setBass = bindKnob('knobBass', 'bassValue');

  var fader = document.getElementById('fader');
  var faderValue = document.getElementById('faderValue');
  fader.addEventListener('input', function () {
    var value = Number(fader.value);
    faderValue.textContent = (value > 0 ? '+' : '') + value + ' dB';
    setBass(40 + value * 8);
  });

  render('source');
})();