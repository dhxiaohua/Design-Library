/* 目录页：分类筛选、结果计数与购买反馈 */
(function () {
  var filters = Array.prototype.slice.call(document.querySelectorAll('#filters .filter'));
  var goods = Array.prototype.slice.call(document.querySelectorAll('#grid .good'));
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var mode = document.getElementById('mode');

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (other) { other.classList.toggle('is-on', other === filter); });
      var kind = filter.dataset.filter;
      var visible = 0;
      goods.forEach(function (good) {
        var show = kind === 'all' || good.dataset.kind === kind;
        good.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });
      count.textContent = '共 ' + visible + ' 件商品';
      empty.hidden = visible > 0;
    });
  });

  goods.forEach(function (good) {
    var cta = good.querySelector('.good__cta');
    cta.addEventListener('click', function () {
      if (cta.classList.contains('is-bought')) { return; }
      cta.classList.add('is-bought');
      cta.textContent = '已加入购物车';
      var picked = goods.filter(function (item) {
        return item.querySelector('.good__cta').classList.contains('is-bought');
      }).length;
      count.textContent = '共 ' + goods.length + ' 件商品 · 已选 ' + picked + ' 件';
    });
  });

  mode.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-dark');
    mode.setAttribute('aria-pressed', on ? 'true' : 'false');
    mode.textContent = on ? '常规模式' : '高亮模式';
  });
})();