/* 启动与停机：切换状态徽章与读数 */
(function () {
  var badge = document.getElementById('badge');
  var rpm = document.getElementById('rpm');
  var feed = document.getElementById('feed');
  var vib = document.getElementById('vib');
  var hours = document.getElementById('hours');
  var fill = document.getElementById('loadFill');
  var loadText = document.getElementById('loadText');
  var hint = document.getElementById('hint');
  var startBtn = document.getElementById('start');
  var stopBtn = document.getElementById('stop');
  var running = true;
  var ticks = 0;

  function pad(value, size) {
    var text = String(value);
    while (text.length < size) { text = '0' + text; }
    return text;
  }

  function render() {
    if (running) {
      badge.textContent = '运行中';
      badge.className = 'badge badge--run';
      rpm.textContent = '3 ' + pad(240 + ticks, 3);
      feed.textContent = String(80 + (ticks % 8));
      vib.textContent = (1.6 + (ticks % 5) * 0.1).toFixed(1);
      hours.textContent = '12 ' + pad(480 + ticks, 3);
      fill.style.width = '72%';
      loadText.textContent = '主轴负载 72%';
      hint.textContent = '联锁已解除，可远程启动';
      startBtn.disabled = true;
      stopBtn.disabled = false;
    } else {
      badge.textContent = '已停机';
      badge.className = 'badge badge--stop';
      rpm.textContent = '0 000';
      feed.textContent = '0';
      vib.textContent = '0.0';
      fill.style.width = '0%';
      loadText.textContent = '主轴负载 0%';
      hint.textContent = '主轴已停止，冷却中';
      startBtn.disabled = false;
      stopBtn.disabled = true;
    }
  }

  startBtn.addEventListener('click', function () {
    running = true;
    render();
  });

  stopBtn.addEventListener('click', function () {
    running = false;
    render();
  });

  setInterval(function () {
    if (!running) { return; }
    ticks += 1;
    render();
  }, 2000);

  render();
})();