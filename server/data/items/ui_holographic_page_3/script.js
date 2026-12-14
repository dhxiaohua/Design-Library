/* 模块切换：面板显隐、数据条重绘与读数更新 */
(function () {
  var items = document.querySelectorAll('.side__item');
  var panels = document.querySelectorAll('.panel');
  var title = document.getElementById('viewTitle');
  var hint = document.getElementById('viewHint');
  var badge = document.getElementById('viewBadge');
  var queueCount = document.getElementById('queueCount');

  var meta = {
    overview: { title: '总览', hint: '最近 24 小时的推理吞吐', badge: '实时' },
    queue: { title: '任务队列', hint: '按剩余量排序的后台作业', badge: '排队中' },
    team: { title: '成员负载', hint: '当前在线成员的算力占用', badge: '6 人' }
  };

  function paintBars(scope) {
    scope.querySelectorAll('.row__bar i').forEach(function (bar) {
      bar.style.width = '0';
      window.requestAnimationFrame(function () {
        bar.style.width = bar.style.getPropertyValue('--w') || '0%';
      });
    });
  }

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      items.forEach(function (i) { i.classList.toggle('is-on', i === item); });
      var key = item.dataset.view;
      panels.forEach(function (panel) {
        panel.classList.toggle('is-on', panel.dataset.view === key);
      });
      var info = meta[key];
      title.textContent = info.title;
      hint.textContent = info.hint;
      badge.textContent = info.badge;
      queueCount.textContent = key === 'queue' ? '4 项待处理' : '共 6 人在线';
      var active = document.querySelector('.panel.is-on');
      if (active) { paintBars(active); }
    });
  });

  var first = document.querySelector('.panel.is-on');
  if (first) { paintBars(first); }
})();