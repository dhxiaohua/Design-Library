/* 图标按钮组：多选计数与状态提示 */
(function () {
  var icons = Array.prototype.slice.call(document.querySelectorAll('.icon:not(:disabled)'));
  var tip = document.getElementById('tip');
  var picked = {};

  icons.forEach(function (icon) {
    icon.addEventListener('click', function () {
      var key = icon.dataset.count;
      var on = icon.classList.toggle('is-on');
      if (on) {
        picked[key] = (picked[key] || 0) + 1;
      } else {
        picked[key] = Math.max(0, (picked[key] || 0) - 1);
      }
      var total = 0;
      var names = [];
      Object.keys(picked).forEach(function (k) {
        if (picked[k] > 0) {
          total += picked[k];
          names.push(k + '×' + picked[k]);
        }
      });
      tip.textContent = total === 0 ? '已选：0 项' : '已选：' + total + ' 项 · ' + names.join(' ');
    });
  });
})();