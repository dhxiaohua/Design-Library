/* 调度台：频道切换、频谱刷新与链路状态灯轮询 */
(function () {
  var chans = Array.prototype.slice.call(document.querySelectorAll('.chan'));
  var bars = document.getElementById('bars');
  var chanName = document.getElementById('chanName');
  var freqEl = document.getElementById('freq');
  var dbEl = document.getElementById('db');
  var busyEl = document.getElementById('busy');
  var berEl = document.getElementById('ber');
  var lampGrid = document.getElementById('lampGrid');
  var lampCount = document.getElementById('lampCount');
  var clock = document.getElementById('clock');
  var cells = [];
  var lamps = [];
  var level = 88;
  var i;

  for (i = 0; i < 24; i += 1) {
    var cell = document.createElement('div');
    var fill = document.createElement('i');
    cell.className = 'bar-cell';
    cell.appendChild(fill);
    bars.appendChild(cell);
    cells.push(fill);
  }

  for (i = 0; i < 32; i += 1) {
    var lamp = document.createElement('span');
    lamp.className = 'lamps__cell';
    lampGrid.appendChild(lamp);
    lamps.push(lamp);
  }

  function paint(base) {
    var t = Date.now() / 620;
    var heights = [];
    var order = [];
    var n;
    for (n = 0; n < cells.length; n += 1) {
      var wave = Math.sin(t + n * 0.55) * 15 + Math.sin(t * 0.53 + n * 0.23) * 9;
      heights.push(Math.max(4, Math.min(99, base + wave)));
      order.push(n);
    }
    order.sort(function (a, b) { return heights[b] - heights[a]; });
    var hot = {};
    for (n = 0; n < 3; n += 1) { hot[order[n]] = true; }
    for (n = 0; n < cells.length; n += 1) {
      cells[n].style.height = heights[n].toFixed(1) + '%';
      cells[n].parentNode.classList.toggle('is-hot', hot[n] === true);
    }
    dbEl.textContent = String(Math.round(-120 + base * 0.74));
    busyEl.textContent = String(Math.round(base * 0.36));
    berEl.textContent = (0.0018 + (100 - base) * 0.00006).toFixed(4);
  }

  function cycleLamps() {
    var live = 0;
    for (var n = 0; n < lamps.length; n += 1) {
      var roll = Math.random();
      var state = roll > 0.88 ? 'is-red' : roll > 0.72 ? 'is-amber' : roll > 0.24 ? 'is-green' : '';
      lamps[n].className = 'lamps__cell' + (state ? ' ' + state : '');
      if (state) { live += 1; }
    }
    lampCount.textContent = live < 10 ? '0' + live : String(live);
  }

  chans.forEach(function (chan) {
    chan.addEventListener('click', function () {
      chans.forEach(function (item) { item.classList.toggle('is-on', item === chan); });
      chanName.textContent = chan.dataset.name;
      freqEl.textContent = Number(chan.dataset.freq).toFixed(3) + ' MHz';
      level = Number(chan.dataset.lv);
      paint(level);
    });
  });

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function tick() {
    var d = new Date();
    clock.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  tick();
  setInterval(tick, 1000);
  setInterval(function () { paint(level); }, 260);
  setInterval(cycleLamps, 1500);
  cycleLamps();
  paint(level);
})();