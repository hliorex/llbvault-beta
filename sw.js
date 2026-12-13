/* LawVault v8 beta — service worker.
   Stale-while-revalidate for same-origin assets and data; navigation requests try
   the network first and fall back to the cached homepage when offline.
   Cache name is new for the v8 beta so older caches are purged and the
   beta never mixes with the stable release's cache.
   Note: Google Sheet reads (docs.google.com) are cross-origin and are
   never cached here, so Sheet edits show up without a cache purge. */
var CACHE = 'lawvault-v8-beta-3';
var CORE = [
  './',
  './index.html',
  './admin.html',
  './assets/css/style.css',
  './assets/css/admin.css',
  './assets/js/app.js',
  './assets/js/search.js',
  './assets/js/stage.js',
  './assets/js/admin.js',
  './assets/images/logo.svg',
  './assets/images/icon-192.png',
  './assets/images/icon-512.png',
  './assets/img/keyframe-library.webp',
  './assets/img/keyframe-library-sm.webp',
  './assets/img/keyframe-shelves.webp',
  './assets/img/keyframe-shelves-sm.webp',
  './assets/img/keyframe-scales.webp',
  './assets/img/keyframe-scales-sm.webp',
  './assets/img/keyframe-book.webp',
  './assets/img/keyframe-book-sm.webp',
  './data/site-config.json',
  './data/content.json',
  './data/sheets-config.json',
  './manifest.webmanifest',
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
      .catch(function () {})
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match('./index.html');
      })
    );
    return;
  }

  // stale-while-revalidate: serve cache instantly, refresh it in the
  // background so updates land on the next visit instead of never.
  event.respondWith(
    caches.match(req).then(function (hit) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || network;
    })
  );
});
