/* 版式方案切换与图版出血切换 */
(function () {
  var spread = document.getElementById('spread');
  var plate = document.getElementById('plate');
  var toggle = document.getElementById('toggle');
  var bare = document.getElementById('bare');
  var variants = ['a', 'b'];
  var index = 0;

  toggle.addEventListener('click', function () {
    index = (index + 1) % variants.length;
    spread.className = 'spread is-' + variants[index];
    toggle.textContent = '版式：' + variants[index].toUpperCase() + ' 型';
  });

  bare.addEventListener('click', function () {
    var on = plate.classList.toggle('is-bare');
    bare.textContent = '图版：' + (on ? '出血无图注' : '带图注');
  });
})();