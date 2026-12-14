/* 点击后给出一行轻反馈 */
(function () {
  var hint = document.getElementById('hint');
  var timer = null;

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      hint.textContent = '已触发：' + btn.dataset.name;
      hint.classList.add('is-on');
      if (timer) { clearTimeout(timer); }
      timer = setTimeout(function () {
        hint.classList.remove('is-on');
      }, 1800);
    });
  });
})();