// Läuft in Webseiten: Ist die Seite ein Tab im Chrome des Spiels, meldet sie dem Spiel ihre Adresse und ihren Titel
// (damit Adressleiste, Tab-Titel und Zurück stimmen, auch wenn man in der Seite auf Links klickt).
// In allen anderen Seiten macht dieses Skript nichts.
(() => {
  if (window === top) return;
  const vorfahren = location.ancestorOrigins;
  if (!vorfahren || !vorfahren.length) return;
  const spiel = vorfahren[0];
  if (!/^(https:\/\/brawlynic\.github\.io|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/.test(spiel)) return;
  let zuletzt = '';
  const melden = () => {
    const jetzt = location.href + '\n' + document.title;
    if (jetzt === zuletzt) return;
    zuletzt = jetzt;
    parent.postMessage({ htlChrome: 1, url: location.href, title: document.title }, spiel);
  };
  melden();
  addEventListener('DOMContentLoaded', melden);
  setInterval(melden, 1000);
})();
