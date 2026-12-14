/* 战绩卡：切换周期并重绘像素柱状图 */
(function () {
  var data = {
    week: {
      values: [18, 26, 14, 32, 22, 38, 30, 46, 24, 33, 42, 28],
      total: '1,284',
      delta: '▲ 12.4%',
      best: '1,600',
      runs: '12',
      avg: '18:42'
    },
    month: {
      values: [34, 48, 28, 56, 40, 62, 52, 72, 44, 58, 66, 50],
      total: '8,940',
      delta: '▲ 26.8%',
      best: '3,200',
      runs: '48',
      avg: '24:18'
    },
    all: {
      values: [62, 88, 44, 96, 72, 108, 84, 120, 66, 92, 104, 78],
      total: '41,520',
      delta: '▼ 3.1%',
      best: '7,400',
      runs: '236',
      avg: '26:05'
    }
  };

  var bars = document.getElementById('bars');
  var best = document.getElementById('best');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('#tabs .tab'));
  var totalEl = document.getElementById('total');
  var deltaEl = document.getElementById('delta');
  var bestEl = document.getElementById('bestScore');
  var runsEl = document.getElementById('runs');
  var avgEl = document.getElementById('avg');
  var axisEl = document.getElementById('axis');

  function draw(values) {
    var max = Math.max.apply(null, values);
    var i;
    for (i = 0; i < values.length; i += 1) {
      var h = Math.round(values[i] / max * 88);
      var rect = bars.children[i];
      rect.setAttribute('y', String(96 - h));
      rect.setAttribute('height', String(h));
      rect.setAttribute('fill', i === values.length - 1 ? '#7ff0e8' : '#2c7f86');
    }
    best.setAttribute('d', 'M0 ' + (96 - 88) + ' H288');
    axisEl.textContent = '峰值 ' + max;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('is-on'); });
      tab.classList.add('is-on');
      var item = data[tab.dataset.range];
      totalEl.textContent = item.total;
      deltaEl.textContent = item.delta;
      deltaEl.style.color = item.delta.charAt(0) === '▼' ? '#e07a4f' : '#57c94b';
      bestEl.textContent = item.best;
      runsEl.textContent = item.runs;
      avgEl.textContent = item.avg;
      draw(item.values);
    });
  });

  draw(data.month.values);
})();