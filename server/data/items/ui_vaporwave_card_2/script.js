/* 数据卡：切换统计周期并更新折线 */
(function () {
  var data = {
    week: {
      value: '42.8', unit: '小时', delta: '▲ 18.4%',
      peak: '02:00', fav: '18', days: '27',
      line: 'M0 78 L40 70 L80 74 L120 54 L160 60 L200 40 L240 48 L280 26 L320 32',
      area: 'M0 78 L40 70 L80 74 L120 54 L160 60 L200 40 L240 48 L280 26 L320 32 L320 96 L0 96 Z'
    },
    month: {
      value: '168.4', unit: '小时', delta: '▲ 6.2%',
      peak: '01:30', fav: '63', days: '90',
      line: 'M0 84 L40 78 L80 66 L120 72 L160 52 L200 58 L240 34 L280 40 L320 20',
      area: 'M0 84 L40 78 L80 66 L120 72 L160 52 L200 58 L240 34 L280 40 L320 20 L320 96 L0 96 Z'
    },
    year: {
      value: '1420.9', unit: '小时', delta: '▼ 2.8%',
      peak: '03:10', fav: '241', days: '365',
      line: 'M0 60 L40 68 L80 50 L120 58 L160 44 L200 62 L240 36 L280 44 L320 28',
      area: 'M0 60 L40 68 L80 50 L120 58 L160 44 L200 62 L240 36 L280 44 L320 28 L320 96 L0 96 Z'
    }
  };

  var tabs = document.querySelectorAll('#tabs .tab');
  var valueEl = document.getElementById('value');
  var deltaEl = document.getElementById('delta');
  var lineEl = document.getElementById('line');
  var areaEl = document.getElementById('area');
  var dotEl = document.getElementById('dot');
  var statEls = document.querySelectorAll('.metric__stats strong');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.toggle('is-on', t === tab); });
      var item = data[tab.dataset.range];
      if (!item) { return; }
      valueEl.innerHTML = item.value + '<em>' + item.unit + '</em>';
      deltaEl.textContent = item.delta;
      deltaEl.style.color = item.delta.charAt(0) === '▼' ? '#8bf3ff' : '#ff9ad5';
      lineEl.setAttribute('d', item.line);
      areaEl.setAttribute('d', item.area);
      var last = item.line.split('L').pop().trim().split(' ');
      dotEl.setAttribute('cx', last[0]);
      dotEl.setAttribute('cy', last[1]);
      statEls[0].textContent = item.peak;
      statEls[1].textContent = item.fav;
      statEls[2].textContent = item.days;
    });
  });
})();