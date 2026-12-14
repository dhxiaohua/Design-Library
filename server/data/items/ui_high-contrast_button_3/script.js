/* 控制器件：滑块拖拽、开关切换与步进器 */
(function () {
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var thumb = document.getElementById('thumb');
  var valueEl = document.getElementById('sliderValue');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var stepValue = document.getElementById('stepValue');
  var ratio = 100;
  var dragging = false;

  function setSlider(value) {
    var next = Math.max(0, Math.min(100, Math.round(value)));
    thumb.style.left = next + '%';
    fill.style.width = next + '%';
    valueEl.textContent = next + '%';
    thumb.setAttribute('aria-valuenow', String(next));
  }

  function fromPointer(event) {
    var box = track.getBoundingClientRect();
    setSlider((event.clientX - box.left) / box.width * 100);
  }

  track.addEventListener('mousedown', function (event) {
    dragging = true;
    fromPointer(event);
    event.preventDefault();
  });

  document.addEventListener('mousemove', function (event) {
    if (dragging) { fromPointer(event); }
  });

  document.addEventListener('mouseup', function () {
    dragging = false;
  });

  thumb.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') { return; }
    var current = Number(thumb.getAttribute('aria-valuenow'));
    event.preventDefault();
    setSlider(event.key === 'ArrowRight' ? current + 5 : current - 5);
  });

  sw.addEventListener('click', function () {
    var on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    swText.textContent = on ? '已开启' : '已关闭';
  });

  document.getElementById('plus').addEventListener('click', function () {
    ratio = Math.min(200, ratio + 10);
    stepValue.textContent = ratio + '%';
  });

  document.getElementById('minus').addEventListener('click', function () {
    ratio = Math.max(50, ratio - 10);
    stepValue.textContent = ratio + '%';
  });

  setSlider(60);
})();