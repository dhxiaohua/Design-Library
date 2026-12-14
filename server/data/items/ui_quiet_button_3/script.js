/* 滑块、开关与步进器 */
(function () {
  var range = document.getElementById('range');
  var value = document.getElementById('value');
  var toggle = document.getElementById('switch');
  var step = document.getElementById('step');
  var minus = document.getElementById('minus');
  var plus = document.getElementById('plus');
  var amount = 5;

  range.addEventListener('input', function () {
    value.textContent = range.value;
  });

  toggle.addEventListener('click', function () {
    var on = toggle.classList.toggle('is-on');
    toggle.setAttribute('aria-checked', on ? 'true' : 'false');
  });

  function setAmount(next) {
    amount = Math.min(60, Math.max(1, next));
    step.textContent = String(amount);
    minus.disabled = amount <= 1;
    plus.disabled = amount >= 60;
  }

  minus.addEventListener('click', function () { setAmount(amount - 1); });
  plus.addEventListener('click', function () { setAmount(amount + 1); });
  setAmount(amount);
})();