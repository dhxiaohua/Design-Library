/* 控制器件：方向键盘移动、装备切换与分段菜单 */
(function () {
  var avatar = document.getElementById('avatar');
  var coord = document.getElementById('coord');
  var tip = document.getElementById('tip');
  var equips = Array.prototype.slice.call(document.querySelectorAll('.equip'));
  var segItems = Array.prototype.slice.call(document.querySelectorAll('#seg .seg__item'));
  var x = 0;
  var y = 0;
  var equip = '铁剑';
  var view = '地图';

  function paint() {
    avatar.style.transform = 'translate(' + (x * 16) + 'px,' + (y * 16) + 'px)';
    coord.textContent = x + ',' + y;
    tip.textContent = '坐标 ' + x + ',' + y + ' · 视图：' + view + ' · 装备：' + equip;
  }

  function move(dir) {
    if (dir === 'up') { y -= 1; }
    if (dir === 'down') { y += 1; }
    if (dir === 'left') { x -= 1; }
    if (dir === 'right') { x += 1; }
    if (x < -2) { x = -2; }
    if (x > 2) { x = 2; }
    if (y < -2) { y = -2; }
    if (y > 2) { y = 2; }
    paint();
  }

  document.querySelectorAll('.dkey').forEach(function (key) {
    key.addEventListener('click', function () {
      move(key.dataset.dir);
    });
  });

  equips.forEach(function (item) {
    item.addEventListener('click', function () {
      equips.forEach(function (e) { e.classList.remove('is-on'); });
      item.classList.add('is-on');
      equip = item.dataset.name;
      paint();
    });
  });

  segItems.forEach(function (item) {
    item.addEventListener('click', function () {
      segItems.forEach(function (s) { s.classList.remove('is-on'); });
      item.classList.add('is-on');
      view = item.dataset.view;
      paint();
    });
  });

  document.addEventListener('keydown', function (event) {
    var map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
    if (map[event.key]) {
      event.preventDefault();
      move(map[event.key]);
    }
  });

  paint();
})();