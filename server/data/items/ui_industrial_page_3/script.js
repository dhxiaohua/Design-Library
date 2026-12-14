/* 手册章节跳转高亮 */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc__list a'));
  var clauses = Array.prototype.slice.call(document.querySelectorAll('.clause'));

  function sync() {
    var current = clauses[0];
    clauses.forEach(function (clause) {
      if (clause.getBoundingClientRect().top <= 160) { current = clause; }
    });
    links.forEach(function (link) {
      link.classList.toggle('is-on', current && link.getAttribute('href') === '#' + current.id);
    });
  }

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      links.forEach(function (other) { other.classList.remove('is-on'); });
      link.classList.add('is-on');
    });
  });

  window.addEventListener('scroll', sync, { passive: true });
  sync();
})();