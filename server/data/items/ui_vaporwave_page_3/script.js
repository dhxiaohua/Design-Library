/* 商店：分类筛选与加入清单统计 */
(function () {
  var goods = Array.prototype.slice.call(document.querySelectorAll('#goods .good'));
  var tools = Array.prototype.slice.call(document.querySelectorAll('.tool'));
  var statusEl = document.getElementById('status');
  var sumEl = document.getElementById('sum');
  var sum = 0;
  var count = 0;

  tools.forEach(function (tool) {
    tool.addEventListener('click', function () {
      tools.forEach(function (t) { t.classList.toggle('is-on', t === tool); });
      var kind = tool.dataset.filter;
      var visible = 0;
      goods.forEach(function (good) {
        var show = kind === 'all' || good.dataset.kind === kind;
        good.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });
      statusEl.textContent = '显示 ' + visible + ' 件商品';
    });
  });

  goods.forEach(function (good) {
    var btn = good.querySelector('.good__buy');
    var price = Number(good.querySelector('.good__price').textContent.replace(/[^0-9]/g, ''));
    btn.addEventListener('click', function () {
      var on = btn.classList.toggle('is-on');
      if (on) {
        sum += price;
        count += 1;
        btn.textContent = '已加入';
      } else {
        sum -= price;
        count -= 1;
        btn.textContent = '加入';
      }
      sumEl.textContent = '清单合计 ¥ ' + sum + '（' + count + ' 件）';
      statusEl.textContent = on ? '已加入 ' + good.querySelector('.good__name').textContent : '已移除商品';
    });
  });
})();