/* 对讲卡：频道选择、呼叫接通与通话计时 */
(function () {
  var card = document.getElementById('card');
  var chans = Array.prototype.slice.call(document.querySelectorAll('.chan'));
  var level = document.getElementById('level');
  var callBtn = document.getElementById('call');
  var state = document.getElementById('state');
  var timerEl = document.getElementById('timer');
  var bars = [];
  var timer = null;
  var seconds = 0;
  var i;

  for (i = 0; i < 20; i += 1) {
    var bar = document.createElement('i');
    level.appendChild(bar);
    bars.push(bar);
  }

  function paint() {
    var t = Date.now() / 300;
    for (var n = 0; n < bars.length; n += 1) {
      var h = 10 + Math.abs(Math.sin(t + n * 0.5)) * 84;
      bars[n].style.height = Math.max(6, Math.min(100, h)).toFixed(1) + '%';
      bars[n].classList.toggle('is-hot', h > 74);
    }
  }

  function format(s) {
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' + m : m) + ':' + (r < 10 ? '0' + r : r);
  }

  function hang() {
    if (timer) { clearInterval(timer); }
    timer = null;
    seconds = 0;
    timerEl.textContent = '00:00';
    card.classList.remove('is-live');
    state.textContent = '待机';
    callBtn.classList.remove('is-on');
    callBtn.textContent = '呼叫';
    for (var n = 0; n < bars.length; n += 1) { bars[n].style.height = '14%'; }
  }

  function connect() {
    if (timer) { return; }
    callBtn.textContent = '挂断';
    callBtn.classList.add('is-on');
    state.textContent = '呼叫中';
    setTimeout(function () {
      if (!callBtn.classList.contains('is-on')) { return; }
      card.classList.add('is-live');
      state.textContent = '通话中';
      timer = setInterval(function () {
        seconds += 1;
        timerEl.textContent = format(seconds);
        paint();
      }, 200);
    }, 600);
  }

  chans.forEach(function (chan) {
    chan.addEventListener('click', function () {
      chans.forEach(function (item) { item.classList.toggle('is-on', item === chan); });
      if (timer) { hang(); }
      state.textContent = '已选 ' + chan.dataset.name;
    });
  });

  callBtn.addEventListener('click', function () {
    if (callBtn.classList.contains('is-on')) { hang(); } else { connect(); }
  });

  hang();
})();