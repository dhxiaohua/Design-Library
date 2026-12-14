/* 图标按钮：单选切换与状态提示 */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.ico'));
  var tip = document.getElementById('tip');

  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('is-on'); });
      btn.classList.add('is-on');
      tip.textContent = '当前选中：' + (btn.dataset.label || '');
    });
  });
})();