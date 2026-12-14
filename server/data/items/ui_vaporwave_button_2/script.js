/* 图标按钮：播放态、收藏态与状态提示 */
(function () {
  var tip = document.getElementById('tip');
  var play = document.querySelector('.ico--play');
  var fav = document.querySelectorAll('.ico')[3];

  play.addEventListener('click', function () {
    var on = play.classList.toggle('is-playing');
    play.classList.toggle('is-on', on);
    tip.textContent = '当前状态：' + (on ? '播放' : '暂停');
    tip.style.color = on ? 'var(--cyan-2)' : 'var(--gold)';
  });

  fav.addEventListener('click', function () {
    var on = fav.classList.toggle('is-fav');
    tip.textContent = on ? '已加入收藏' : '已取消收藏';
    tip.style.color = on ? 'var(--pink-2)' : 'var(--gold)';
  });

  document.querySelectorAll('.ico').forEach(function (ico) {
    if (ico.disabled || ico === play || ico === fav) { return; }
    ico.addEventListener('click', function () {
      tip.textContent = '已触发：' + (ico.dataset.label || '');
      tip.style.color = 'var(--cyan-2)';
    });
  });
})();