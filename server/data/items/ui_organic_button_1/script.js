/* 胶囊按钮组：点击反馈与宽按钮切换 */
(function () {
  var tip = document.getElementById('tip');
  var wide = document.getElementById('wide');

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + (btn.dataset.state || '') + ' — ' + btn.textContent.trim();
    });
  });

  wide.addEventListener('click', function () {
    var on = wide.classList.toggle('is-on');
    wide.textContent = on ? '已订阅每周时令提醒' : '订阅每周时令提醒';
    tip.textContent = on ? '提醒已开启' : '提醒已关闭';
  });
})();