/* 官网：导航高亮、下载进度、试玩弹窗 */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('#nav a'));
  var download = document.getElementById('download');
  var demo = document.getElementById('demo');
  var modal = document.getElementById('modal');
  var close = document.getElementById('close');

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      links.forEach(function (l) { l.classList.remove('is-on'); });
      link.classList.add('is-on');
    });
  });

  download.addEventListener('click', function () {
    if (download.disabled) { return; }
    download.disabled = true;
    var left = 42;
    var timer = setInterval(function () {
      left -= 6;
      if (left <= 0) {
        left = 0;
        clearInterval(timer);
        download.disabled = false;
        download.classList.add('is-done');
        download.textContent = '下载完成';
        return;
      }
      download.textContent = '下载中 ' + left + ' MB';
    }, 260);
  });

  demo.addEventListener('click', function () {
    modal.hidden = false;
  });

  close.addEventListener('click', function () {
    modal.hidden = true;
  });

  modal.addEventListener('click', function (event) {
    if (event.target === modal) { modal.hidden = true; }
  });
})();