/* 勾选步骤联动进度条与按钮状态 */
(function () {
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.step__label input'));
  var fill = document.getElementById('fill');
  var progressText = document.getElementById('progressText');
  var stepText = document.getElementById('stepText');
  var go = document.getElementById('go');

  function sync() {
    var done = boxes.filter(function (box) { return box.checked; }).length;
    var percent = Math.round(done / boxes.length * 100);
    fill.style.width = percent + '%';
    progressText.textContent = percent + '%';
    stepText.textContent = done + ' / ' + boxes.length + ' 已完成';
    if (done === boxes.length) {
      go.textContent = '全部通过，开始运行';
      go.classList.add('is-done');
    } else {
      go.textContent = '开始自检';
      go.classList.remove('is-done');
    }
  }

  boxes.forEach(function (box) {
    box.addEventListener('change', sync);
  });

  go.addEventListener('click', function () {
    if (go.classList.contains('is-done')) {
      go.textContent = '自检通过，设备已启动';
      return;
    }
    go.textContent = '自检中…';
    go.disabled = true;
    setTimeout(function () {
      go.disabled = false;
      go.textContent = '开始自检';
    }, 1300);
  });

  sync();
})();