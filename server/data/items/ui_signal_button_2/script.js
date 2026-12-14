/* 图标按钮组：选中态切换与状态提示 */
(function () {
  var tip = document.getElementById('tip');
  var icos = Array.prototype.slice.call(document.querySelectorAll('.ico'));

  icos.forEach(function (ico) {
    if (ico.disabled) { return; }
    ico.addEventListener('click', function () {
      var on = ico.classList.toggle('is-on');
      tip.textContent = (on ? '已开启：' : '已关闭：') + (ico.dataset.label || '');
      tip.style.color = on ? 'var(--accent)' : 'var(--ink-3)';
    });
  });
})();