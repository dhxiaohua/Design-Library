/* 展示卡：展开详情与黑白翻转 */
(function () {
  var card = document.getElementById('card');
  var more = document.getElementById('more');
  var detail = document.getElementById('detail');
  var flip = document.getElementById('flip');

  more.addEventListener('click', function () {
    var open = detail.hidden;
    detail.hidden = !open;
    more.textContent = open ? '收起详情' : '展开详情';
  });

  flip.addEventListener('click', function () {
    var on = card.classList.toggle('is-flipped');
    flip.textContent = on ? '翻转为黑底' : '翻转为白底';
  });
})();