/* Softano · Storefront-Customizing
 * 1) injiziert die CI-Styles für Kategoriebeschreibungen (.softano-catdesc)
 * 2) verschiebt die Beschreibung unter die Unterkategorie-Kacheln
 * Hosten unter einer HTTPS-URL und diese im Ecwid-Custom-App-Feld "Custom JS URL" eintragen.
 */
(function () {
  var CSS =
    '.softano-catdesc{max-width:760px;margin:18px 0 6px;padding:4px 0 4px 16px;' +
    'border-left:3px solid #23b8a6;font-family:Roboto,Arial,sans-serif;font-size:15px;' +
    'line-height:1.65;color:#243734;text-align:justify;}' +
    '.softano-catdesc p{margin:0 0 10px;}' +
    '.softano-catdesc p:last-child{margin:0;}' +
    '.softano-catdesc .k{color:#1e3a8a;font-weight:700;}' +
    '.softano-catdesc .a{color:#23b8a6;font-weight:700;}' +
    '.ec-store__category-page h1,.ec-store .grid-category__title{color:#1e3a8a;}';

  function injectCSS() {
    if (document.getElementById('softano-catdesc-css')) return;
    var s = document.createElement('style');
    s.id = 'softano-catdesc-css';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  function reorder() {
    var desc = document.querySelector('.softano-catdesc');
    var cats = document.querySelector('.grid__categories, .grid-category__subcategories');
    if (!desc || !cats) return;
    var block = desc;
    while (block.parentNode && block.parentNode !== cats.parentNode && block !== document.body) {
      block = block.parentNode;
    }
    if (block.parentNode !== cats.parentNode) return;
    if (cats.nextElementSibling === block) return; // schon korrekt -> kein Loop
    cats.parentNode.insertBefore(block, cats.nextElementSibling);
  }

  function run() { injectCSS(); setTimeout(reorder, 50); }

  injectCSS();
  if (window.Ecwid && Ecwid.OnPageLoaded) Ecwid.OnPageLoaded.add(run);
  document.addEventListener('DOMContentLoaded', run);
  new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
})();
