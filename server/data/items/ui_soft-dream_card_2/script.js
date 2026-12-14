/* 续费后积分与进度更新 */
(function () {
  var renew = document.getElementById('renew');
  var points = document.getElementById('points');
  var gap = document.getElementById('gap');
  var fill = document.getElementById('fill');
  var hint = document.getElementById('hint');
  var level = document.getElementById('level');
  var value = 2480;
  var remaining = 520;

  renew.addEventListener('click', function () {
    if (renew.classList.contains('is-on')) { return; }
    renew.classList.add('is-on');
    renew.disabled = true;
    renew.textContent = '续费成功';
    value = value + 200;
    remaining = remaining > 200 ? remaining - 200 : 0;
    points.textContent = value.toLocaleString('en-US');
    gap.textContent = remaining;
    fill.style.width = Math.min(100, Math.round((value / 3000) * 100)) + '%';
    if (remaining === 0) {
      level.textContent = '晨曦会员';
      hint.textContent = '恭喜升级为晨曦会员，解锁了新的声音';
    } else {
      hint.textContent = '续费赠送 200 积分，还差 ' + remaining + ' 积分升级';
    }
  });
})();