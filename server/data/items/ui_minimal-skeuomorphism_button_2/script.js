/* 单选状态与动作提示 */
(function () {
  var tip = document.getElementById('tip');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.ico'));

  buttons.forEach(function (button) {
    if (button.disabled) { return; }
    button.addEventListener('click', function () {
      buttons.forEach(function (item) { item.classList.remove('is-on'); });
      button.classList.add('is-on');
      var label = button.getAttribute('aria-label') || button.textContent.trim();
      tip.textContent = '当前动作：' + label;
    });
  });
})();