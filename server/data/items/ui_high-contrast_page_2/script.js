/* 仪表页：切换周期后重绘柱状图、折线与明细表 */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var data = {
    day: {
      hint: '近 8 小时',
      values: ['48,210', '99.31%', '186 ms', '1'],
      notes: ['峰值 3,120 / 秒', 'SLA 99.9%', '目标 200 ms', 'billing-core'],
      bars: [38, 52, 44, 71, 63, 86, 74, 92],
      labels: ['00', '02', '04', '06', '08', '10', '12', '14'],
      line: '0,124 60,100 120,112 180,66 240,80 300,42 360,54 420,28 480,36 540,20 600,32 640,24',
      rows: [
        ['api-gateway', '18,204', '0.04%', '142 ms', 'ok'],
        ['auth-service', '9,611', '0.02%', '88 ms', 'ok'],
        ['search-index', '7,430', '0.31%', '410 ms', 'warn'],
        ['media-worker', '5,882', '0.09%', '236 ms', 'ok'],
        ['billing-core', '4,108', '1.24%', '760 ms', 'bad'],
        ['notify-queue', '2,975', '0.00%', '51 ms', 'ok']
      ]
    },
    week: {
      hint: '近 7 天',
      values: ['332,780', '99.08%', '214 ms', '3'],
      notes: ['峰值 28,940 / 分', 'SLA 99.9%', '目标 200 ms', 'search-index'],
      bars: [62, 48, 71, 55, 83, 69, 91],
      labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      line: '0,110 60,92 120,128 180,84 240,70 300,58 360,96 420,74 480,44 540,66 600,32 640,40',
      rows: [
        ['api-gateway', '126,900', '0.06%', '151 ms', 'ok'],
        ['auth-service', '64,310', '0.03%', '94 ms', 'ok'],
        ['search-index', '58,420', '0.88%', '528 ms', 'bad'],
        ['media-worker', '43,110', '0.11%', '302 ms', 'warn'],
        ['billing-core', '25,740', '1.62%', '904 ms', 'bad'],
        ['notify-queue', '14,300', '0.01%', '63 ms', 'ok']
      ]
    },
    month: {
      hint: '近 30 天',
      values: ['1,284,900', '98.86%', '246 ms', '7'],
      notes: ['峰值 91,300 / 分', 'SLA 99.9%', '目标 200 ms', '3 个服务超阈值'],
      bars: [28, 34, 41, 38, 52, 47, 61, 58, 66, 72, 64, 79],
      labels: ['1', '3', '5', '7', '9', '11', '13', '15', '17', '19', '21', '23'],
      line: '0,136 60,120 120,128 180,96 240,104 300,72 360,84 420,58 480,66 540,40 600,48 640,24',
      rows: [
        ['api-gateway', '482,100', '0.07%', '168 ms', 'ok'],
        ['auth-service', '251,640', '0.04%', '102 ms', 'ok'],
        ['search-index', '214,880', '1.02%', '612 ms', 'bad'],
        ['media-worker', '176,300', '0.14%', '338 ms', 'warn'],
        ['billing-core', '96,470', '2.04%', '1.02 s', 'bad'],
        ['notify-queue', '63,510', '0.02%', '77 ms', 'ok']
      ]
    }
  };
  var labels = { ok: '正常', warn: '关注', bad: '告警' };
  var buttons = Array.prototype.slice.call(document.querySelectorAll('#range .range__btn'));
  var chart = document.getElementById('chart');
  var tbody = document.getElementById('tbody');
  var line = document.getElementById('sparkLine');
  var hint = document.getElementById('hint');
  var mode = document.getElementById('mode');

  function drawBars(item) {
    while (chart.firstChild) { chart.removeChild(chart.firstChild); }
    var w = 640;
    var h = 220;
    var pad = 30;
    var base = h - pad;
    var max = Math.max.apply(null, item.bars);
    var step = (w - pad * 2) / item.bars.length;
    var width = step * 0.52;
    var axis = document.createElementNS(NS, 'line');
    axis.setAttribute('x1', pad);
    axis.setAttribute('y1', base);
    axis.setAttribute('x2', w - pad);
    axis.setAttribute('y2', base);
    axis.setAttribute('stroke', 'currentColor');
    axis.setAttribute('stroke-width', '3');
    chart.appendChild(axis);

    item.bars.forEach(function (value, index) {
      var barHeight = Math.max(6, (value / max) * (base - pad - 20));
      var x = pad + step * index + (step - width) / 2;
      var rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('x', x.toFixed(1));
      rect.setAttribute('y', (base - barHeight).toFixed(1));
      rect.setAttribute('width', width.toFixed(1));
      rect.setAttribute('height', barHeight.toFixed(1));
      rect.setAttribute('fill', 'currentColor');
      chart.appendChild(rect);

      var caption = document.createElementNS(NS, 'text');
      caption.setAttribute('x', (x + width / 2).toFixed(1));
      caption.setAttribute('y', base + 24);
      caption.setAttribute('text-anchor', 'middle');
      caption.setAttribute('font-size', '13');
      caption.setAttribute('font-family', 'ui-monospace, Consolas, monospace');
      caption.setAttribute('fill', 'currentColor');
      caption.textContent = item.labels[index];
      chart.appendChild(caption);
    });
  }

  function drawRows(rows) {
    tbody.innerHTML = '';
    rows.forEach(function (row) {
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<th scope="row">' + row[0] + '</th>' +
        '<td>' + row[1] + '</td>' +
        '<td>' + row[2] + '</td>' +
        '<td>' + row[3] + '</td>' +
        '<td><span class="state state--' + row[4] + '">' + labels[row[4]] + '</span></td>';
      tbody.appendChild(tr);
    });
  }

  function apply(item) {
    hint.textContent = item.hint;
    item.values.forEach(function (value, index) {
      document.getElementById('v' + index).textContent = value;
      document.getElementById('n' + index).textContent = item.notes[index];
    });
    drawBars(item);
    drawRows(item.rows);
    line.setAttribute('points', item.line);
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (other) { other.classList.toggle('is-on', other === button); });
      apply(data[button.dataset.range]);
    });
  });

  mode.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-dark');
    mode.setAttribute('aria-pressed', on ? 'true' : 'false');
    mode.textContent = on ? '常规模式' : '高亮模式';
  });

  apply(data.day);
})();