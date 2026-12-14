/* 生态数据卡：切换统计区间并刷新环形与折线 */
(function () {
  var data = {
    month: {
      value: '3.24', delta: '▲ 同比 +12.4%', ring: 74, ringText: '目标 2.8%',
      compost: '8.4 t', worm: '每平米 31 条',
      line: 'M0 72 L30 68 L60 64 L90 58 L120 54 L150 44 L180 40 L210 32 L240 28 L270 22 L300 18'
    },
    quarter: {
      value: '3.02', delta: '▲ 同比 +9.1%', ring: 68, ringText: '目标 2.8%',
      compost: '24.7 t', worm: '每平米 28 条',
      line: 'M0 76 L30 72 L60 68 L90 64 L120 56 L150 58 L180 48 L210 44 L240 38 L270 34 L300 28'
    },
    year: {
      value: '2.86', delta: '▼ 同比 -2.3%', ring: 55, ringText: '目标 2.8%',
      compost: '96.2 t', worm: '每平米 25 条',
      line: 'M0 80 L30 76 L60 70 L90 66 L120 60 L150 58 L180 50 L210 52 L240 44 L270 40 L300 34'
    }
  };

  var tabs = document.querySelectorAll('#tabs .tabs__item');
  var valueEl = document.getElementById('value');
  var deltaEl = document.getElementById('delta');
  var ringBar = document.getElementById('ringBar');
  var ringText = document.getElementById('ringText');
  var lineEl = document.getElementById('line');
  var areaEl = document.getElementById('area');
  var dotEl = document.getElementById('dot');
  var compostEl = document.getElementById('sCompost');
  var wormEl = document.getElementById('sWorm');
  var circle = 2 * Math.PI * 48;

  function render(item) {
    valueEl.innerHTML = item.value + '<em>%</em>';
    deltaEl.textContent = item.delta;
    deltaEl.style.color = item.delta.charAt(0) === '▼' ? 'var(--clay)' : 'var(--moss-deep)';
    ringBar.style.strokeDasharray = circle.toFixed(1);
    ringBar.style.strokeDashoffset = (circle * (1 - item.ring / 100)).toFixed(1);
    ringText.textContent = item.ringText;
    lineEl.setAttribute('d', item.line);
    areaEl.setAttribute('d', item.line + ' L300 90 L0 90 Z');
    var last = item.line.split('L').pop().trim().split(' ');
    dotEl.setAttribute('cx', last[0]);
    dotEl.setAttribute('cy', last[1]);
    compostEl.textContent = item.compost;
    wormEl.textContent = item.worm;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.toggle('is-on', t === tab); });
      render(data[tab.dataset.key]);
    });
  });

  render(data.month);
})();