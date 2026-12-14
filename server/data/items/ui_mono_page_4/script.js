/* 提交前做基础校验 */
(function () {
  var form = document.getElementById('form');
  var error = document.getElementById('error');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var email = form.elements.email.value.trim();
    var password = form.elements.password.value.trim();

    if (!email || !password) {
      error.hidden = false;
      return;
    }

    error.hidden = true;
    var button = form.querySelector('.submit');
    button.textContent = '登录中…';
    button.disabled = true;
    setTimeout(function () {
      button.textContent = '登录';
      button.disabled = false;
    }, 1200);
  });
})();