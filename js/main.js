/* EINJOY — site interactions
   WhatsApp / e-mail constants are placeholders: replace before going live. */
(function () {
  'use strict';

  /* Enables the CSS reveal animation only when JS runs */
  document.documentElement.classList.add('js');

  var WHATSAPP_NUMBER = '8613800000000'; // placeholder — replace with sales WhatsApp (country code + number, digits only)
  var CONTACT_EMAIL = 'sales@einjoy-tech.com'; // placeholder — replace with real sales mailbox

  /* Header shadow on scroll */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 8);
    if (toTop) toTop.classList.toggle('show', window.scrollY > 600);
  }

  /* Mobile nav toggle */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Back to top */
  var toTop = document.querySelector('.totop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Footer year */
  var yearEls = document.querySelectorAll('[data-year]');
  yearEls.forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Inquiry form -> WhatsApp deep link (with mailto fallback link) */
  var form = document.getElementById('inquiry-form');
  if (form) {
    /* Pre-select product from ?product= link (e.g. product page quote buttons) */
    try {
      var wanted = new URLSearchParams(window.location.search).get('product');
      var select = form.querySelector('select[name="product"]');
      if (wanted && select) {
        Array.prototype.forEach.call(select.options, function (opt) {
          if (opt.text === wanted || opt.value === wanted) { select.value = opt.value; }
        });
      }
    } catch (err) { /* older browsers: ignore */ }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var get = function (k) { return String(data.get(k) || '').trim(); };
      var lines = [
        'Hello EINJOY, I would like a quotation.',
        '',
        'Name: ' + get('name'),
        'Company: ' + get('company'),
        'Email: ' + get('email'),
        'WhatsApp / Phone: ' + get('phone'),
        'Country / Region: ' + get('country'),
        'Product interest: ' + get('product'),
        'Estimated quantity: ' + get('quantity'),
        '',
        'Requirements:',
        get('message')
      ];
      var text = lines.join('\n');
      var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
      window.open(waUrl, '_blank', 'noopener');

      var status = document.getElementById('form-status');
      if (status) {
        status.innerHTML = 'Your inquiry has been prepared in WhatsApp. If the chat did not open, ' +
          '<a href="' + waUrl + '" target="_blank" rel="noopener" style="color:#ea580c;text-decoration:underline">click here</a> ' +
          'or email <a href="mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('Wholesale inquiry — ' + get('company')) +
          '&body=' + encodeURIComponent(text) + '" style="color:#ea580c;text-decoration:underline">' + CONTACT_EMAIL + '</a>.';
        status.classList.add('show');
      }
    });
  }
})();
