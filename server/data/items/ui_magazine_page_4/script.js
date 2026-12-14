/* 目录筛选：按栏目隐藏条目并统计数量 */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('#filter .filter__btn'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.toc__group'));
  var items = Array.prototype.slice.call(document.querySelectorAll('.toc__item'));
  var empty = document.getElementById('empty');
  var count = document.getElementById('count');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      var key = btn.dataset.key;
      var visible = 0;

      items.forEach(function (item) {
        var show = key === 'all' || item.dataset.key === key;
        item.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });

      groups.forEach(function (group) {
        var any = group.querySelectorAll('.toc__item:not(.is-hidden)').length > 0;
        group.classList.toggle('is-hidden', !any);
      });

      count.textContent = '共 ' + visible + ' 篇';
      empty.hidden = visible > 0;
    });
  });

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      items.forEach(function (row) { row.classList.remove('is-on'); });
      item.classList.add('is-on');
    });
  });
})();