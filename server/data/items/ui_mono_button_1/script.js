/* 点击反馈：短暂反色 */
(function () {
  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      var original = btn.style.filter;
      btn.style.filter = 'invert(.88)';
      setTimeout(function () { btn.style.filter = original; }, 160);
    });
  });
})();