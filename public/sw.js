const CACHE_NAME = 'studyhub-v1';
const urlsTocache = ['/' '/manifest.json'];
self.addEventListener('install', (event) => {
   event.waituntil(
      cache.open(CACHE_NAME).then((cache) => cache.addAll(urlIsToCache))
   );
});