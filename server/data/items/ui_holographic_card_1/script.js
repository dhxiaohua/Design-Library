/* 封面配色轮换与收藏切换 */
(function () {
  var cover = document.getElementById('cover');
  var idx = document.getElementById('idx');
  var like = document.getElementById('like');
  var tip = document.getElementById('tip');
  var palettes = [
    ['#4be3ff', '#a86bff', '#ff5ec4', '#ff9f43'],
    ['#7df9a0', '#4be3ff', '#a86bff', '#ff5ec4'],
    ['#ff9f43', '#ff5ec4', '#a86bff', '#4be3ff'],
    ['#ff5ec4', '#ff9f43', '#4be3ff', '#a86bff']
  ];
  var index = 0;

  cover.addEventListener('click', function () {
    index = (index + 1) % palettes.length;
    var set = palettes[index];
    cover.style.setProperty('--c1', set[0]);
    cover.style.setProperty('--c2', set[1]);
    cover.style.setProperty('--c3', set[2]);
    cover.style.setProperty('--c4', set[3]);
    idx.textContent = '0' + (index + 1);
    tip.textContent = '已切换到第 ' + (index + 1) + ' 组渐变配色';
  });

  like.addEventListener('click', function () {
    var on = like.classList.toggle('is-on');
    like.textContent = on ? '★ 已收藏' : '☆ 收藏';
    tip.textContent = on ? '已加入收藏' : '已取消收藏';
  });
})();