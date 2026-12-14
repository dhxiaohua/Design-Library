/* 电源键：开关互斥，其余键点按后短暂激活 */
(function () {
  var power = document.querySelector('.key--on');
  var keys = document.querySelectorAll('.key');
  var hint = document.getElementById('hint');

  keys.forEach(function (key) {
    key.addEventListener('click', function () {
      var label = key.dataset.label;

      if (key === power) {
        var on = !key.classList.contains('is-active');
        key.classList.toggle('is-active', on);
        hint.textContent = '当前状态：' + (on ? '运行中' : '待机');
        return;
      }

      key.classList.add('is-active');
      hint.textContent = '已触发：' + label;
      setTimeout(function () {
        key.classList.remove('is-active');
      }, 700);
    });
  });
})();