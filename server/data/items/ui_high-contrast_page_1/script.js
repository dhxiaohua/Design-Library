/* 长文页：字号缩放、高亮模式与目录跟随 */
(function () {
  var root = document.documentElement;
  var up = document.getElementById('fontUp');
  var down = document.getElementById('fontDown');
  var mode = document.getElementById('mode');
  var links = Array.prototype.slice.call(document.querySelectorAll('#tocList a'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);
  var step = 0;

  function renderSize() {
    var size = 18 + step * 2;
    up.setAttribute('aria-label', '增大字号，当前 ' + size + ' 像素');
    down.setAttribute('aria-label', '减小字号，当前 ' + size + ' 像素');
  }

  up.addEventListener('click', function () {
    step = Math.min(6, step + 1);
    root.style.setProperty('--step', step);
    renderSize();
  });

  down.addEventListener('click', function () {
    step = Math.max(0, step - 1);
    root.style.setProperty('--step', step);
    renderSize();
  });

  mode.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-dark');
    mode.setAttribute('aria-pressed', on ? 'true' : 'false');
    mode.textContent = on ? '常规模式' : '高亮模式';
  });

  function sync() {
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 160) { current = section; }
    });
    links.forEach(function (link) {
      link.classList.toggle('is-on', current && link.getAttribute('href') === '#' + current.id);
    });
  }

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      links.forEach(function (item) { item.classList.remove('is-on'); });
      link.classList.add('is-on');
    });
  });

  window.addEventListener('scroll', sync, { passive: true });
  renderSize();
  sync();
})();