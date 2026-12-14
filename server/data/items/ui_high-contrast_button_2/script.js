/* 图标按钮组：单选互斥与状态提示 */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('#toolbar .icon'));
  var tip = document.getElementById('tip');

  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      buttons.forEach(function (other) {
        other.classList.remove('is-on');
        other.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-on');
      btn.setAttribute('aria-pressed', 'true');
      tip.textContent = '当前工具：' + btn.getAttribute('aria-label');
    });
  });
})();