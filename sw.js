// Permite instalar el Panel en el celular y abrirlo sin señal.
// Siempre pide primero a internet; data.json (los KPIs) nunca se guarda aquí.
const V = 'panel-v1';
const BASE = ['./', 'index.html', 'kpi.html', 'tutor.js', 'tutor.css', 'logo.jpg', 'manifest.webmanifest', 'panel-icon-192.png', 'panel-icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => Promise.all(BASE.map(u => c.add(u).catch(() => { }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('panel-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin || u.pathname.endsWith('/data.json')) return;
  e.respondWith(fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(ca => ca.put(u.origin + u.pathname, c)); } return x; })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(h => h || Response.error())));
});
