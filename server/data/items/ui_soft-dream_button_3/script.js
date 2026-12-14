/* 分段滑块、圆形开关与日期选择 */
(function () {
  var seg = document.getElementById('seg');
  var thumb = document.getElementById('thumb');
  var note = document.getElementById('note');
  var items = Array.prototype.slice.call(seg.querySelectorAll('.seg__item'));
  var sw = document.getElementById('sw');
  var dates = Array.prototype.slice.call(document.querySelectorAll('.date'));
  var dateNote = document.getElementById('dateNote');

  function select(index) {
    items.forEach(function (item, i) { item.classList.toggle('is-on', i === index); });
    thumb.style.transform = 'translateX(' + index * 100 + '%)';
    note.textContent = '当前视图：' + items[index].textContent.trim();
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () { select(index); });
  });

  sw.addEventListener('click', function () {
    var on = sw.classList.toggle('is-on');
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    note.textContent = on ? '当前视图：日（提醒已开启）' : '当前视图：日（提醒已关闭）';
  });

  dates.forEach(function (date) {
    date.addEventListener('click', function () {
      dates.forEach(function (other) { other.classList.remove('is-on'); });
      date.classList.add('is-on');
      dateNote.textContent = '已选择：' + date.dataset.day + '（' + date.querySelector('em').textContent + '）';
    });
  });
})();