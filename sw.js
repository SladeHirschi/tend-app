/* Filled in at build time by the serviceWorker() plugin in vite.config.ts. */
const CACHE = 'tend-' + "my92b5tb"
const FILES = ["./","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png","apple-touch-icon.png","assets/dm-sans-extra-opsz-normal-D26HDvUB.woff2","assets/dm-sans-latin-opsz-normal-C7xC6eAL.woff2","assets/dm-sans-latin-ext-opsz-normal-IwYHqlA3.woff2","assets/index-DJM3P28r.css","assets/index-DSyKnDFz.js","assets/nutrition-DAVmna5K.js","assets/fitness-CYplRLaw.js","assets/wand-sparkles--RUhZOGv.js","assets/SettingsPage-Dhaz77aC.js","assets/chevron-down-Bx8Ft-jS.js","assets/calendar-days-CBh7OWWO.js","assets/Onboarding-wb1XndAY.js","assets/FitnessSetup-C-0vtIkW.js","assets/demo-Bp-S08Di.js","assets/MissionPage-BTLvu4kf.js","assets/MissionFlow-D9d2kiiF.js","assets/Wizard-SpQCF9xQ.js","assets/mission-eNQOUS3s.js","assets/layout-fetched-DzXQirI3.js","assets/drag-measure-CMidM5P9.js","assets/measure-DDI99m0W.js"]

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tend-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  // Pages come from the network first so a new release shows up; built files are hashed, so cache first.
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).catch(() => caches.match('./', { ignoreVary: true })))
    return
  }
  // Module scripts send an Origin header, which would miss the cache on hosts that vary by it.
  e.respondWith(caches.match(request, { ignoreVary: true }).then((hit) => hit || fetch(request)))
})
