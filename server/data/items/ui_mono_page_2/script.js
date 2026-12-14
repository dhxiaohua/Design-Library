/* 导出按钮反馈 */
(function () {
  var btn = document.getElementById('export');
  btn.addEventListener('click', function () {
    btn.textContent = '已导出';
    setTimeout(function () { btn.textContent = '导出'; }, 1600);
  });
})();