/* 翻页控件：期号切换、步进与进度条拖动 */
(function () {
  var issues = [
    { no: 24, name: '慢下来的城市' },
    { no: 23, name: '一间房的灯' },
    { no: 22, name: '纸的重量' },
    { no: 21, name: '南方潮湿' },
    { no: 20, name: '夜行清单' }
  ];

  var index = 0;
  var noEl = document.getElementById('no');
  var nameEl = document.getElementById('name');
  var valueEl = document.getElementById('value');
  var fill = document.getElementById('fill');
  var pageText = document.getElementById('pageText');
  var tip = document.getElementById('tip');
  var prev = document.getElementById('prev');
  var next = document.getElementById('next');
  var minus = document.getElementById('minus');
  var plus = document.getElementById('plus');
  var track = document.getElementById('track');
  var page = 3;
  var total = 48;

  function render() {
    var item = issues[index];
    noEl.textContent = 'NO.' + item.no;
    nameEl.textContent = item.name;
    valueEl.textContent = String(item.no);
    fill.style.width = ((page / total) * 100).toFixed(2) + '%';
    pageText.textContent = '第 ' + page + ' 页 / 共 ' + total + ' 页';
    tip.textContent = '当前：第 ' + item.no + ' 期 · ' + item.name;
    prev.disabled = index === issues.length - 1;
    next.disabled = index === 0;
    minus.disabled = prev.disabled;
    plus.disabled = next.disabled;
  }

  function move(step) {
    var nextIndex = index + step;
    if (nextIndex < 0 || nextIndex >= issues.length) { return; }
    index = nextIndex;
    page = 3 + index * 5;
    render();
  }

  prev.addEventListener('click', function () { move(-1); });
  next.addEventListener('click', function () { move(1); });
  minus.addEventListener('click', function () { move(-1); });
  plus.addEventListener('click', function () { move(1); });

  track.addEventListener('click', function (event) {
    var box = track.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    page = Math.max(1, Math.round(ratio * total));
    render();
  });

  render();
})();