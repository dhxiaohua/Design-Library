/* 开关切换与选项轮换 */
(function () {
  document.querySelectorAll('.switch').forEach(function (item) {
    item.addEventListener('click', function () {
      var on = item.classList.toggle('is-on');
      item.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  });

  document.querySelectorAll('.row__option').forEach(function (item) {
    var values = item.dataset.values.split(',');
    var at = 0;
    item.addEventListener('click', function () {
      at = (at + 1) % values.length;
      item.textContent = values[at];
    });
  });
})();