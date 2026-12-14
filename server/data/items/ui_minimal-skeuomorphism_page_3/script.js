/* 密码强度提示与提交校验 */
(function () {
  var form = document.getElementById('form');
  var error = document.getElementById('error');
  var bar = document.getElementById('pwdBar');
  var mail = document.querySelector('input[name="mail"]');
  var mailHint = document.getElementById('mailHint');

  form.elements.pwd.addEventListener('input', function () {
    var value = form.elements.pwd.value;
    var score = 0;
    if (value.length >= 8) { score += 34; }
    if (/[0-9]/.test(value)) { score += 33; }
    if (/[a-zA-Z]/.test(value)) { score += 33; }
    bar.style.width = Math.min(100, score) + '%';
    bar.style.background = score > 66 ? '#5c7a52' : score > 33 ? '#c08a3e' : 'var(--accent)';
  });

  mail.addEventListener('blur', function () {
    var value = mail.value.trim();
    mailHint.textContent = value && value.indexOf('@') < 0
      ? '邮箱格式看起来不太对'
      : '用于接收每月寄送提醒';
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var nick = form.elements.nick.value.trim();
    var address = form.elements.mail.value.trim();
    var pwd = form.elements.pwd.value.trim();

    if (!nick || !address || !pwd) {
      error.hidden = false;
      return;
    }
    if (address.indexOf('@') < 0) {
      error.hidden = false;
      error.textContent = '邮箱格式看起来不太对';
      return;
    }

    error.hidden = true;
    error.textContent = '请填写称呼、邮箱与密码';
    var button = form.querySelector('.submit');
    button.textContent = '正在寄出…';
    button.disabled = true;
    setTimeout(function () {
      button.textContent = '注册成功，第一本已在路上';
      button.disabled = false;
    }, 1400);
  });
})();