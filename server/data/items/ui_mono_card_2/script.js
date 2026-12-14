/* 选档按钮反馈 */
(function () {
  document.querySelectorAll('.plan__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.plan').forEach(function (plan) {
        plan.style.borderColor = '';
      });
      btn.closest('.plan').style.borderColor = 'var(--accent)';
    });
  });
})();