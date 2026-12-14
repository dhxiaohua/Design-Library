/* 徽章装配状态切换 */
(function () {
  var btn = document.getElementById('equip');
  btn.addEventListener('click', function () {
    var on = btn.classList.toggle('is-on');
    btn.textContent = on ? '已装配' : '装配徽章';
  });
})();