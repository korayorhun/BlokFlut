/*
 * Nota Akışı service worker: makes the app installable, lets it run offline and updates it.
 *
 * Every release bumps BF.VERSION in js/version.js. The browser re-checks this file and the scripts it
 * imports on each visit (the page registers it with updateViaCache: 'none'), so a new version is
 * noticed right away: the new worker downloads every file into a fresh cache and waits; the page
 * tells it to take over (see app.js) and old caches are deleted on activation.
 * Files are requested with ?v=<version> so a CDN copy of the previous release can never end up in
 * the new cache.
 */
/* global importScripts */
importScripts('js/version.js');

const VERSION = self.BF.VERSION;
const CACHE = 'blokflut-' + VERSION;
// The instruments' recordings are kept apart from the releases, as they rarely change: each is stored when it is first
// played and stays over updates, until a new edition of them comes (BF.SOUND_EDITION).
const SOUNDS = 'blokflut-ses-' + self.BF.SOUND_EDITION;
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/app.css',
  'vendor/abcjs-basic-min.js',
  'js/version.js',
  'js/notes.js',
  'js/recorder.js',
  'js/instruments.js',
  'js/voices.js',
  'js/audio.js',
  'js/engrave.js',
  'js/score.js',
  'js/player.js',
  'js/flow.js',
  'js/fingers.js',
  'js/keyboard.js',
  'js/fretboard.js',
  'js/valves.js',
  'js/ocarina.js',
  'js/importers.js',
  'js/pitch.js',
  'js/video.js',
  'js/app.js',
  'songs/library.js',
  'songs/lessons.js',
  'songs/soprano.js',
  'songs/piano.js',
  'songs/guitar.js',
  'songs/mandolin.js',
  'songs/trumpet.js',
  'songs/baritone.js',
  'songs/ocarina.js',
  'img/icon.svg',
  'img/icon-180.png',
  'img/icon-192.png',
  'img/icon-512.png',
  'img/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(ASSETS.map(async (path) => {
      const url = new URL(path, self.registration.scope);
      url.searchParams.set('v', VERSION);
      const res = await fetch(url, { cache: 'reload' });
      if (!res.ok) throw new Error(path + ': ' + res.status);
      await cache.put(new URL(path, self.registration.scope).href, res);
    }));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('blokflut-') && key !== CACHE && key !== SOUNDS) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

async function sound(req) {
  const cache = await caches.open(SOUNDS);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  // A full disk must not cost the note: it is played from the network then.
  if (res.status === 200) { try { await cache.put(req, res.clone()); } catch (e) { /* not kept */ } }
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\/audio\/.+\.mp3$/.test(url.pathname)) {
    event.respondWith(sound(req));
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      return await fetch(req);
    } catch (err) {
      if (req.mode === 'navigate') {
        const page = await cache.match(new URL('./', self.registration.scope).href);
        if (page) return page;
      }
      throw err;
    }
  })());
});
