/*
 * Nota Akışı version. Bump it with every release: the service worker caches the app under this value,
 * so installed copies fetch the new files (and update themselves) only when it changes.
 */
(function (root) {
  'use strict';
  (root.BF = root.BF || {}).VERSION = '1.39.0';
  // The edition of the instruments' recordings (audio/), which are cached apart from the app: raise it when they change.
  root.BF.SOUND_EDITION = 1;
})(typeof self !== 'undefined' ? self : globalThis);
