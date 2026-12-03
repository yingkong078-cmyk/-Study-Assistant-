/* 学习助手 Service Worker：核心资源缓存优先，CDN 资源网络优先、失败用缓存 */
const CORE = ['./', './index.html', './styles.css', './app.js', './offline-questions.js',
  './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const CACHE = 'study-assistant-v3';

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).catch(() => {})));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) {
    // CDN（SDK / mermaid）：先网络，离线时用旧缓存
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return r;
    }).catch(() => caches.match(req).then(r => r || Response.error())));
    return;
  }
  // 本地核心文件：缓存优先，后台更新
  e.respondWith(caches.match(req).then(cached => {
    const net = fetch(req).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return r;
    }).catch(() => cached || Response.error());
    return cached || net;
  }));
});
