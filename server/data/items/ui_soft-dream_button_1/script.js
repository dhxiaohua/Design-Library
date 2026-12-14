/* 点击反馈：提示文案与按钮状态 */
(function () {
  var tip = document.getElementById('tip');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.btn'));

  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      var label = btn.textContent.trim();
      tip.textContent = '已点击：' + label + '（这会是一个温柔的动作）';
      tip.style.color = '#8b74e2';
      btn.classList.add('is-on');
      setTimeout(function () { btn.classList.remove('is-on'); }, 420);
    });
  });
})();