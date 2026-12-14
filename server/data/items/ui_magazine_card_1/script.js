/* 收藏切换与摘要展开 */
(function () {
  var card = document.getElementById('card');
  var book = document.getElementById('book');
  var state = document.getElementById('state');
  var more = document.getElementById('more');
  var toggle = document.getElementById('toggle');

  book.addEventListener('click', function () {
    var on = card.classList.toggle('is-saved');
    state.textContent = on ? '已收藏' : '未收藏';
  });

  toggle.addEventListener('click', function () {
    var open = more.hidden;
    more.hidden = !open;
    toggle.textContent = open ? '收起摘要' : '展开摘要';
  });
})();