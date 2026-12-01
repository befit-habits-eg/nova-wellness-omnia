// Nova Wellness Omnia - offline shell cache and asset name mapping
var CACHE = 'nova-wellness-v1';
var SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './2-index-BhfxFJA1.js', './3-index-BI6B8SaS.css'];
var PREFIX = {
  'c1-OrZUyzw5.jpg': '4-c1-OrZUyzw5.jpg',
  'c2-BGcvj9bY.jpg': '5-c2-BGcvj9bY.jpg',
  'c3-CmxFR_7K.jpg': '6-c3-CmxFR_7K.jpg',
  'c4-DQBZZeGu.jpg': '7-c4-DQBZZeGu.jpg',
  'c5-C8C3QNDU.jpg': '8-c5-C8C3QNDU.jpg',
  'c6-SnQonqbk.jpg': '9-c6-SnQonqbk.jpg',
  'c7-C_geYMYv.jpg': '10-c7-C_geYMYv.jpg',
  'lotus-pzcu24bv.png': '11-lotus-pzcu24bv.png',
  'portrait-CBY4uQpK.jpg': '12-portrait-CBY4uQpK.jpg',
  'index-C9wtUwE9.js': '2-index-BhfxFJA1.js',
  'index-BI6B8SaS.css': '3-index-BI6B8SaS.css'
};
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var u = new URL(e.request.url);
  if (u.origin !== self.location.origin) return;
  var base = u.pathname.split('/').pop();
  var mapped = PREFIX[base];
  var url = mapped ? u.pathname.slice(0, u.pathname.length - base.length) + mapped : e.request.url;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(url).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function () { return caches.match('./index.html'); });
    })
  );
});
