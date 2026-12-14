/* 电台控制条：播放进度推进、节目单切换、频道收藏 */
(function () {
  var slots = Array.prototype.slice.call(document.querySelectorAll('#scheduleList .slot'));
  var titleEl = document.getElementById('nowTitle');
  var artistEl = document.getElementById('nowArtist');
  var fillEl = document.getElementById('progress');
  var timeEl = document.getElementById('timeText');
  var toggleBtn = document.getElementById('toggleBtn');
  var playBtn = document.getElementById('playBtn');
  var favBtn = document.getElementById('favBtn');
  var clock = document.getElementById('clock');
  var timer = null;
  var seconds = 0;
  var total = 204;

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function format(s) {
    var m = Math.floor(s / 60);
    var r = Math.floor(s % 60);
    return m + ':' + pad(r);
  }

  function render() {
    fillEl.style.width = (seconds / total * 100).toFixed(2) + '%';
    timeEl.textContent = format(seconds) + ' / ' + format(total);
  }

  function start() {
    if (timer) { return; }
    timer = setInterval(function () {
      seconds += 1;
      if (seconds >= total) { seconds = 0; }
      render();
    }, 1000);
    toggleBtn.textContent = '❚❚';
    document.body.classList.add('is-playing');
  }

  function stop() {
    if (timer) { clearInterval(timer); }
    timer = null;
    toggleBtn.textContent = '▶';
    document.body.classList.remove('is-playing');
  }

  function pick(item) {
    slots.forEach(function (slot) { slot.classList.toggle('is-on', slot === item); });
    titleEl.textContent = item.dataset.title;
    artistEl.textContent = item.dataset.artist;
    total = Number(item.dataset.len);
    seconds = 0;
    render();
  }

  function step(dir) {
    var index = slots.findIndex(function (slot) { return slot.classList.contains('is-on'); });
    if (index < 0) { index = 0; }
    var next = (index + dir + slots.length) % slots.length;
    pick(slots[next]);
  }

  toggleBtn.addEventListener('click', function () {
    if (timer) { stop(); } else { start(); }
  });

  playBtn.addEventListener('click', function () {
    if (timer) { stop(); } else { start(); }
    playBtn.textContent = timer ? '❚❚ 正在收听' : '▶ 收听直播';
  });

  favBtn.addEventListener('click', function () {
    var on = favBtn.classList.toggle('is-on');
    favBtn.textContent = on ? '★ 已收藏频道' : '☆ 收藏频道';
  });

  document.getElementById('prevBtn').addEventListener('click', function () { step(-1); });
  document.getElementById('nextBtn').addEventListener('click', function () { step(1); });

  slots.forEach(function (slot) {
    slot.addEventListener('click', function () { pick(slot); });
  });

  function tick() {
    var d = new Date();
    clock.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  tick();
  setInterval(tick, 1000);
  render();
})();