/* 入场淡入与点击摘录 */
(function () {
  var quote = document.getElementById('quote');
  var note = document.getElementById('note');
  var copied = false;

  function copy() {
    var text = quote.querySelector('.quote__text').textContent.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    }
    copied = true;
    quote.classList.add('is-copied');
    setTimeout(function () {
      copied = false;
      quote.classList.remove('is-copied');
    }, 1600);
  }

  quote.addEventListener('click', function () {
    if (!copied) { copy(); }
  });
  quote.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      copy();
    }
  });

  requestAnimationFrame(function () {
    quote.classList.add('is-in');
  });
})();