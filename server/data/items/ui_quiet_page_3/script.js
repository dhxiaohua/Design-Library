/* 倒计时与圆环进度同步 */
(function () {
  var CIRCLE = 565.5;
  var TOTAL = 25 * 60;
  var ring = document.getElementById('ring');
  var time = document.getElementById('time');
  var toggle = document.getElementById('toggle');
  var timer = document.getElementById('timer');
  var left = TOTAL;
  var handle = null;

  function render() {
    var m = Math.floor(left / 60);
    var s = left % 60;
    time.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    ring.style.strokeDashoffset = String(CIRCLE * (1 - left / TOTAL));
  }

  function pause() {
    if (handle) { clearInterval(handle); handle = null; }
    timer.classList.add('is-paused');
    toggle.textContent = '继续';
  }

  function play() {
    timer.classList.remove('is-paused');
    toggle.textContent = '暂停';
    handle = setInterval(function () {
      left -= 1;
      if (left <= 0) {
        left = 0;
        render();
        pause();
        toggle.textContent = '再来一次';
        return;
      }
      render();
    }, 1000);
  }

  toggle.addEventListener('click', function () {
    if (handle) { pause(); return; }
    if (left <= 0) { left = TOTAL; }
    play();
    render();
  });

  render();
})();