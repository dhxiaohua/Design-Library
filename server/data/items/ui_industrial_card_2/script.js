/* 产能卡：按区间重绘柱状图与读数 */
(function () {
  var data = {
    shift: { total: '7 480', rate: '106.9%', yoy: '+6.4%', defect: '12', values: [760, 980, 1120, 1240, 1180, 1090, 1110] },
    day: { total: '41 260', rate: '98.4%', yoy: '-2.1%', defect: '46', values: [4200, 6100, 7200, 6800, 7900, 5000, 4060] },
    week: { total: '268 900', rate: '103.2%', yoy: '+4.7%', defect: '158', values: [36400, 38200, 41900, 39100, 40200, 37800, 35300] }
  };

  var svg = document.getElementById('bars');
  var totalEl = document.getElementById('total');
  var deltaEl = document.getElementById('delta');
  var rateEl = document.getElementById('rate');
  var yoyEl = document.getElementById('yoy');
  var defectEl = document.getElementById('defect');
  var tabs = document.querySelectorAll('#tabs .tab');

  function draw(values) {
    var max = 0;
    values.forEach(function (value) { if (value > max) { max = value; } });
    var scale = max ? 92 / max : 0;
    var bars = svg.querySelectorAll('.bar');

    bars.forEach(function (bar, index) {
      var value = values[index] || 0;
      var height = Math.max(2, value * scale);
      bar.setAttribute('y', String(104 - height));
      bar.setAttribute('height', String(height));
      bar.setAttribute('class', value * scale < 72 ? 'bar bar--miss' : 'bar');
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (other) { other.classList.remove('is-on'); });
      tab.classList.add('is-on');
      var item = data[tab.dataset.span];
      totalEl.textContent = item.total;
      rateEl.textContent = item.rate;
      yoyEl.textContent = item.yoy;
      defectEl.textContent = item.defect;
      var up = item.yoy.charAt(0) === '+';
      deltaEl.textContent = (up ? '▲ ' : '▼ ') + item.yoy.replace('+', '').replace('-', '');
      deltaEl.classList.toggle('is-down', !up);
      yoyEl.classList.toggle('is-up', up);
      yoyEl.classList.toggle('is-down', !up);
      draw(item.values);
    });
  });

  draw(data.shift.values);
})();