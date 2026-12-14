/* 方案选择与订阅提交反馈 */
(function () {
  var radios = Array.prototype.slice.call(document.querySelectorAll('#choices input'));
  var priceEl = document.getElementById('price');
  var offerEl = document.getElementById('offer');
  var submit = document.getElementById('submit');
  var done = document.getElementById('done');
  var offers = {
    '68': '单期订阅 · 含电子版，可随时停订',
    '372': '半年订阅 · 赠往期目录册一张',
    '680': '全年订阅立减 ¥ 80，赠年度手提袋'
  };

  radios.forEach(function (radio) {
    radio.addEventListener('change', function () {
      radios.forEach(function (item) {
        item.closest('.choice').classList.toggle('is-on', item === radio);
      });
      priceEl.textContent = '¥ ' + radio.value;
      offerEl.textContent = offers[radio.value];
      done.hidden = true;
    });
  });

  submit.addEventListener('click', function () {
    submit.textContent = '已提交';
    done.hidden = false;
    setTimeout(function () { submit.textContent = '订阅'; }, 1800);
  });
})();