/* 方向键：点击与键盘方向键等价 */
(function () {
  var keys = document.querySelectorAll('.pad__key');
  var hint = document.getElementById('hint');
  var map = { ArrowUp: '.pad__key--up', ArrowDown: '.pad__key--down', ArrowLeft: '.pad__key--left', ArrowRight: '.pad__key--right' };

  function press(key) {
    keys.forEach(function (k) { k.classList.remove('is-on'); });
    key.classList.add('is-on');
    hint.textContent = '当前选择：' + key.dataset.dir;
  }

  keys.forEach(function (key) {
    key.addEventListener('click', function () { press(key); });
  });

  document.querySelectorAll('.side__key').forEach(function (key) {
    key.addEventListener('click', function () {
      hint.textContent = '已触发：' + key.dataset.label;
    });
  });

  document.addEventListener('keydown', function (event) {
    var selector = map[event.key];
    if (!selector) { return; }
    event.preventDefault();
    press(document.querySelector(selector));
  });
})();