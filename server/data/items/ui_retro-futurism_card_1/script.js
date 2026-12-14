/* 模拟执行进度推进 */
(function () {
  var run = document.getElementById('run');
  var hold = document.getElementById('hold');
  var bar = document.getElementById('bar');
  var pct = document.getElementById('pct');
  var state = document.getElementById('state');
  var value = 38;
  var timer = null;

  function render() {
    bar.style.width = value + '%';
    pct.textContent = value + '%';
  }

  run.addEventListener('click', function () {
    if (timer) { return; }
    state.textContent = '执行中';
    state.style.color = 'var(--amber)';
    timer = setInterval(function () {
      value += 4;
      if (value >= 100) {
        value = 100;
        clearInterval(timer);
        timer = null;
        state.textContent = '已完成';
        state.style.color = 'var(--cyan)';
      }
      render();
    }, 420);
  });

  hold.addEventListener('click', function () {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    state.textContent = '已挂起';
    state.style.color = 'var(--muted)';
  });
})();