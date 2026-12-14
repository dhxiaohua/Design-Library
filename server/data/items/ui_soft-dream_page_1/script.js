/* 开始放松：呼吸圆环动画 + 倒计时 + 场景切换 */
(function () {
  var start = document.getElementById('start');
  var sound = document.getElementById('sound');
  var hint = document.getElementById('hint');
  var clock = document.getElementById('clock');
  var sceneName = document.getElementById('sceneName');
  var scenes = Array.prototype.slice.call(document.querySelectorAll('.scene'));
  var phases = ['吸气 4 秒', '屏息 7 秒', '呼气 8 秒'];
  var phase = 0;
  var left = 720;
  var timer = null;

  function render() {
    var m = Math.floor(left / 60);
    var s = left % 60;
    clock.textContent = m + ':' + (s < 10 ? '0' + s : s);
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    document.body.classList.remove('is-playing');
    start.textContent = '开始放松';
    start.classList.remove('is-on');
  }

  function tick() {
    left = left - 1;
    if (left <= 0) {
      stop();
      hint.textContent = '这一夜很温柔，晚安。';
      return;
    }
    render();
    phase = (phase + 1) % phases.length;
    hint.textContent = phases[phase];
  }

  start.addEventListener('click', function () {
    if (timer) {
      stop();
      hint.textContent = '已暂停，随时可以继续';
      return;
    }
    document.body.classList.add('is-playing');
    start.textContent = '暂停';
    start.classList.add('is-on');
    hint.textContent = phases[0];
    render();
    timer = setInterval(tick, 1000);
  });

  sound.addEventListener('click', function () {
    var on = sound.classList.toggle('is-on');
    sound.textContent = on ? '正在播放雨声' : '试听雨声';
  });

  scenes.forEach(function (scene) {
    scene.addEventListener('click', function () {
      scenes.forEach(function (item) { item.classList.remove('is-on'); });
      scene.classList.add('is-on');
      sceneName.textContent = scene.dataset.scene;
    });
  });

  render();
})();