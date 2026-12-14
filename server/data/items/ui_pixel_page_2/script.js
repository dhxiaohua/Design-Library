/* 状态面板：血蓝条、敌人血条、物品栏选择与道具使用 */
(function () {
  var hpFill = document.getElementById('hpFill');
  var hpNum = document.getElementById('hpNum');
  var mpFill = document.getElementById('mpFill');
  var mpNum = document.getElementById('mpNum');
  var expFill = document.getElementById('expFill');
  var expNum = document.getElementById('expNum');
  var enemyFill = document.getElementById('enemyFill');
  var enemyNum = document.getElementById('enemyNum');
  var goldEl = document.getElementById('gold');
  var bagHint = document.getElementById('bagHint');
  var dName = document.getElementById('dName');
  var dKind = document.getElementById('dKind');
  var dDesc = document.getElementById('dDesc');
  var clock = document.getElementById('clock');
  var slots = Array.prototype.slice.call(document.querySelectorAll('#slots .slot'));

  var hp = 72;
  var mp = 24;
  var exp = 340;
  var gold = 128;
  var enemyHp = 120;
  var current = slots[0];

  function paint() {
    hpFill.style.width = hp + '%';
    hpNum.textContent = hp + ' / 100';
    mpFill.style.width = mp * 2 + '%';
    mpNum.textContent = mp + ' / 50';
    expFill.style.width = (exp / 900 * 100).toFixed(1) + '%';
    expNum.textContent = exp + ' / 900';
    enemyFill.style.width = (enemyHp / 120 * 100) + '%';
    enemyNum.textContent = 'HP ' + enemyHp + ' / 120';
    goldEl.textContent = '金币 ' + gold;
  }

  slots.forEach(function (slot) {
    slot.addEventListener('click', function () {
      slots.forEach(function (s) { s.classList.remove('is-on'); });
      slot.classList.add('is-on');
      current = slot;
      dName.textContent = slot.dataset.name;
      dKind.textContent = slot.dataset.kind;
      dDesc.textContent = slot.dataset.desc;
    });
  });

  document.getElementById('hit').addEventListener('click', function () {
    enemyHp -= 18;
    hp -= 6;
    exp += 12;
    if (enemyHp <= 0) {
      enemyHp = 0;
      exp += 60;
    }
    paint();
  });

  document.getElementById('potion').addEventListener('click', function () {
    if (hp >= 100) {
      hp = 100;
    } else {
      hp = Math.min(100, hp + 20);
    }
    gold = Math.max(0, gold - 10);
    paint();
  });

  document.getElementById('rest').addEventListener('click', function () {
    mp = 50;
    hp = Math.min(100, hp + 12);
    paint();
  });

  document.getElementById('use').addEventListener('click', function () {
    if (!current) { return; }
    var name = current.dataset.name;
    if (name === '治疗药水') {
      hp = Math.min(100, hp + 20);
      dDesc.textContent = '已使用治疗药水，生命恢复至 ' + hp + ' 点';
    } else if (name === '金币袋') {
      gold += 10;
      dDesc.textContent = '已拆开钱袋，金币增加 10 枚';
    } else {
      dDesc.textContent = '「' + name + '」无法在此处使用';
    }
    paint();
  });

  document.getElementById('drop').addEventListener('click', function () {
    if (!current) { return; }
    if (current.classList.contains('slot--empty')) {
      dDesc.textContent = '空格子，丢弃失败';
      return;
    }
    current.classList.add('slot--empty');
    current.querySelector('.slot__art').innerHTML = '';
    bagHint.textContent = '已用 ' + (slots.length - 1) + ' / ' + slots.length + ' 格';
    dDesc.textContent = '已丢弃「' + current.dataset.name + '」';
  });

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function tick() {
    var d = new Date();
    clock.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  tick();
  setInterval(tick, 10000);
  paint();
})();