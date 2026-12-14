/* 单选式图标按钮 */
(function () {
  var buttons = document.querySelectorAll('.icon');
  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('is-on'); });
      btn.classList.add('is-on');
    });
  });
})();