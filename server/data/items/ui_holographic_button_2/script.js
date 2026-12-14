/* 图标按钮：选中态、收藏态与状态提示 */
(function () {
  var tip = document.getElementById('tip');
  var buttons = document.querySelectorAll('.ico');
  var fav = document.getElementById('fav');

  buttons.forEach(function (ico) {
    if (ico.disabled) { return; }
    ico.addEventListener('click', function () {
      if (ico === fav) {
        var starred = ico.classList.toggle('is-fav');
        tip.textContent = starred ? '已加入收藏' : '已取消收藏';
        tip.style.color = starred ? 'var(--c4)' : 'var(--ink-dim)';
        return;
      }
      buttons.forEach(function (b) { b.classList.remove('is-on'); });
      ico.classList.add('is-on');
      tip.textContent = '当前状态：' + (ico.dataset.label || '');
      tip.style.color = 'var(--c1)';
    });
  });
})();