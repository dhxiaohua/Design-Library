/* 登记表：字段校验与提交反馈 */
(function () {
  var form = document.getElementById('form');
  var errorEl = document.getElementById('error');
  var okEl = document.getElementById('ok');
  var submit = form.querySelector('.submit');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var nick = form.elements.nick;
    var mail = form.elements.mail;
    var pass = form.elements.pass;
    var bad = [];

    if (!nick.value.trim()) { bad.push(nick); }
    if (!mail.value.trim() || mail.value.indexOf('@') < 0) { bad.push(mail); }
    if (pass.value.length < 8) { bad.push(pass); }

    [nick, mail, pass].forEach(function (input) {
      input.classList.remove('is-bad');
    });

    if (bad.length) {
      bad.forEach(function (input) { input.classList.add('is-bad'); });
      errorEl.textContent = '请填写用户名、正确的邮箱，并设置至少 8 位密码';
      errorEl.hidden = false;
      okEl.hidden = true;
      return;
    }

    errorEl.hidden = true;
    var plan = form.querySelector('input[name="plan"]:checked');
    okEl.textContent = '注册成功，欢迎加入 ' + (plan ? plan.value : '会员') + ' 计划，编号 #' + nick.value.trim().toUpperCase();
    okEl.hidden = false;
    submit.disabled = true;
    submit.textContent = '已提交';
    setTimeout(function () {
      submit.disabled = false;
      submit.textContent = '加入频道';
    }, 1800);
  });
})();