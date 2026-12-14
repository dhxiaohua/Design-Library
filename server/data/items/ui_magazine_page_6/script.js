/* 方案与往期选择：实时更新合计金额与提示 */
(function () {
  var radios = Array.prototype.slice.call(document.querySelectorAll('#plans input'));
  var issues = Array.prototype.slice.call(document.querySelectorAll('#issues .issue'));
  var total = document.getElementById('total');
  var note = document.getElementById('note');
  var issueHint = document.getElementById('issueHint');
  var buy = document.getElementById('buy');
  var sample = document.getElementById('sample');
  var planName = '';
  var issueName = '';

  function render() {
    total.textContent = '¥ ' + planName;
    note.textContent = issueName + ' · 顺丰到付 · 含电子版';
    issueHint.textContent = '已选：' + issueName;
  }

  radios.forEach(function (radio) {
    radio.addEventListener('change', function () {
      var label = radio.closest('.plan').querySelector('.plan__name').textContent;
      planName = radio.value;
      radios.forEach(function (item) {
        item.closest('.plan').classList.toggle('is-on', item === radio);
      });
      note.textContent = label + '订阅 · 顺丰到付 · 含电子版';
      total.textContent = '¥ ' + planName;
    });
  });

  issues.forEach(function (issue) {
    issue.addEventListener('click', function () {
      issues.forEach(function (row) { row.classList.remove('is-on'); });
      issue.classList.add('is-on');
      issueName = issue.dataset.no;
      render();
    });
  });

  buy.addEventListener('click', function () {
    buy.textContent = '已提交订阅';
    setTimeout(function () { buy.textContent = '立即订阅'; }, 1600);
  });

  sample.addEventListener('click', function () {
    sample.textContent = '样刊正在下载…';
    setTimeout(function () { sample.textContent = '先读样刊'; }, 1600);
  });

  planName = radios[0].value;
  issueName = issues[0].dataset.no;
  render();
})();