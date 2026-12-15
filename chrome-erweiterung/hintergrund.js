// Webseiten verbieten mit "X-Frame-Options" bzw. "Content-Security-Policy: frame-ancestors", in anderen Seiten
// angezeigt zu werden. Diese Erweiterung entfernt die beiden Kopfzeilen – aber NUR für Seiten in iframes und NUR in
// Tabs, in denen das HTL Labyrinth offen ist. Überall sonst bleibt alles, wie es war.
const SPIEL = /^(https:\/\/brawlynic\.github\.io\/htl-labyrinth\/|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/)/;
const regel = tab => ({
  id: tab, priority: 1,
  action: {
    type: 'modifyHeaders',
    responseHeaders: [
      { header: 'x-frame-options', operation: 'remove' },
      { header: 'content-security-policy', operation: 'remove' },
      { header: 'content-security-policy-report-only', operation: 'remove' },
    ],
  },
  condition: { tabIds: [tab], resourceTypes: ['sub_frame'] },
});
const an = tab => chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [tab], addRules: [regel(tab)] });
const aus = tab => chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [tab] }).catch(() => {});

// spiel.js meldet sich aus dem Spiel-Tab → für diesen Tab einschalten
chrome.runtime.onMessage.addListener((nachricht, absender, antwort) => {
  const tab = absender.tab;
  if (nachricht !== 'htl-spiel' || !tab || tab.id < 0 || !SPIEL.test(tab.url || '')) return;
  an(tab.id).then(() => antwort(true), () => antwort(false));
  return true;
});
// Tab verlässt das Spiel oder wird geschlossen → wieder ausschalten
chrome.tabs.onUpdated.addListener((tab, aenderung) => { if (aenderung.url && !SPIEL.test(aenderung.url)) aus(tab); });
chrome.tabs.onRemoved.addListener(tab => aus(tab));
