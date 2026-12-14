/* 目录跟随滚动高亮 */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc__list a'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  function sync() {
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 140) { current = section; }
    });
    links.forEach(function (link) {
      link.classList.toggle('is-on', current && link.getAttribute('href') === '#' + current.id);
    });
  }

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      links.forEach(function (l) { l.classList.remove('is-on'); });
      link.classList.add('is-on');
    });
  });

  window.addEventListener('scroll', sync, { passive: true });
  sync();
})();