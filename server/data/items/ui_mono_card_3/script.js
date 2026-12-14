/* 更多操作展开 */
(function () {
  var more = document.getElementById('more');
  var menu = document.getElementById('menu');

  more.addEventListener('click', function () {
    menu.hidden = !menu.hidden;
    more.textContent = menu.hidden ? '更多' : '收起';
  });
})();