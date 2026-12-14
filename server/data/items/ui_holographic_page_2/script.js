/* 分类筛选与作品选中 */
(function () {
  var filters = document.querySelectorAll('.filter');
  var works = document.querySelectorAll('.work');
  var empty = document.getElementById('empty');
  var count = document.getElementById('count');
  var spot = document.getElementById('spot');
  var spotTitle = document.getElementById('spotTitle');
  var spotText = document.getElementById('spotText');

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (f) { f.classList.toggle('is-on', f === filter); });
      var kind = filter.dataset.kind;
      var visible = 0;
      works.forEach(function (work) {
        var show = kind === 'all' || work.dataset.kind === kind;
        work.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });
      count.textContent = visible + ' 件作品';
      empty.hidden = visible > 0;
    });
  });

  works.forEach(function (work) {
    work.addEventListener('click', function () {
      works.forEach(function (w) { w.style.borderColor = ''; });
      work.style.borderColor = 'rgba(255,255,255,.45)';
      spotTitle.textContent = work.querySelector('.work__title').textContent;
      spotText.textContent = work.querySelector('.work__meta').textContent;
      spot.hidden = false;
    });
  });

  document.getElementById('close').addEventListener('click', function () {
    spot.hidden = true;
    works.forEach(function (w) { w.style.borderColor = ''; });
  });
})();