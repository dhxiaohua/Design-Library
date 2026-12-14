/* 打卡与取消：连续天数、圆点与鼓励文案同步 */
(function () {
  var check = document.getElementById('check');
  var checkText = document.getElementById('checkText');
  var count = document.getElementById('count');
  var text = document.getElementById('text');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.dot'));
  var days = 12;
  var done = false;

  function praise() {
    return '连续 ' + days + ' 天了。你正在把「照顾自己」变成习惯。';
  }

  check.addEventListener('click', function () {
    done = !done;
    check.classList.toggle('is-on', done);
    check.setAttribute('aria-pressed', done ? 'true' : 'false');
    checkText.textContent = done ? '已完成' : '打卡';
    if (done) {
      days = days + 1;
      count.textContent = '连续 ' + days + ' 天';
      dots[dots.length - 1].classList.add('is-on');
      text.textContent = praise();
    } else {
      days = days - 1;
      count.textContent = '连续 ' + days + ' 天';
      dots[dots.length - 1].classList.remove('is-on');
      text.textContent = '今天还没打卡。喝一杯水，给身体一个轻轻的开始就好。';
    }
  });
})();