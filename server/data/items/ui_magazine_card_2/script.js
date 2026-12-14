/* 指标切换：重绘柱线图并更新读数 */
(function () {
  var data = {
    sub: {
      label: '订阅数',
      value: '48,260',
      delta: '▲ 12.4%',
      bars: [46, 54, 59, 66, 73, 82],
      stats: ['3,180', '86%', '6 年']
    },
    print: {
      label: '发行量',
      value: '62,000',
      delta: '▼ 3.1%',
      bars: [80, 78, 76, 74, 71, 69],
      stats: ['4,600', '74%', '11 年']
    },
    read: {
      label: '篇均阅读',
      value: '14.2',
      delta: '▲ 0.8',
      bars: [38, 45, 50, 57, 62, 70],
      stats: ['2,940', '91%', '3 年']
    }
  };

  var buttons = Array.prototype.slice.call(document.querySelectorAll('#tabs .tabs__btn'));
  var labelEl = document.getElementById('label');
  var valueEl = document.getElementById('value');
  var deltaEl = document.getElementById('delta');
  var lineEl = document.getElementById('line');
  var statEls = [document.getElementById('s0'), document.getElementById('s1'), document.getElementById('s2')];
  var bars = [];
  var dots = [];
  var i;
  for (i = 0; i < 6; i += 1) {
    bars.push(document.getElementById('bar-' + i));
    dots.push(document.getElementById('dot-' + i));
  }

  function draw(item) {
    var path = '';

    item.bars.forEach(function (v, index) {
      var h = v * 1.05;
      var x = 8 + index * 52;
      var y = 104 - h;
      var bar = bars[index];
      var dot = dots[index];

      bar.setAttribute('x', String(x));
      bar.setAttribute('y', String(y));
      bar.setAttribute('height', String(h));
      dot.setAttribute('cx', String(x + 15));
      dot.setAttribute('cy', String(y));

      path += (index === 0 ? 'M' : 'L') + (x + 15) + ' ' + y + ' ';
    });

    lineEl.setAttribute('d', path.trim());
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      var item = data[btn.dataset.key];
      if (!item) { return; }
      labelEl.textContent = item.label;
      valueEl.textContent = item.value;
      deltaEl.textContent = item.delta;
      item.stats.forEach(function (text, index) { statEls[index].textContent = text; });
      draw(item);
    });
  });

  draw(data.sub);
})();