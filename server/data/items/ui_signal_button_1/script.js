/* 主按钮组：点击反馈与发射状态切换 */
(function () {
  var tip = document.getElementById('tip');
  var transmit = document.getElementById('transmit');

  Array.prototype.slice.call(document.querySelectorAll('.btn')).forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + (btn.dataset.state || '') + ' — ' + btn.textContent.trim();
      tip.style.color = 'var(--accent)';
    });
  });

  transmit.addEventListener('click', function () {
    var on = transmit.classList.toggle('is-on');
    transmit.textContent = on ? '停止发射' : '开始发射';
    tip.textContent = on ? '发射中，功率 25 W' : '发射已停止';
    tip.style.color = on ? 'var(--red)' : 'var(--accent)';
  });
})();