/* 点击回执：记录最近一次操作 */
(function () {
  var receipt = document.getElementById('receipt');
  var buttons = document.querySelectorAll('.btn');

  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      receipt.textContent = '已执行：' + btn.textContent.trim() + ' · ' + new Date().toLocaleTimeString();
      receipt.classList.add('is-on');
    });
  });
})();