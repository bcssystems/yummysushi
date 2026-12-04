(function () {
  'use strict';

  // Sustituye el valor por el número oficial, solo números y código de país.
  // Ejemplo: '522291234567'. Mientras esté vacío, WhatsApp permite elegir el contacto.
  var WHATSAPP_NUMBER = '';
  var defaultMessage = 'Hola, Yummy Sushi. Me gustaría hacer un pedido 😊';

  function whatsappUrl(message) {
    var text = encodeURIComponent(message || defaultMessage);
    return WHATSAPP_NUMBER
      ? 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text
      : 'https://wa.me/?text=' + text;
  }

  document.querySelectorAll('[data-year]').forEach(function (element) {
    element.textContent = new Date().getFullYear();
  });

  var currentPage = document.body.getAttribute('data-page');
  document.querySelectorAll('[data-nav]').forEach(function (link) {
    if (link.getAttribute('data-nav') === currentPage) link.classList.add('active');
  });

  document.querySelectorAll('[data-whatsapp-link]').forEach(function (link) {
    link.href = whatsappUrl();
    link.target = '_blank';
    link.rel = 'noopener';
  });

  document.querySelectorAll('[data-order]').forEach(function (button) {
    button.addEventListener('click', function () {
      var item = button.getAttribute('data-order');
      window.open(whatsappUrl('Hola, Yummy Sushi. Me gustaría pedir: ' + item + ' 😊'), '_blank', 'noopener');
    });
  });

  var toggle = document.querySelector('.nav-toggle');
  var navigation = document.querySelector('.main-nav');
  if (toggle && navigation) {
    toggle.addEventListener('click', function () {
      var open = navigation.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
    navigation.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navigation.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }
})();
