/* 键盘可达：回车打开 */
(function () {
  var card = document.querySelector('.card');
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'link');
  card.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      card.style.borderColor = 'var(--accent)';
    }
  });
})();