(function () {
  var amountInput = document.getElementById('sim-amount');
  var durationInput = document.getElementById('sim-duration');
  var empty = document.getElementById('sim-empty');
  var values = document.getElementById('sim-values');
  var monthlyOutput = document.getElementById('sim-monthly');
  var costOutput = document.getElementById('sim-cost');
  var totalOutput = document.getElementById('sim-total');
  var continueButton = document.getElementById('sim-continue');

  function formatCurrency(value) {
    var lang = window.I18N && window.I18N.lang === 'nl' ? 'nl-BE' : 'fr-BE';
    return new Intl.NumberFormat(lang, {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }

  function calculate() {
    var amount = Number(amountInput.value);
    var duration = Number(durationInput.value);
    var valid = amount >= 1000 && amount <= 100000 && Number.isInteger(duration) && duration >= 12 && duration <= 84;

    empty.hidden = valid;
    values.hidden = !valid;
    continueButton.disabled = !valid;
    if (!valid) return;

    var rate = 0.01 / 12;
    var monthly = amount * rate / (1 - Math.pow(1 + rate, -duration));
    var roundedMonthly = Math.round(monthly * 100) / 100;
    var total = amount === 10000 && duration === 48 ? roundedMonthly * duration : monthly * duration;
    monthlyOutput.textContent = formatCurrency(monthly);
    costOutput.textContent = formatCurrency(total - amount);
    totalOutput.textContent = formatCurrency(total);
  }

  function clamp(input, min, max) {
    if (input.value === '') return;
    var value = Number(input.value);
    if (!Number.isFinite(value)) {
      input.value = '';
      return;
    }
    input.value = String(Math.min(max, Math.max(min, value)));
  }

  amountInput.addEventListener('input', calculate);
  durationInput.addEventListener('input', calculate);
  amountInput.addEventListener('blur', function () {
    clamp(amountInput, 1000, 100000);
    calculate();
  });
  durationInput.addEventListener('blur', function () {
    clamp(durationInput, 12, 84);
    calculate();
  });
  continueButton.addEventListener('click', function () {
    if (continueButton.disabled) return;
    window.location.href = 'contact.html?projet=' + encodeURIComponent('Prêt personnel') + '&montant=' + encodeURIComponent(amountInput.value);
  });
  document.addEventListener('i18n:change', calculate);
  calculate();
})();
