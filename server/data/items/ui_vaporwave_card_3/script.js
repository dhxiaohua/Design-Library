/* 会员卡：卡号显示与隐藏切换 */
(function () {
  var number = document.getElementById('number');
  var tip = document.getElementById('tip');
  var raw = number.textContent;
  var hidden = false;

  number.addEventListener('click', function () {
    hidden = !hidden;
    if (hidden) {
      number.textContent = '**** **** **** ' + raw.slice(-4);
      number.classList.add('is-masked');
      tip.textContent = '卡号已隐藏，点击可再次显示';
    } else {
      number.textContent = raw;
      number.classList.remove('is-masked');
      tip.textContent = '点击卡号可切换显示状态';
    }
  });
})();