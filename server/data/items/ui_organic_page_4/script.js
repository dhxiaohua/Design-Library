/* 预约表单：必填校验与提交确认 */
(function () {
  var form = document.getElementById('form');
  var panel = document.querySelector('.panel');
  var done = document.getElementById('done');
  var doneText = document.getElementById('doneText');
  var error = document.getElementById('error');
  var submit = form.querySelector('.submit');
  var name = document.getElementById('name');
  var contact = document.getElementById('contact');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var nameValue = name.value.trim();
    var contactValue = contact.value.trim();
    var topic = form.querySelector('input[name="topic"]:checked');

    name.classList.remove('is-bad');
    contact.classList.remove('is-bad');

    if (!nameValue || !contactValue) {
      if (!nameValue) { name.classList.add('is-bad'); }
      if (!contactValue) { contact.classList.add('is-bad'); }
      error.hidden = false;
      return;
    }

    error.hidden = true;
    submit.disabled = true;
    submit.textContent = '正在提交…';
    setTimeout(function () {
      submit.disabled = false;
      submit.textContent = '提交预约';
      doneText.textContent = nameValue + '，我们会在三日内用 ' + contactValue + ' 联系你，主题是「' + (topic ? topic.value : '综合') + '」。';
      panel.hidden = true;
      done.hidden = false;
    }, 700);
  });

  document.getElementById('again').addEventListener('click', function () {
    done.hidden = true;
    panel.hidden = false;
    name.focus();
  });
})();