/* 会员证：卡号显示切换与等级轮换 */
(function () {
  var number = document.getElementById('number');
  var tier = document.getElementById('tier');
  var toggle = document.getElementById('toggle');
  var cycle = document.getElementById('cycle');
  var tip = document.getElementById('tip');
  var raw = number.textContent;
  var hidden = false;
  var tiers = ['青铜', '白银', '黄金', '铂金', '虹彩'];
  var index = 3;

  function toggleNumber() {
    hidden = !hidden;
    if (hidden) {
      number.textContent = '**** **** **** ' + raw.slice(-4);
      number.classList.add('is-masked');
      toggle.textContent = '显示卡号';
      tip.textContent = '卡号已隐藏';
    } else {
      number.textContent = raw;
      number.classList.remove('is-masked');
      toggle.textContent = '隐藏卡号';
      tip.textContent = '卡号已显示';
    }
  }

  number.addEventListener('click', toggleNumber);
  toggle.addEventListener('click', toggleNumber);

  cycle.addEventListener('click', function () {
    index = (index + 1) % tiers.length;
    tier.textContent = tiers[index];
    tip.textContent = '当前等级：' + tiers[index];
  });
})();