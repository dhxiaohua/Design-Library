/* 表单页：逐项校验、错误强提示与提交反馈 */
(function () {
  var form = document.getElementById('form');
  var errorEl = document.getElementById('error');
  var okEl = document.getElementById('ok');
  var submit = form.querySelector('.submit');
  var mode = document.getElementById('mode');

  function mark(input, bad) {
    input.classList.toggle('is-bad', bad);
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name;
    var mail = form.elements.mail;
    var session = form.querySelector('input[name="session"]:checked');
    var problems = [];

    mark(name, !name.value.trim());
    mark(mail, !mail.value.trim() || mail.value.indexOf('@') < 0);

    if (!name.value.trim()) { problems.push('姓名不能为空'); }
    if (!mail.value.trim()) { problems.push('电子邮箱不能为空'); }
    else if (mail.value.indexOf('@') < 0) { problems.push('电子邮箱格式不正确'); }
    if (!session) { problems.push('请选择参加场次'); }

    if (problems.length) {
      errorEl.textContent = '无法提交：' + problems.join('；') + '。请修正标红的字段后重试。';
      errorEl.hidden = false;
      okEl.hidden = true;
      return;
    }

    errorEl.hidden = true;
    okEl.textContent = '报名成功：' + name.value.trim() + ' · ' + session.value + '。确认信已发送至 ' + mail.value.trim() + '。';
    okEl.hidden = false;
    submit.disabled = true;
    submit.textContent = '已提交';
    setTimeout(function () {
      submit.disabled = false;
      submit.textContent = '提交报名';
    }, 1800);
  });

  mode.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-dark');
    mode.setAttribute('aria-pressed', on ? 'true' : 'false');
    mode.textContent = on ? '常规模式' : '高亮模式';
  });
})();