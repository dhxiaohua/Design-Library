/* 生长记录：周期切换驱动环形进度与指标刷新 */
(function () {
  var data = {
    day: { percent: 78, steps: '6,820 步', sleep: '7 小时 12 分', water: '1.6 L', logs: 3 },
    week: { percent: 62, steps: '38,400 步', sleep: '46 小时 05 分', water: '9.2 L', logs: 11 },
    month: { percent: 84, steps: '162,700 步', sleep: '188 小时 40 分', water: '41.5 L', logs: 26 }
  };

  var items = Array.prototype.slice.call(document.querySelectorAll('.seg__item'));
  var thumb = document.getElementById('thumb');
  var ringBar = document.getElementById('ringBar');
  var percentEl = document.getElementById('percent');
  var captionEl = document.getElementById('caption');
  var stepsEl = document.getElementById('mSteps');
  var sleepEl = document.getElementById('mSleep');
  var waterEl = document.getElementById('mWater');
  var logHint = document.getElementById('logHint');
  var logEmpty = document.getElementById('logEmpty');
  var entries = Array.prototype.slice.call(document.querySelectorAll('.entry'));
  var circle = 2 * Math.PI * 66;

  function render(key, index) {
    var item = data[key];
    items.forEach(function (el, i) { el.classList.toggle('is-on', i === index); });
    thumb.style.transform = 'translateX(' + index * 100 + '%)';
    ringBar.style.strokeDasharray = circle.toFixed(1);
    ringBar.style.strokeDashoffset = (circle * (1 - item.percent / 100)).toFixed(1);
    percentEl.innerHTML = item.percent + '<em>%</em>';
    captionEl.textContent = (key === 'day' ? '今日' : key === 'week' ? '本周' : '本月') + '目标完成 ' + item.percent + '%';
    stepsEl.textContent = item.steps;
    sleepEl.textContent = item.sleep;
    waterEl.textContent = item.water;
    logHint.textContent = '共 ' + item.logs + ' 条';
    logEmpty.hidden = item.logs > 0;
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () {
      render(item.dataset.key, index);
    });
  });

  render('day', 0);
})();