/* 菜单分类筛选、预约按钮反馈 */
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.menu__tab'));
  var dishes = Array.prototype.slice.call(document.querySelectorAll('.dish'));
  var title = document.getElementById('menuTitle');
  var order = document.getElementById('order');
  var cta = document.getElementById('cta');
  var names = { all: '今日菜单', macaron: '马卡龙', cake: '蛋糕', drink: '饮品' };

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (other) { other.classList.remove('is-on'); });
      tab.classList.add('is-on');
      var kind = tab.dataset.kind;
      title.textContent = names[kind];
      dishes.forEach(function (dish) {
        dish.classList.toggle('is-hidden', kind !== 'all' && dish.dataset.kind !== kind);
      });
    });
  });

  order.addEventListener('click', function () {
    var on = order.classList.toggle('is-on');
    order.textContent = on ? '已收到预约' : '预约取货';
  });

  cta.addEventListener('click', function () {
    var tab = document.querySelector('.menu__tab[data-kind="all"]');
    tab.click();
    title.textContent = '今日甜点 · 现烤现卖';
  });
})();