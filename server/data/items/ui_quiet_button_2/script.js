/* 单选图标与名称提示 */
(function () {
  var tools = Array.prototype.slice.call(document.querySelectorAll('.tool'));
  var hint = document.getElementById('hint');

  tools.forEach(function (tool) {
    tool.addEventListener('click', function () {
      var on = tool.classList.contains('is-on');
      tools.forEach(function (item) { item.classList.remove('is-on'); });
      if (!on) {
        tool.classList.add('is-on');
        hint.textContent = '当前：' + tool.dataset.name;
        hint.classList.add('is-on');
      } else {
        hint.textContent = '悬停查看图标';
        hint.classList.remove('is-on');
      }
    });
  });
})();