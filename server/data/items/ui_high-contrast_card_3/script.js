/* 操作卡：推进步骤、切换状态徽标 */
(function () {
  var steps = Array.prototype.slice.call(document.querySelectorAll('#steps .step'));
  var state = document.getElementById('state');
  var next = document.getElementById('next');
  var reset = document.getElementById('reset');
  var log = document.getElementById('log');
  var index = 0;
  var labels = ['未开始', '进行中', '已完成'];

  function render() {
    steps.forEach(function (step, position) {
      step.classList.toggle('is-done', position < index);
      step.classList.toggle('is-active', position === index);
    });
    state.textContent = labels[index === 0 ? 0 : (index === steps.length ? 2 : 1)];
    state.classList.toggle('is-doing', index > 0 && index < steps.length);
    state.classList.toggle('is-done', index === steps.length);
    next.textContent = index >= steps.length ? '全部完成' : (index === 0 ? '开始执行' : '执行下一步');
    log.textContent = '当前进度：' + index + ' / ' + steps.length;
  }

  next.addEventListener('click', function () {
    if (index >= steps.length) { return; }
    index += 1;
    render();
  });

  reset.addEventListener('click', function () {
    index = 0;
    render();
  });

  render();
})();