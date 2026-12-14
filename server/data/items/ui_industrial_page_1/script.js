/* 工位切换、告警确认与时钟走字 */
(function () {
  var items = document.querySelectorAll('#stList .st');
  var nodes = document.querySelectorAll('.schem .node');
  var title = document.getElementById('stTitle');
  var state = document.getElementById('stState');
  var rate = document.getElementById('rate');
  var oee = document.getElementById('oee');
  var vib = document.getElementById('vib');
  var temp = document.getElementById('temp');
  var fill = document.getElementById('loadFill');
  var loadVal = document.getElementById('loadVal');

  function pad(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function toneOf(kind) {
    if (kind === '运行') { return 'green'; }
    if (kind === '待机') { return 'amber'; }
    return 'red';
  }

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      items.forEach(function (other) { other.classList.remove('is-on'); });
      item.classList.add('is-on');
      title.textContent = item.dataset.code + ' ' + item.dataset.name;
      state.textContent = item.dataset.state;
      state.className = 'line__badge line__badge--' + toneOf(item.dataset.state);
      rate.textContent = item.dataset.rate;
      oee.textContent = item.dataset.oee;
      vib.textContent = item.dataset.vib;
      temp.textContent = item.dataset.temp;
      fill.style.width = item.dataset.oee + '%';
      loadVal.textContent = Math.round(Number(item.dataset.oee)) + '%';
      nodes.forEach(function (node) {
        node.classList.toggle('is-on', node.dataset.code === item.dataset.code);
      });
    });
  });

  var acks = document.querySelectorAll('.al__ack');
  var alCount = document.getElementById('alCount');
  var alFoot = document.getElementById('alFoot');

  acks.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.closest('.al').classList.add('is-ack');
      btn.textContent = '已确认';
      btn.disabled = true;
      var open = document.querySelectorAll('.al:not(.is-ack)').length;
      alCount.textContent = pad(open);
      alFoot.textContent = '未处理告警 ' + open + ' 条';
    });
  });

  var clock = document.getElementById('clock');
  function tick() {
    var now = new Date();
    clock.textContent = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
  }
  setInterval(tick, 1000);
  tick();
})();