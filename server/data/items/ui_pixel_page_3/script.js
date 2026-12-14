/* 商店：稀有度筛选、加入清单与结算 */
(function () {
  var filters = Array.prototype.slice.call(document.querySelectorAll('#filters .filter'));
  var items = Array.prototype.slice.call(document.querySelectorAll('#grid .item'));
  var empty = document.getElementById('empty');
  var countEl = document.getElementById('count');
  var sumEl = document.getElementById('sum');
  var pay = document.getElementById('pay');
  var goldEl = document.getElementById('gold');
  var gold = 240;
  var count = 0;
  var sum = 0;

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (f) { f.classList.remove('is-on'); });
      filter.classList.add('is-on');
      var kind = filter.dataset.kind;
      var visible = 0;
      items.forEach(function (item) {
        var show = kind === 'all' || item.dataset.kind === kind || item.dataset.type === kind;
        item.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });
      empty.hidden = visible > 0;
    });
  });

  items.forEach(function (item) {
    var btn = item.querySelector('.item__buy');
    btn.addEventListener('click', function () {
      var price = Number(item.dataset.price);
      var on = btn.classList.toggle('is-on');
      if (on) {
        count += 1;
        sum += price;
        btn.textContent = '已加入';
      } else {
        count -= 1;
        sum -= price;
        btn.textContent = '购买';
      }
      countEl.textContent = count;
      sumEl.textContent = '合计 ' + sum + ' G';
      pay.disabled = count === 0;
    });
  });

  pay.addEventListener('click', function () {
    if (count === 0) { return; }
    if (sum > gold) {
      pay.textContent = '金币不足';
      setTimeout(function () { pay.textContent = '结算'; }, 1500);
      return;
    }
    gold -= sum;
    goldEl.textContent = '持有 ' + gold + ' G';
    count = 0;
    sum = 0;
    countEl.textContent = '0';
    sumEl.textContent = '合计 0 G';
    pay.disabled = true;
    pay.textContent = '交易完成';
    document.querySelectorAll('.item__buy').forEach(function (btn) {
      btn.classList.remove('is-on');
      btn.textContent = '购买';
    });
    setTimeout(function () { pay.textContent = '结算'; }, 1500);
  });
})();