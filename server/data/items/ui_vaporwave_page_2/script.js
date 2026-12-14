/* 终端播放器：频谱柱驱动、播放状态与列表切换 */
(function () {
  var wave = document.getElementById('wave');
  var bars = [];
  var i;
  for (i = 0; i < 28; i += 1) {
    var bar = document.createElement('i');
    bar.style.height = '12%';
    wave.appendChild(bar);
    bars.push(bar);
  }

  var rows = Array.prototype.slice.call(document.querySelectorAll('#plist .pl'));
  var npTitle = document.getElementById('npTitle');
  var npMeta = document.getElementById('npMeta');
  var statusEl = document.getElementById('status');
  var led = document.getElementById('led');
  var ppBtn = document.getElementById('ppBtn');
  var loopBtn = document.getElementById('loopBtn');
  var volFill = document.getElementById('volFill');
  var volText = document.getElementById('volText');
  var timer = null;
  var volume = 80;

  function paint() {
    for (var n = 0; n < bars.length; n += 1) {
      var base = 14 + Math.abs(Math.sin(n * 0.7 + Date.now() / 260)) * 78;
      bars[n].style.height = base.toFixed(1) + '%';
    }
  }

  function start() {
    if (timer) { return; }
    timer = setInterval(paint, 110);
    led.classList.add('is-on');
    statusEl.textContent = 'PLAYING.';
    ppBtn.classList.add('is-on');
  }

  function stop() {
    if (timer) { clearInterval(timer); }
    timer = null;
    for (var n = 0; n < bars.length; n += 1) { bars[n].style.height = '10%'; }
    led.classList.remove('is-on');
    statusEl.textContent = 'PAUSED.';
    ppBtn.classList.remove('is-on');
  }

  function select(row) {
    rows.forEach(function (item) { item.classList.toggle('is-on', item === row); });
    npTitle.textContent = row.dataset.title;
    npMeta.textContent = row.dataset.artist + ' · ' + row.dataset.len;
    statusEl.textContent = 'LOADING ' + row.dataset.title + ' ...';
    if (!timer) { start(); }
  }

  ppBtn.addEventListener('click', function () {
    if (timer) { stop(); } else { start(); }
  });

  loopBtn.addEventListener('click', function () {
    var on = loopBtn.classList.toggle('is-on');
    statusEl.textContent = on ? 'LOOP ON.' : 'LOOP OFF.';
  });

  volFill.parentNode.addEventListener('click', function (event) {
    var box = volFill.parentNode.getBoundingClientRect();
    volume = Math.round(Math.min(100, Math.max(0, (event.clientX - box.left) / box.width * 100)));
    volFill.style.width = volume + '%';
    volText.textContent = 'VOL ' + volume;
  });

  rows.forEach(function (row) {
    row.addEventListener('click', function () { select(row); });
  });

  paint();
})();