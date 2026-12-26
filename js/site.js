window.SITE = {
  street: 'Avenue Louise 149',
  zip: '1050',
  city: 'Bruxelles',
  hours: 'Lun–ven, 9 h–18 h'
};

(function () {
  document.querySelectorAll('[data-address]').forEach(function (element) {
    element.textContent = window.SITE.street + ', ' + window.SITE.zip + ' ' + window.SITE.city;
  });
})();
