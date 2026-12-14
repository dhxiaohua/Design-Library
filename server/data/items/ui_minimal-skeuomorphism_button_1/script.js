/* 点击反馈：按钮文案短暂切换 */
(function () {
  var tip = document.getElementById('tip');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.btn'));

  buttons.forEach(function (button) {
    if (button.disabled) { return; }
    button.addEventListener('click', function () {
      var label = button.textContent;
      button.textContent = '已触发';
      tip.textContent = '刚刚点击了「' + label + '」';
      setTimeout(function () { button.textContent = label; }, 1200);
    });
  });
})();