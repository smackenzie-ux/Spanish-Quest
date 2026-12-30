/* Makes the Home Screen app open without a connection.
   Network first, so published changes show up the next time the app opens online;
   the saved copy is used when offline or when the network takes over 4 seconds. */
const CACHE = 'vamos-app-v1';
const FILES = ['./', 'course-y1.js', 'course-y2.js', 'course-y3.js', 'curriculum.js', 'news.js', 'dialogues.js',
  'fonts/baloo2-latin.woff2', 'fonts/nunito-latin.woff2', 'manifest.webmanifest', 'icons/icon-180.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('vamos-app-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  const net = fetch(e.request.url, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(key, r.clone());
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const saved = await caches.match(key, { ignoreSearch: true });
    if (!saved) return net;
    const slow = new Promise(res => setTimeout(res, 4000, saved));
    return Promise.race([net.then(r => r.ok ? r : saved, () => saved), slow]);
  })());
});
