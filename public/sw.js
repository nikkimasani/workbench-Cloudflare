const CACHE = 'workbench-v3';
const CORE = ['./', 'index.html', 'styles.css', 'manifest.json', 'icons/icon.svg', 'icons/icon-192.png',
  'js/catalog.js', 'js/store.js', 'js/player.js', 'js/activities.js', 'js/sync.js', 'js/app.js', 'js/features.js',
  'content/course-ai-at-work.js', 'content/course-vibe-coding.js', 'content/course-ai-marketing.js',
  'content/plus-ai-at-work.js', 'content/plus-vibe-coding.js', 'content/plus-ai-marketing.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || req.headers.get('range') || u.pathname.endsWith('.mp3')) return; // let audio stream normally
  const keep = (r) => { if (r && r.status === 200) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return r; };
  if (u.origin === location.origin) {
    // network first so updates land; cache when offline
    e.respondWith(fetch(req).then(keep).catch(() => caches.match(req).then((m) => m || caches.match('index.html'))));
  } else if (u.hostname.includes('fonts.')) {
    e.respondWith(caches.match(req).then((m) => m || fetch(req).then(keep)));
  }
});
