/* 计费周期切换与方案选择 */
(function () {
  var items = document.querySelectorAll('.seg__item');
  var thumb = document.getElementById('thumb');
  var tip = document.getElementById('tip');
  var prices = { '1': { month: 0, year: 0 }, '2': { month: 128, year: 106 }, '3': { month: 468, year: 390 } };

  function render(cycle) {
    Object.keys(prices).forEach(function (key) {
      var el = document.getElementById('price-' + key);
      if (el) { el.textContent = prices[key][cycle]; }
    });
    tip.textContent = cycle === 'year' ? '当前计费周期：年付（已折算到每月）' : '当前计费周期：月付';
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () {
      items.forEach(function (i) { i.classList.toggle('is-on', i === item); });
      thumb.style.transform = 'translateX(' + index * 100 + '%)';
      render(item.dataset.cycle);
    });
  });

  document.querySelectorAll('.plan .btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var plan = btn.closest('.plan');
      if (!plan) { return; }
      document.querySelectorAll('.plan').forEach(function (p) { p.classList.remove('is-picked'); });
      plan.classList.add('is-picked');
      tip.textContent = '已选择：' + (btn.dataset.plan || '') + ' 套餐';
    });
  });

  render('month');
})();