/* 会员卡：计费周期切换与订阅状态 */
(function () {
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var amount = document.getElementById('amount');
  var cycle = document.getElementById('cycle');
  var desc = document.getElementById('desc');
  var cta = document.getElementById('cta');
  var state = document.getElementById('state');
  var yearly = true;

  function paint() {
    if (yearly) {
      amount.textContent = '¥ 596';
      cycle.textContent = '/ 年';
      desc.textContent = '每周一箱时令蔬菜，含两枚Recipe 手写卡片。';
      swText.textContent = '年付 · 省两个月';
    } else {
      amount.textContent = '¥ 68';
      cycle.textContent = '/ 月';
      desc.textContent = '每周一箱时令蔬菜，随时可以暂停。';
      swText.textContent = '月付 · 灵活停';
    }
  }

  function toggle() {
    yearly = !yearly;
    sw.classList.toggle('is-off', !yearly);
    sw.setAttribute('aria-checked', String(yearly));
    paint();
  }

  sw.addEventListener('click', toggle);
  sw.addEventListener('keydown', function (event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      toggle();
    }
  });

  cta.addEventListener('click', function () {
    cta.classList.add('is-done');
    cta.textContent = yearly ? '已订阅年轮会员' : '已订阅月付会员';
    state.textContent = '下周一的第一箱会在傍晚送到镇上驿站。';
  });
})();