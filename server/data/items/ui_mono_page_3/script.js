/* 分类筛选 */
(function () {
  var filters = document.querySelectorAll('#filters .filter');
  var works = document.querySelectorAll('.work');
  var empty = document.getElementById('empty');

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (f) { f.classList.toggle('is-on', f === filter); });
      var kind = filter.dataset.filter;
      var visible = 0;
      works.forEach(function (work) {
        var show = kind === 'all' || work.dataset.kind === kind;
        work.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });
      empty.hidden = visible > 0;
    });
  });
})();