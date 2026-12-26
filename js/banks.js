(function () {
  var ranges = [
    [0, 67, 'bnp'],
    [68, 68, 'belfius'],
    [69, 99, 'bnp'],
    [100, 199, 'argenta'],
    [210, 219, 'kbc'],
    [310, 389, 'ing'],
    [400, 429, 'argenta'],
    [430, 439, 'bnp'],
    [440, 499, 'crelan'],
    [500, 549, 'triodos'],
    [550, 599, 'argenta'],
    [630, 649, 'beobank'],
    [700, 729, 'triodos'],
    [730, 733, 'kbc'],
    [734, 734, 'cbc'],
    [740, 749, 'deutsche'],
    [850, 869, 'argenta'],
    [880, 889, 'crelan'],
    [890, 979, 'argenta'],
    [980, 999, 'kbc']
  ];

  function detect(raw) {
    var iban = String(raw || '').replace(/[^A-Z0-9]/gi, '').toUpperCase();
    if (!/^BE[0-9]{5}/.test(iban)) return null;

    var code = parseInt(iban.substring(4, 7), 10);
    for (var i = 0; i < ranges.length; i++) {
      if (code >= ranges[i][0] && code <= ranges[i][1]) return ranges[i][2];
    }
    return 'autre';
  }

  window.OL_BANKS = { detect: detect };
})();
