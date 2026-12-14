/* 切换统计周期，数值与趋势随之变化 */
(function () {
  var data = {
    '24H': { value: 412, delta: '▲ 4.2', low: '404 km', high: '418 km', avg: '411 km' },
    '7D': { value: 409, delta: '▼ 1.8', low: '398 km', high: '415 km', avg: '406 km' },
    '30D': { value: 406, delta: '▲ 9.6', low: '386 km', high: '412 km', avg: '399 km' }
  };

  var buttons = document.querySelectorAll('#tabs .tabs__item');
  var valueEl = document.querySelector('.card__value');
  var deltaEl = document.querySelector('.card__delta');
  var stats = document.querySelectorAll('.stats strong');

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.toggle('is-on', b === button); });
      var item = data[button.textContent.trim()];
      if (!item) { return; }
      valueEl.innerHTML = item.value + '<em>km</em>';
      deltaEl.textContent = item.delta;
      stats[0].textContent = item.low;
      stats[1].textContent = item.high;
      stats[2].textContent = item.avg;
    });
  });
})();