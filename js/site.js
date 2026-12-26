window.SITE = {
  phone: '+32499074870',
  phoneDisplay: '+32 499 07 48 70',
  whatsapp: '32499074870',
  street: 'Avenue Louise 149',
  zip: '1050',
  city: 'Bruxelles',
  hours: 'Lun–ven, 9 h–18 h'
};

(function () {
  document.querySelectorAll('[data-phone]').forEach(function (link) {
    link.href = 'tel:' + window.SITE.phone;
    link.textContent = window.SITE.phoneDisplay;
  });

  document.querySelectorAll('[data-whatsapp]').forEach(function (link) {
    link.href = 'https://wa.me/' + window.SITE.whatsapp;
  });
})();
