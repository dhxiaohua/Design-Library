/* 月付年付切换、价格更新与选档反馈 */
(function () {
  var cycle = document.getElementById('cycle');
  var thumb = document.getElementById('thumb');
  var promo = document.getElementById('promo');
  var picked = document.getElementById('picked');
  var btns = Array.prototype.slice.call(cycle.querySelectorAll('.cycle__btn'));
  var prices = Array.prototype.slice.call(document.querySelectorAll('.plan__price'));
  var mode = 'month';

  function apply(next) {
    mode = next;
    btns.forEach(function (btn) { btn.classList.toggle('is-on', btn.dataset.cycle === mode); });
    thumb.style.transform = mode === 'year' ? 'translateX(100%)' : 'translateX(0)';
    prices.forEach(function (price) {
      var amount = mode === 'year' ? price.dataset.year : price.dataset.month;
      price.querySelector('b').textContent = '¥' + amount;
      price.querySelector('em').textContent = mode === 'year' ? '/年' : '/月';
    });
    promo.textContent = mode === 'year' ? '年付立省 2 个月' : '连续 3 个月赠 1 个月';
  }

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () { apply(btn.dataset.cycle); });
  });

  document.querySelectorAll('.plan .btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.closest('.plan').querySelector('.plan__name').textContent;
      var price = btn.closest('.plan').querySelector('.plan__price b').textContent;
      picked.textContent = '已选择「' + name + '」· ' + price + (mode === 'year' ? ' / 年' : ' / 月');
    });
  });

  apply('month');
})();