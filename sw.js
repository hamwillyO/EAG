// Service worker : met toute l'application en cache pour un usage hors-ligne.
const CACHE = 'eag-a2-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/data-facile.js',
  './js/data-moyen.js',
  './js/data-difficile.js',
  './js/abstrait.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  "./img/abstrait/s1q1.png",
  "./img/abstrait/s1q10.png",
  "./img/abstrait/s1q11.png",
  "./img/abstrait/s1q12.png",
  "./img/abstrait/s1q13.png",
  "./img/abstrait/s1q14.png",
  "./img/abstrait/s1q15.png",
  "./img/abstrait/s1q16.png",
  "./img/abstrait/s1q17.png",
  "./img/abstrait/s1q18.png",
  "./img/abstrait/s1q2.png",
  "./img/abstrait/s1q3.png",
  "./img/abstrait/s1q4.png",
  "./img/abstrait/s1q5.png",
  "./img/abstrait/s1q6.png",
  "./img/abstrait/s1q7.png",
  "./img/abstrait/s1q8.png",
  "./img/abstrait/s1q9.png",
  "./img/abstrait/s2q1.png",
  "./img/abstrait/s2q10.png",
  "./img/abstrait/s2q11.png",
  "./img/abstrait/s2q12.png",
  "./img/abstrait/s2q13.png",
  "./img/abstrait/s2q14.png",
  "./img/abstrait/s2q15.png",
  "./img/abstrait/s2q16.png",
  "./img/abstrait/s2q17.png",
  "./img/abstrait/s2q18.png",
  "./img/abstrait/s2q2.png",
  "./img/abstrait/s2q3.png",
  "./img/abstrait/s2q4.png",
  "./img/abstrait/s2q5.png",
  "./img/abstrait/s2q6.png",
  "./img/abstrait/s2q7.png",
  "./img/abstrait/s2q8.png",
  "./img/abstrait/s2q9.png",
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (pour recevoir les mises à jour), cache si hors-ligne.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
