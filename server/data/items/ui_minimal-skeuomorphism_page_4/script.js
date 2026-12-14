/* 价格滑块与类型开关联合筛选 */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.item'));
  var price = document.getElementById('price');
  var priceValue = document.getElementById('priceValue');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var toggles = Array.prototype.slice.call(document.querySelectorAll('.toggle input[data-kind]'));
  var stock = document.getElementById('stock');

  function apply() {
    var limit = Number(price.value);
    var kinds = {};
    toggles.forEach(function (input) {
      if (input.checked) { kinds[input.getAttribute('data-kind')] = true; }
    });
    var visible = 0;

    items.forEach(function (item) {
      var ok = kinds[item.getAttribute('data-kind')] && Number(item.getAttribute('data-price')) <= limit;
      item.classList.toggle('is-hidden', !ok);
      if (ok) { visible += 1; }
    });

    priceValue.textContent = '¥' + (limit * 30) + ' 以内';
    count.textContent = '共 ' + visible + ' 件';
    empty.hidden = visible > 0;
  }

  price.addEventListener('input', apply);
  toggles.forEach(function (input) { input.addEventListener('change', apply); });
  stock.addEventListener('change', apply);

  document.getElementById('reset').addEventListener('click', function () {
    price.value = 100;
    toggles.forEach(function (input) { input.checked = true; });
    stock.checked = false;
    apply();
  });

  document.querySelectorAll('.mini').forEach(function (button) {
    button.addEventListener('click', function () {
      var added = button.classList.toggle('is-added');
      button.textContent = added ? '已在清单' : '加入清单';
    });
  });

  apply();
})();