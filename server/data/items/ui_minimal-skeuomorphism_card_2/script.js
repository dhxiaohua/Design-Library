/* 指标切换：环形进度、指针与读数同步 */
(function () {
  var METRICS = {
    pass: { label: '出厂合格率', value: 97.2, unit: '%', delta: '+2.4%', up: true, note: '目标 95% · 连续 6 周达标' },
    load: { label: '平均负载', value: 64.8, unit: '%', delta: '-5.1%', up: false, note: '峰值 91% · 夜间自动降载' },
    temp: { label: '炉温稳定度', value: 88.5, unit: '℃', delta: '+0.6', up: true, note: '波动 ±0.8℃ · 处于标准区间' }
  };

  var label = document.getElementById('label');
  var value = document.getElementById('value');
  var unit = document.getElementById('unit');
  var delta = document.getElementById('delta');
  var note = document.getElementById('note');
  var arc = document.getElementById('arc');
  var needle = document.getElementById('needle');
  var tabs = document.querySelectorAll('.tab');

  function paint(key) {
    var data = METRICS[key];
    var ratio = Math.min(100, Math.max(0, data.value)) / 100;
    label.textContent = data.label;
    value.textContent = data.value.toFixed(1);
    unit.textContent = data.unit;
    delta.textContent = data.delta;
    delta.classList.toggle('up', data.up);
    delta.classList.toggle('down', !data.up);
    note.textContent = data.note;
    arc.setAttribute('stroke-dasharray', (ratio * 367).toFixed(1) + ' 490');
    needle.setAttribute('transform', 'rotate(' + (-135 + ratio * 270).toFixed(1) + ' 100 100)');
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (item) { item.classList.remove('is-on'); });
      tab.classList.add('is-on');
      paint(tab.getAttribute('data-key'));
    });
  });

  paint('pass');
})();