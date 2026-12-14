/* 按钮点击反馈 */
(function () {
  var hint = document.getElementById('hint');
  var warn = document.getElementById('warn');
  var reset = document.getElementById('reset');

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      hint.textContent = '已触发：' + btn.textContent.trim();
      hint.style.color = 'var(--cyan)';
    });
  });

  warn.addEventListener('click', function () {
    hint.textContent = '已触发：强制中断（需二次确认）';
    hint.style.color = 'var(--danger)';
  });

  reset.addEventListener('click', function () {
    hint.textContent = '已触发：恢复默认';
    hint.style.color = 'var(--muted)';
  });
})();