/* 问答展开：单条手风琴 + 全部展开 */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.qa__item'));
  var allBtn = document.getElementById('all');
  var allOpen = false;

  function setState(item, open) {
    item.classList.toggle('is-open', open);
    var body = item.querySelector('.qa__a');
    body.style.maxHeight = open ? body.scrollHeight + 'px' : '0px';
  }

  items.forEach(function (item) {
    item.querySelector('.qa__q').addEventListener('click', function () {
      var open = !item.classList.contains('is-open');
      items.forEach(function (row) { setState(row, false); });
      setState(item, open);
      allOpen = false;
      allBtn.textContent = '展开全部问答';
    });
  });

  allBtn.addEventListener('click', function () {
    allOpen = !allOpen;
    items.forEach(function (row) { setState(row, allOpen); });
    allBtn.textContent = allOpen ? '收起全部问答' : '展开全部问答';
  });

  setState(items[0], true);
})();