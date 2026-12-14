/* 加入清单按钮与计数 */
(function () {
  var add = document.getElementById('add');
  var hint = document.getElementById('hint');
  var count = 0;

  add.addEventListener('click', function () {
    var added = add.classList.toggle('is-added');
    count += added ? 1 : -1;
    add.textContent = added ? '已在清单' : '加入清单';
    hint.textContent = '清单里已有 ' + count + ' 件器材';
  });
})();