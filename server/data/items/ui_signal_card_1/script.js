/* 频率卡：收听状态切换与波形起伏 */
(function () {
  var card = document.getElementById('card');
  var wave = document.getElementById('wave');
  var lamp = document.getElementById('lamp');
  var listen = document.getElementById('listen');
  var state = document.getElementById('state');
  var bars = [];
  var timer = null;
  var i;

  for (i = 0; i < 28; i += 1) {
    var bar = document.createElement('i');
    wave.appendChild(bar);
    bars.push(bar);
  }

  function paint() {
    var t = Date.now() / 260;
    for (var n = 0; n < bars.length; n += 1) {
      var h = 12 + Math.abs(Math.sin(t + n * 0.42)) * 78 + Math.sin(t * 2.1 + n) * 8;
      bars[n].style.height = Math.max(6, Math.min(100, h)).toFixed(1) + '%';
    }
  }

  function stop() {
    if (timer) { clearInterval(timer); }
    timer = null;
    for (var n = 0; n < bars.length; n += 1) { bars[n].style.height = '8%'; }
    card.classList.remove('is-live');
    lamp.className = 'lamp lamp--off';
    listen.classList.remove('is-on');
    listen.textContent = '收听';
    state.textContent = '已停止';
  }

  function start() {
    if (timer) { return; }
    timer = setInterval(paint, 110);
    card.classList.add('is-live');
    lamp.className = 'lamp lamp--green';
    listen.classList.add('is-on');
    listen.textContent = '停止';
    state.textContent = '正在接收';
  }

  listen.addEventListener('click', function () {
    if (timer) { stop(); } else { start(); }
  });

  stop();
})();