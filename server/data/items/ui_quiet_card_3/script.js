/* 邮箱格式校验与结果提示 */
(function () {
  var form = document.getElementById('form');
  var input = document.getElementById('email');
  var btn = form.querySelector('.sub__btn');
  var note = document.getElementById('note');
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function say(text, state) {
    note.textContent = text;
    note.dataset.state = state;
    note.classList.add('is-on');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = input.value.trim();

    if (!value) {
      say('请填写邮箱地址', 'warn');
      input.focus();
      return;
    }
    if (!pattern.test(value)) {
      say('邮箱格式看起来不太对', 'warn');
      input.focus();
      return;
    }

    btn.disabled = true;
    btn.textContent = '提交中';
    say('正在提交…', 'ok');

    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = '订阅';
      say('已订阅，感谢你', 'ok');
      input.value = '';
    }, 1200);
  });
})();