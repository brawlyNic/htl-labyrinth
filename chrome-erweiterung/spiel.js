// Läuft im Spiel: zeigt dem Spiel, dass die Erweiterung da ist, und schaltet sie für diesen Tab ein.
// (Die Analyse- und Touch-Version bauen ihre Seite neu auf, darum wird die Markierung immer wieder gesetzt.)
(() => {
  const version = chrome.runtime.getManifest().version;
  const markieren = () => { const d = document.documentElement; if (d && d.getAttribute('data-htl-chrome') !== version) d.setAttribute('data-htl-chrome', version); };
  chrome.runtime.sendMessage('htl-spiel').catch(() => {});
  markieren(); setInterval(markieren, 500);
})();
