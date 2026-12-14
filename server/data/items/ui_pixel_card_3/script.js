/* 战斗卡：回合推进、敌方掉血与掉落 */
(function () {
  var foeFill = document.getElementById('foeFill');
  var foeNum = document.getElementById('foeNum');
  var turnEl = document.getElementById('turn');
  var hitEl = document.getElementById('hit');
  var logEl = document.getElementById('log');
  var loot = document.getElementById('loot');
  var lootName = document.getElementById('lootName');
  var acts = Array.prototype.slice.call(document.querySelectorAll('.act'));

  var hp = 60;
  var turn = 1;
  var potions = 2;
  var drops = ['治疗药水', '史莱姆凝胶', '铜制徽章'];

  function write(text) {
    var p = document.createElement('p');
    p.className = 'log__line is-new';
    p.textContent = text;
    logEl.innerHTML = '';
    logEl.appendChild(p);
  }

  function flash(value) {
    hitEl.textContent = value;
    hitEl.hidden = false;
    hitEl.style.animation = 'none';
    void hitEl.offsetWidth;
    hitEl.style.animation = '';
    setTimeout(function () { hitEl.hidden = true; }, 520);
  }

  function paint() {
    foeFill.style.width = (hp / 60 * 100) + '%';
    foeNum.textContent = 'HP ' + hp + ' / 60';
    turnEl.textContent = '回合 ' + turn;
  }

  acts.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var kind = btn.dataset.act;

      if (kind === 'attack') {
        if (hp <= 0) {
          write('史莱姆王已经倒下了，无法继续攻击。');
          return;
        }
        hp = Math.max(0, hp - 12);
        flash('-12');
        write('你挥剑斩中史莱姆王，造成 12 点伤害。');
        if (hp === 0) {
          var name = drops[Math.floor(Math.random() * drops.length)];
          lootName.textContent = name;
          loot.hidden = false;
          write('史莱姆王被击败，掉落「' + name + '」。');
        }
      } else if (kind === 'guard') {
        write('你举起盾牌，进入防御姿态，本回合受到 3 点伤害。');
        flash('-3');
      } else if (kind === 'potion') {
        if (potions <= 0) {
          write('药水已经用完了。');
          return;
        }
        potions -= 1;
        write('你喝下药水，恢复了 20 点生命（剩余 ' + potions + ' 瓶）。');
      } else {
        write('你转身逃出了战斗。');
        acts.forEach(function (b) { b.disabled = true; });
        return;
      }

      turn += 1;
      paint();
    });
  });

  paint();
})();