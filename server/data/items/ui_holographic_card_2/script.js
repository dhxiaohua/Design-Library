/* 进度环采样：数值、环长与指标联动 */
(function () {
  var bar = document.getElementById('bar');
  var ringValue = document.getElementById('ringValue');
  var value = document.getElementById('value');
  var delta = document.getElementById('delta');
  var q = document.getElementById('q');
  var w = document.getElementById('w');
  var p = document.getElementById('p');
  var btn = document.getElementById('sample');
  var circumference = 2 * Math.PI * 58;
  var level = 72;

  bar.style.strokeDasharray = circumference.toFixed(2);

  function render(next) {
    level = next;
    var offset = circumference * (1 - level / 100);
    bar.style.strokeDashoffset = offset.toFixed(2);
    ringValue.textContent = level;
    value.innerHTML = level + '<em>%</em>';
    delta.textContent = level >= 70 ? '▲ 高于阈值' : '▼ 低于阈值';
    delta.style.color = level >= 70 ? 'var(--c3)' : 'var(--c1)';
    q.textContent = (900 + level * 40).toLocaleString('en-US');
    w.textContent = (20 + Math.round(level * 0.26)) + ' ms';
    p.textContent = 'cn-0' + (1 + level % 8);
  }

  btn.addEventListener('click', function () {
    var next = level + 6;
    if (next > 96) { next = 28; }
    render(next);
  });

  render(level);
})();