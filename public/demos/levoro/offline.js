const prefix = 'levoro-order:' + self.registration.scope
const version = prefix + '8'
const files = [
  'booking.js', 'static/vendor/symbols/outlined.css', 'static/vendor/symbols/material-symbols-outlined.woff2',
  'calculator.html', 'step1.html', 'step2.html', 'step3.html', 'step4.html', 'step5.html',
  'confirm.html', 'addresses.js', 'routes.js', 'demo.js', 'static/LevoroLogo.png',
  ...['calculator', 'confirm', 'step1', 'main', 'variables', 'base', 'layout', 'components', 'driver']
    .map(name => 'static/css/' + name + '.css'),
  ...['flatpickr.min.css', 'flatpickr.min.js', 'fi.js', 'leaflet.css', 'leaflet.js']
    .map(name => 'static/vendor/' + name),
]
const urls = new Set(files.map(file => new URL(file, self.registration.scope).href))

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version)
    .then(cache => cache.addAll(files.map(file => new Request(file, { cache: 'reload' }))))
    .then(() => self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || !urls.has(request.url)) return
  event.respondWith((async () => {
    const cache = await caches.open(version)
    if (request.url.endsWith('/addresses.js')) {
      const local = await cache.match(request, { ignoreVary: true })
      if (local) return local
    }
    try {
      const response = await fetch(request, { cache: 'no-cache' })
      if (response.ok) await cache.put(request, response.clone())
      return response
    } catch {
      return await cache.match(request, { ignoreVary: true }) || Response.error()
    }
  })())
})
