// Keeps the app working without internet. The page itself is refreshed whenever there is a connection.
const V = 'ocw-e41b0dbff9', FILES = ["./", "app.bin", "fonts/pixelify-sans-latin-400-normal.woff2", "fonts/pixelify-sans-latin-600-normal.woff2", "fonts/pixelify-sans-latin-700-normal.woff2", "fonts/rubik-latin-400-normal.woff2", "fonts/rubik-latin-500-normal.woff2", "fonts/rubik-latin-600-normal.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ocw-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    const net = fetch(r).then(x => { if (x.ok) { const c = x.clone(); e.waitUntil(caches.open(V).then(k => k.put('./', c))); } return x; });
    e.respondWith(Promise.race([net, new Promise((_, no) => setTimeout(no, 3000))]).catch(() => caches.match('./', { ignoreSearch: true }).then(x => x || net))); return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(x => x || fetch(r)));
});
