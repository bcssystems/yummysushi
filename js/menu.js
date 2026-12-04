(function () {
  'use strict';
  var buttons = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('.menu-card');
  var empty = document.getElementById('menu-empty');
  if (!buttons.length || !cards.length) return;

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      var visible = 0;
      buttons.forEach(function (item) {
        var active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', String(active));
      });
      cards.forEach(function (card) {
        var show = filter === 'todos' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) visible += 1;
      });
      if (empty) empty.hidden = visible > 0;
    });
  });
})();
