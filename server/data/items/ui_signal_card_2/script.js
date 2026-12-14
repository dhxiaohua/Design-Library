/* 强度卡：重新采样并同步数值、评级与柱状图 */
(function () {
  var valueEl = document.getElementById('value');
  var gradeEl = document.getElementById('grade');
  var peakEl = document.getElementById('peak');
  var troughEl = document.getElementById('trough');
  var lossEl = document.getElementById('loss');
  var chart = document.getElementById('chart');
  var btn = document.getElementById('resample');

  function grade(db) {
    if (db >= -55) { return { label: 'A', cls: 'is-a' }; }
    if (db >= -70) { return { label: 'B', cls: 'is-b' }; }
    if (db >= -85) { return { label: 'C', cls: 'is-c' }; }
    return { label: 'D', cls: 'is-d' };
  }

  function sample() {
    var values = [];
    var i;
    for (i = 0; i < 24; i += 1) {
      values.push(Math.round(-96 + Math.random() * 56));
    }
    var peak = Math.max.apply(null, values);
    var trough = Math.min.apply(null, values);
    var avg = Math.round(values.reduce(function (sum, n) { return sum + n; }, 0) / values.length);

    valueEl.innerHTML = avg + '<em>dBm</em>';
    var g = grade(avg);
    gradeEl.textContent = g.label;
    gradeEl.className = 'grade ' + g.cls;
    peakEl.textContent = peak + ' dBm';
    troughEl.textContent = trough + ' dBm';
    lossEl.textContent = (Math.max(0.1, (trough + 100) / 40)).toFixed(1) + '%';

    chart.innerHTML = '';
    for (i = 0; i < values.length; i += 1) {
      var bar = document.createElement('i');
      var height = Math.round((values[i] + 100) * 1.5);
      bar.className = values[i] >= -55 ? 'is-hot' : '';
      bar.style.setProperty('--h', Math.max(6, Math.min(100, height)) + '%');
      chart.appendChild(bar);
    }
  }

  btn.addEventListener('click', function () {
    sample();
    btn.textContent = '已重新采样';
    setTimeout(function () { btn.textContent = '重新采样'; }, 1200);
  });

  sample();
})();