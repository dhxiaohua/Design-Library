/* 图标按钮单选激活并更新状态行 */
(function () {
  var icons = document.querySelectorAll('.icon');
  var tip = document.getElementById('tip');
  var lamp = document.getElementById('lamp');

  icons.forEach(function (icon) {
    if (icon.disabled) { return; }
    icon.addEventListener('click', function () {
      icons.forEach(function (other) { other.classList.remove('is-on'); });
      icon.classList.add('is-on');
      tip.textContent = '当前工具：' + (icon.dataset.name || '');
      lamp.style.background = '#f2c200';
      lamp.style.boxShadow = '0 0 6px rgba(242,194,0,.6)';
    });
  });
})();