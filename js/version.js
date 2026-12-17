/*
 * BlokFlüt version. Bump it with every release: the service worker caches the app under this value,
 * so installed copies fetch the new files (and update themselves) only when it changes.
 */
(function (root) {
  'use strict';
  (root.BF = root.BF || {}).VERSION = '1.20.0';
})(typeof self !== 'undefined' ? self : globalThis);
