const CACHE_NAME = 'portal-karyawan-v2';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  // JANGAN pernah cache atau mencegat request ke Google Apps Script (/exec)
  if (url.hostname.includes('script.google.com') || url.hostname.includes('script.googleusercontent.com')) {
    return;
  }
  if (event.request.method !== 'GET') return;

  // Network-First dengan timeout 4 detik
  event.respondWith(
    Promise.race([
      fetch(event.request).then(resp => {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        return resp;
      }),
      new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 4000))
    ]).catch(() => caches.match(event.request))
  );
});
