/* 点击轮换数据并更新趋势线 */
(function () {
  var SETS = [
    { num: '1,284', d: 'M0 26 L24 22 L48 24 L72 15 L96 18 L132 11' },
    { num: '1,512', d: 'M0 27 L24 25 L48 18 L72 20 L96 12 L132 14' },
    { num: '1,397', d: 'M0 21 L24 23 L48 26 L72 19 L96 21 L132 13' }
  ];
  var metric = document.getElementById('metric');
  var num = document.getElementById('num');
  var line = document.getElementById('line');
  var at = 0;

  metric.addEventListener('click', function () {
    metric.classList.add('is-swap');
    setTimeout(function () {
      at = (at + 1) % SETS.length;
      num.textContent = SETS[at].num;
      line.setAttribute('d', SETS[at].d);
      metric.classList.remove('is-swap');
    }, 400);
  });
})();