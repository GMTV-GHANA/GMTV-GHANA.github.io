const CACHE = 'mango-vision-v2';
const ASSETS = ['./','./index.html','./src/styles.css','./manifest.webmanifest','./public/assets/mango-tv-logo.svg','./public/assets/hero-stage.jpg','./public/assets/production-director.jpg','./public/assets/icon-192.png','./public/assets/icon-512.png'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => { if(event.request.method !== 'GET') return; event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request).then(response => { const copy=response.clone(); caches.open(CACHE).then(cache => cache.put(event.request,copy)); return response; }).catch(() => caches.match('./index.html')))); });
