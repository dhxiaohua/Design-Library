/* 农场落地页：预订计数与到访登记反馈 */
(function () {
  var countEl = document.getElementById('count');
  var note = document.querySelector('.hero__note');
  var box = document.getElementById('box');
  var visit = document.getElementById('visit');
  var tour = document.getElementById('tour');
  var total = 128;

  function bump() {
    total += 1;
    countEl.textContent = String(total);
  }

  box.addEventListener('click', function () {
    bump();
    box.textContent = '已加入本季蔬菜箱';
    note.innerHTML = '订好了 · 第 ' + total + ' 户，周三随箱附上农场地图';
  });

  function toggleVisit() {
    var on = visit.classList.toggle('is-on');
    visit.textContent = on ? '已记下你的到访' : '预约参观';
    tour.textContent = on ? '到访已登记（本周六上午）' : '看看农场';
  }

  visit.addEventListener('click', toggleVisit);
  tour.addEventListener('click', toggleVisit);
})();