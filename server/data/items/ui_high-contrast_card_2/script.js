/* 指标卡：切换周期后刷新数字、涨跌与柱状图 */
(function () {
  var data = {
    month: {
      value: '128,460',
      delta: '+12.4%',
      down: false,
      stats: ['9,180', '2,640', '78.2%'],
      bars: [38, 44, 41, 56, 52, 63, 58, 71, 66, 79, 74, 92]
    },
    quarter: {
      value: '366,920',
      delta: '+8.1%',
      down: false,
      stats: ['26,540', '7,910', '81.5%'],
      bars: [45, 52, 49, 58, 55, 66, 61, 70, 74, 69, 81, 88]
    },
    year: {
      value: '1,286,400',
      delta: '-3.2%',
      down: true,
      stats: ['92,700', '41,300', '70.4%'],
      bars: [72, 68, 75, 61, 58, 64, 52, 49, 55, 47, 43, 38]
    }
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('#tabs .tab'));
  var bars = document.getElementById('bars');
  var valueEl = document.getElementById('value');
  var deltaEl = document.getElementById('delta');
  var statEls = document.querySelectorAll('.card__stats strong');

  function drawBars(values) {
    bars.innerHTML = '';
    var max = Math.max.apply(null, values);
    values.forEach(function (value) {
      var bar = document.createElement('i');
      bar.style.setProperty('--h', Math.round(value / max * 100) + '%');
      if (value === max) { bar.classList.add('is-peak'); }
      bars.appendChild(bar);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (other) { other.classList.toggle('is-on', other === tab); });
      var item = data[tab.dataset.range];
      valueEl.textContent = item.value;
      deltaEl.textContent = item.delta;
      deltaEl.classList.toggle('is-down', item.down);
      item.stats.forEach(function (text, index) { statEls[index].textContent = text; });
      drawBars(item.bars);
    });
  });

  drawBars(data.month.bars);
})();