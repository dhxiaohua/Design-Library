/* 心情切换、点赞与时间线展开 */
(function () {
  var summary = document.getElementById('summary');
  var moods = Array.prototype.slice.call(document.querySelectorAll('.mood__item'));
  var like = document.getElementById('like');
  var more = document.getElementById('more');
  var hidden = Array.prototype.slice.call(document.querySelectorAll('.moment.is-hidden'));

  moods.forEach(function (item) {
    item.addEventListener('click', function () {
      moods.forEach(function (other) { other.classList.remove('is-on'); });
      item.classList.add('is-on');
      summary.textContent = item.dataset.note;
    });
  });

  like.addEventListener('click', function () {
    var on = like.classList.toggle('is-on');
    var count = like.classList.contains('is-on') ? 13 : 12;
    like.textContent = (on ? '♥ ' : '♡ ') + count;
  });

  more.addEventListener('click', function () {
    var expanded = more.classList.toggle('is-on');
    hidden.forEach(function (moment) { moment.classList.toggle('is-hidden', !expanded); });
    more.textContent = expanded ? '收起更早的记录' : '展开更早的记录';
  });
})();