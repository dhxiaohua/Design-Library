/* 目录页：刻度条设定频率下限并与类型筛选联动 */
(function () {
  var track = document.getElementById('track');
  var mark = document.getElementById('mark');
  var minFreq = document.getElementById('minFreq');
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var stations = Array.prototype.slice.call(document.querySelectorAll('.station'));
  var empty = document.getElementById('empty');
  var countEl = document.getElementById('count');
  var kind = 'all';
  var floor = 88;

  function apply() {
    var visible = 0;
    stations.forEach(function (station) {
      var freq = Number(station.dataset.freq);
      var show = (kind === 'all' || station.dataset.kind === kind) && freq >= floor;
      station.classList.toggle('is-hidden', !show);
      if (show) { visible += 1; }
    });
    empty.hidden = visible > 0;
    countEl.textContent = '显示 ' + visible + ' / ' + stations.length + ' 座';
  }

  function setFloor(value) {
    floor = Math.max(88, Math.min(160, value));
    var ratio = (floor - 88) / (160 - 88);
    mark.style.left = (ratio * 100).toFixed(2) + '%';
    minFreq.textContent = floor.toFixed(1);
    apply();
  }

  track.addEventListener('click', function (event) {
    var box = track.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    setFloor(88 + ratio * 72);
  });

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (f) { f.classList.toggle('is-on', f === filter); });
      kind = filter.dataset.kind;
      apply();
    });
  });

  setFloor(88);
})();