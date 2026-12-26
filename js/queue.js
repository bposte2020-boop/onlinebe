(function () {
  var KEY = 'ol_queue';
  var MAX_ITEMS = 50;
  var MAX_AGE = 72 * 60 * 60 * 1000;
  var ENDPOINT = '/api/submit';
  var processing = false;

  function read() {
    try {
      var items = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(items) ? items : [];
    } catch (error) {
      return [];
    }
  }

  function write(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items.slice(-MAX_ITEMS))); } catch (error) {}
  }

  function prune() {
    var now = Date.now();
    return read().filter(function (item) {
      return item && item.id && item.payload && now - item.timestamp < MAX_AGE;
    }).slice(-MAX_ITEMS);
  }

  function remove(id) {
    if (!id) return;
    write(prune().filter(function (item) { return item.id !== id; }));
  }

  async function flush() {
    if (processing || !navigator.onLine) return;
    processing = true;
    var items = prune();
    write(items);

    for (var i = 0; i < items.length; i++) {
      try {
        var response = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: items[i].payload
        });
        if (response.ok) remove(items[i].id);
      } catch (error) {}
    }
    processing = false;
  }

  function enqueue(payload) {
    var id = Date.now().toString(36) + Math.random().toString(36).slice(2);
    var items = prune();
    items.push({ id: id, timestamp: Date.now(), payload: JSON.stringify(payload) });
    write(items);
    return id;
  }

  window.OL_QUEUE = { enqueue: enqueue, remove: remove, flush: flush };
  document.addEventListener('online', flush);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', flush);
  } else {
    flush();
  }
})();
