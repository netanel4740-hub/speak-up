// שומר את קבצי האפליקציה בטלפון, כדי שתיפתח מהר גם בלי קליטה.
const CACHE = 'speakup-v43';
// קבצי הקול לא משתנים לעולם (השם שלהם נגזר מהמשפט), אז שומרים אותם בנפרד, גם אחרי עדכון
const AUDIO = 'speakup-audio-v1';
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'content.js', 'content2.js', 'grammar.js', 'sounds.js', 'trips.js', 'slang.js', 'say-he.js', 'ear2.js', 'icon.svg', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('speakup-') && k !== CACHE && k !== AUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // קובץ קול: קודם מהטלפון, ואם אין, מהרשת (ושומרים). מבקשים תמיד את כל הקובץ
  if (u.origin === location.origin && /\/audio\/[a-z0-9-]+\.mp3$/.test(u.pathname)) {
    e.respondWith(caches.open(AUDIO).then(c => c.match(u.pathname).then(hit => hit || fetch(u.pathname).then(res => {
      if (res.ok && res.status === 200) c.put(u.pathname, res.clone());
      return res;
    }))));
    return;
  }
  // קבצים מאתרים אחרים (האוזן השנייה ומודל הזיהוי) נשמרים בנפרד על ידי הספרייה שלהם
  if (u.origin !== location.origin) return;
  // קודם הרשת, ואם אין קליטה, מהזיכרון
  const same = new URL(e.request.url).origin === location.origin;
  // קבצי האפליקציה תמיד נבדקים מול השרת, כדי שעדכונים יגיעו מיד
  const req = same && e.request.mode !== 'navigate' ? new Request(e.request, { cache: 'no-cache' }) : e.request;
  e.respondWith(fetch(req).then(res => {
    if (new URL(e.request.url).origin === location.origin) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
