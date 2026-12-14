/* 播放/暂停与进度条、收藏按钮 */
(function () {
  var play = document.getElementById('play');
  var bar = document.getElementById('bar');
  var state = document.getElementById('state');
  var save = document.getElementById('save');
  var progress = 0;
  var timer = null;

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    play.classList.remove('is-on');
    state.textContent = '已暂停 · ' + Math.round(progress) + '%';
  }

  play.addEventListener('click', function () {
    if (timer) {
      stop();
      return;
    }
    play.classList.add('is-on');
    timer = setInterval(function () {
      progress = progress + 1.4;
      if (progress >= 100) {
        progress = 100;
        stop();
        state.textContent = '这一节结束了，晚安';
        bar.style.width = '100%';
        return;
      }
      bar.style.width = progress + '%';
      state.textContent = '正在引导 · ' + Math.round(progress) + '%';
    }, 120);
  });

  save.addEventListener('click', function () {
    var on = save.classList.toggle('is-on');
    save.textContent = on ? '已收藏' : '收藏';
  });
})();