/* 主按钮组：点击反馈回显 */
(function () {
  var tip = document.getElementById('tip');
  var wide = document.getElementById('wide');

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + (btn.dataset.state || '按钮') + ' — ' + btn.textContent.trim();
      tip.style.color = 'var(--c1)';
    });
  });

  wide.addEventListener('click', function () {
    wide.textContent = '正在跳转…';
    setTimeout(function () { wide.textContent = '进入控制台'; }, 1200);
  });
})();