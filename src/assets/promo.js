// Shows a promo banner on the Shop page when the link carries a known ?code=.
// Only codes listed in src/_data/promos.json are shown; anything else is ignored.
(function () {
  var box = document.getElementById('promo');
  var dataEl = document.getElementById('promo-data');
  if (!box || !dataEl) return;
  var promos;
  try { promos = JSON.parse(dataEl.textContent); } catch (e) { return; }
  var raw = new URLSearchParams(location.search).get('code');
  if (!raw) return;
  var code = raw.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{1,32}$/.test(code) || !Object.prototype.hasOwnProperty.call(promos, code)) return;
  var promo = promos[code];

  document.getElementById('promo-head').textContent = promo.headline || '';
  document.getElementById('promo-code').textContent = code;
  document.getElementById('promo-detail').textContent = promo.detail || '';

  var btn = document.getElementById('promo-copy');
  btn.addEventListener('click', function () {
    function done() {
      btn.textContent = 'Copied!';
      setTimeout(function () { btn.textContent = 'Copy code'; }, 2000);
    }
    function fallback() {
      var range = document.createRange();
      range.selectNodeContents(document.getElementById('promo-code'));
      var sel = window.getSelection();
      sel.removeAllRanges(); sel.addRange(range);
      try { document.execCommand('copy'); done(); } catch (e) { btn.textContent = 'Press and hold to copy'; }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(done, fallback);
    } else { fallback(); }
  });
  box.hidden = false;
})();
