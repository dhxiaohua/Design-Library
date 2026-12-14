/* 按钮组：点击反馈与状态提示 */
(function () {
  var tip = document.getElementById('tip');

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + btn.dataset.state + ' — ' + btn.textContent.trim();
      tip.style.color = 'var(--ink)';
    });
  });
})();