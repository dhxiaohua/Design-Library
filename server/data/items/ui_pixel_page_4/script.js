/* 角色创建：职业、难度、存档位与实时预览 */
(function () {
  var form = document.getElementById('form');
  var nick = form.elements.nick;
  var errorEl = document.getElementById('error');
  var jobs = Array.prototype.slice.call(document.querySelectorAll('#jobs .job'));
  var segItems = Array.prototype.slice.call(document.querySelectorAll('#seg .seg__item'));
  var saves = Array.prototype.slice.call(document.querySelectorAll('#saves .save'));
  var diffHint = document.getElementById('diffHint');
  var statHp = document.getElementById('statHp');
  var statMp = document.getElementById('statMp');
  var statAtk = document.getElementById('statAtk');
  var previewName = document.getElementById('previewName');
  var previewMeta = document.getElementById('previewMeta');

  var diffText = {
    '1': '敌人生命 ×1.0，掉落率 100%',
    '2': '敌人生命 ×1.4，掉落率 80%',
    '3': '敌人生命 ×1.9，掉落率 55%',
    '4': '敌人生命 ×2.6，掉落率 30%'
  };

  var job = jobs[0];
  var diff = '1';
  var slot = 'SLOT 1';

  function paint() {
    statHp.textContent = job.dataset.hp;
    statMp.textContent = job.dataset.mp;
    statAtk.textContent = job.dataset.atk;
    previewName.textContent = nick.value.trim() || '未命名旅人';
    previewMeta.textContent = job.dataset.job + ' · ' + segItems.filter(function (s) { return s.classList.contains('is-on'); })[0].textContent + ' · ' + slot;
  }

  jobs.forEach(function (item) {
    item.addEventListener('click', function () {
      jobs.forEach(function (j) { j.classList.remove('is-on'); });
      item.classList.add('is-on');
      job = item;
      paint();
    });
  });

  segItems.forEach(function (item) {
    item.addEventListener('click', function () {
      segItems.forEach(function (s) { s.classList.remove('is-on'); });
      item.classList.add('is-on');
      diff = item.dataset.diff;
      diffHint.textContent = diffText[diff];
      paint();
    });
  });

  saves.forEach(function (item) {
    item.addEventListener('click', function () {
      saves.forEach(function (s) { s.classList.remove('is-on'); });
      item.classList.add('is-on');
      slot = item.dataset.slot;
      paint();
    });
  });

  nick.addEventListener('input', function () {
    nick.classList.remove('is-bad');
    errorEl.hidden = true;
    paint();
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = nick.value.trim();
    if (!value || value.length > 12) {
      nick.classList.add('is-bad');
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;
    var btn = form.querySelector('.submit');
    btn.textContent = '正在写入 ' + slot + ' …';
    btn.disabled = true;
    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = '开始新游戏';
    }, 1500);
  });

  paint();
})();