/* 配色切换与按钮反馈 */
(function () {
  var stage = document.getElementById('stage');
  var tag = document.getElementById('tag');
  var note = document.getElementById('note');
  var swatches = document.querySelectorAll('.swatch');
  var names = { sand: '砂岩色', ink: '墨岩色', clay: '陶土色' };
  var stocks = {
    sand: '现货 · 三个工作日内发出',
    ink: '墨岩色每周三补货',
    clay: '陶土色现货 · 三个工作日内发出'
  };

  swatches.forEach(function (swatch) {
    swatch.addEventListener('click', function () {
      swatches.forEach(function (item) { item.classList.remove('is-on'); });
      swatch.classList.add('is-on');
      var tone = swatch.getAttribute('data-tone');
      stage.setAttribute('data-tone', tone);
      tag.textContent = names[tone];
      note.textContent = stocks[tone];
    });
  });

  var buy = document.getElementById('buy');
  buy.addEventListener('click', function () {
    buy.textContent = '已加入购物车';
    note.textContent = '商品已放入购物车，可在右上角结算';
    setTimeout(function () { buy.textContent = '加入购物车'; }, 1800);
  });

  var draw = document.getElementById('draw');
  draw.addEventListener('click', function () {
    draw.textContent = '结构图已在下方展开';
    document.getElementById('spec').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { draw.textContent = '查看结构图'; }, 1800);
  });

  document.getElementById('book').addEventListener('click', function () {
    this.textContent = '已预约，稍后回电';
  });
})();