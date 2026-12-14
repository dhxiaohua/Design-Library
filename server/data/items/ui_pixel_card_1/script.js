/* 道具卡：拾取状态切换 */
(function () {
  var btn = document.getElementById('pick');
  btn.addEventListener('click', function () {
    var on = btn.classList.toggle('is-on');
    btn.textContent = on ? '已入背包' : '拾取';
  });
})();