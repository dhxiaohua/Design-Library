/* 主按钮组：选中态切换与状态提示 */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.group .btn'));
  var tip = document.getElementById('tip');
  var mode = document.getElementById('mode');

  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      var on = btn.classList.toggle('is-on');
      tip.textContent = on ? '已选中：' + btn.textContent : '已取消：' + btn.textContent;
    });
  });

  mode.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-dark');
    mode.setAttribute('aria-pressed', on ? 'true' : 'false');
    mode.textContent = on ? '常规模式' : '高亮模式';
  });
})();