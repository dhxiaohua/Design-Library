/* 按钮组：点击反馈与播放按钮状态切换 */
(function () {
  var tip = document.getElementById('tip');
  var play = document.getElementById('play');

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + (btn.dataset.state || '') + ' — ' + btn.textContent.trim();
      tip.style.color = 'var(--cyan-2)';
    });
  });

  play.addEventListener('click', function () {
    var on = play.classList.toggle('is-on');
    play.textContent = on ? '❚❚ 正在播放' : '▶ 开始播放';
    play.style.filter = on ? 'hue-rotate(50deg)' : '';
  });
})();