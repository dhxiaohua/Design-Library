/* 作业卡：逐工序签核并推进 */
(function () {
  var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
  var owner = document.getElementById('owner');
  var state = document.getElementById('state');
  var hint = document.getElementById('hint');
  var fill = document.getElementById('fill');
  var spent = document.getElementById('spent');
  var pct = document.getElementById('pct');
  var signBtn = document.getElementById('sign');
  var total = 180;
  var used = 65;
  var index = steps.findIndex(function (step) { return step.classList.contains('is-now'); });

  function render() {
    var done = steps.filter(function (step) { return step.classList.contains('is-done'); }).length;
    var ratio = Math.round((used / total) * 100);
    fill.style.width = ratio + '%';
    spent.textContent = String(used);
    pct.textContent = ratio + '%';

    if (index >= steps.length) {
      state.textContent = '已完工';
      state.className = 'task__state is-done';
      hint.textContent = '全部工序已签核，可转入下道流程';
      signBtn.disabled = true;
      signBtn.textContent = '已完工';
      return;
    }

    var current = steps[index];
    owner.textContent = current.querySelector('.step__who').textContent;
    hint.textContent = '当前工序：' + current.querySelector('.step__name').textContent;
    signBtn.textContent = '签核本工序';
  }

  signBtn.addEventListener('click', function () {
    if (index >= steps.length) { return; }
    var current = steps[index];
    current.classList.remove('is-now');
    current.classList.add('is-done');
    used += Number(current.querySelector('.step__h').textContent.replace(/[^0-9]/g, '')) || 0;
    index += 1;
    if (index < steps.length) {
      steps[index].classList.add('is-now');
    }
    render();
  });

  render();
})();