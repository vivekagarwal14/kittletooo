// Lets Kittletooo open without internet once it has been visited at its web address, and brings in a new
// version by itself. It asks the network first, so an update shows as soon as there is one, and falls back on
// what it kept when there is no connection. It only looks after the app's own files.
const KEPT = 'kittletooo-v1'

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()))

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  event.respondWith(
    fetch(request)
      .then((answer) => {
        if (answer.ok) {
          const copy = answer.clone()
          caches.open(KEPT).then((kept) => kept.put(request, copy))
        }
        return answer
      })
      .catch(() => caches.match(request).then((kept) => kept || caches.match('./'))),
  )
})
