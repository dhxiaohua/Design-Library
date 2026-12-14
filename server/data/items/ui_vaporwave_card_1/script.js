/* 专辑卡：播放按钮切换播放态 */
(function () {
  var album = document.getElementById('album');
  var play = document.getElementById('play');
  var state = document.getElementById('state');

  play.addEventListener('click', function () {
    var on = album.classList.toggle('is-playing');
    state.textContent = on ? '播放中' : '未播放';
    play.setAttribute('aria-label', on ? '暂停' : '播放');
  });
})();