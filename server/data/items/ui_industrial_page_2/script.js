/* 备件目录筛选：下拉 + 关键字 + 命中计数 */
(function () {
  var rows = Array.prototype.slice.call(document.querySelectorAll('#tbody tr'));
  var sizeSel = document.getElementById('fSize');
  var matSel = document.getElementById('fMat');
  var search = document.getElementById('q');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var exportNote = document.getElementById('exportNote');
  var total = rows.length;

  function apply() {
    var size = sizeSel.value;
    var mat = matSel.value;
    var key = search.value.trim().toLowerCase();
    var hit = 0;

    rows.forEach(function (row) {
      var okSize = size === 'all' || row.dataset.size === size;
      var okMat = mat === 'all' || row.dataset.mat === mat;
      var okKey = !key || row.dataset.key.toLowerCase().indexOf(key) > -1;
      var show = okSize && okMat && okKey;
      row.classList.toggle('is-out', !show);
      if (show) { hit += 1; }
    });

    count.textContent = hit + ' / ' + total;
    exportNote.textContent = '导出 ' + hit + ' 条';
    empty.hidden = hit > 0;
  }

  sizeSel.addEventListener('change', apply);
  matSel.addEventListener('change', apply);
  search.addEventListener('input', apply);

  document.getElementById('reset').addEventListener('click', function () {
    sizeSel.value = 'all';
    matSel.value = 'all';
    search.value = '';
    apply();
  });

  document.getElementById('export').addEventListener('click', function () {
    var btn = this;
    btn.textContent = '已导出';
    setTimeout(function () { btn.textContent = '导出清单'; }, 1500);
  });

  apply();
})();