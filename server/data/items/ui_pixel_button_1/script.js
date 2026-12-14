/* 主按钮组：按下态反馈与点击结果 */
(function () {
  var press = document.getElementById('press');
  var state = document.getElementById('state');
  var tip = document.getElementById('tip');

  press.addEventListener('mousedown', function () {
    state.textContent = 'STATE: PRESSED';
    state.style.color = 'var(--gold)';
  });

  press.addEventListener('mouseup', function () {
    state.textContent = 'STATE: IDLE';
    state.style.color = 'var(--teal)';
  });

  press.addEventListener('mouseleave', function () {
    state.textContent = 'STATE: IDLE';
    state.style.color = 'var(--teal)';
  });

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + btn.textContent.trim();
    });
  });
})();