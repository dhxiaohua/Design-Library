/* 图标按钮：选中态与操作提示 */
(function () {
  var tip = document.getElementById('tip');
  var icons = Array.prototype.slice.call(document.querySelectorAll('.icon'));

  icons.forEach(function (icon) {
    if (icon.disabled) { return; }
    icon.addEventListener('click', function () {
      var on = icon.classList.toggle('is-on');
      tip.textContent = '当前操作：' + icon.dataset.label + (on ? '（已开启）' : '（已关闭）');
      tip.style.color = on ? '#8b74e2' : '#5d5478';
    });
  });
})();