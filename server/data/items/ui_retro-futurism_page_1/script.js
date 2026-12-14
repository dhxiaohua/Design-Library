/* 面板切换 */
(function () {
  var tabs = document.querySelectorAll('#tabs .tab');
  var panels = document.querySelectorAll('.panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.toggle('is-on', t === tab); });
      var key = tab.dataset.panel;
      panels.forEach(function (p) {
        p.classList.toggle('is-hidden', p.dataset.panel !== key);
      });
    });
  });
})();

/* 顶部时钟 */
(function () {
  var el = document.getElementById('clock');
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function tick() {
    var d = new Date();
    el.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }
  tick();
  setInterval(tick, 1000);
})();