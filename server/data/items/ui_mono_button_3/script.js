/* 分段切换：滑块位移 + 文字提示 */
(function () {
  var seg = document.getElementById('seg');
  var thumb = document.getElementById('thumb');
  var tip = document.getElementById('tip');
  var items = Array.prototype.slice.call(seg.querySelectorAll('.seg__item'));

  function select(index) {
    items.forEach(function (item, i) {
      item.classList.toggle('is-on', i === index);
    });
    thumb.style.transform = 'translateX(' + index * 100 + '%)';
    tip.textContent = '当前视图：' + items[index].textContent.trim();
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () { select(index); });
  });

  seg.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') { return; }
    var current = items.findIndex(function (item) { return item.classList.contains('is-on'); });
    var next = event.key === 'ArrowRight'
      ? (current + 1) % items.length
      : (current - 1 + items.length) % items.length;
    event.preventDefault();
    select(next);
  });
})();