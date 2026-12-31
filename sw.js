'use strict';
const CACHE = 'weltkontor-d385481e7f0d';
const FILES = ["./", "icon-192.png", "icon-512.png", "icon-maskable.png", "index.apple-touch-icon.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.html", "index.icon.png", "index.js", "index.pck", "index.png", "index.wasm.bin", "LIZENZEN.txt", "manifest.webmanifest"];

self.addEventListener('install', (event) => {
	event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((name) => new Request(name, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
	event.waitUntil(caches.keys()
		.then((names) => Promise.all(names.filter((name) => name.startsWith('weltkontor-') && name !== CACHE).map((name) => caches.delete(name))))
		.then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
	if (event.request.method !== 'GET') return;
	event.respondWith(caches.open(CACHE).then(async (cache) => await cache.match(event.request, { ignoreSearch: true }) || fetch(event.request)));
});
