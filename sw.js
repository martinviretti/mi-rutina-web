const scope = new URL(self.registration.scope)
const name = 'mr-static-v2:' + scope.pathname
self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (event) => {
  const u = new URL(event.request.url)
  if (
    event.request.method !== 'GET' ||
    u.origin !== scope.origin ||
    !u.pathname.startsWith(scope.pathname)
  )
    return
  const path = u.pathname.slice(scope.pathname.length)
  if (!/^(assets\/[^/]+\.(css|js)|barra\.webp|fuerza\.webp|inter\.woff2|mark\.svg)$/.test(path)) return
  event.respondWith(
    caches.open(name).then(async (cache) => {
      const old = await cache.match(event.request)
      if (old) return old
      const response = await fetch(event.request)
      if (response.ok) await cache.put(event.request, response.clone())
      return response
    }),
  )
})
