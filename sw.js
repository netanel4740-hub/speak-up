// שומר את קבצי האפליקציה בטלפון, כדי שתיפתח מהר גם בלי קליטה.
const CACHE = 'speakup-v38';
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'content.js', 'content2.js', 'grammar.js', 'sounds.js', 'trips.js', 'icon.svg', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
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
