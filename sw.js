/*
 * eMaths — service worker PWA.
 *
 * Stratégie prudente (avertissement Expo/Workbox sur les SW trop agressifs) :
 *  - rien hors domaine (Supabase, api-emaths…) n'est intercepté ;
 *  - le HTML part toujours au réseau : une mise à jour n'est jamais figée ;
 *  - les assets empreintés (nom haché, inchangeables) vont au cache-first ;
 *  - hors ligne : dernière page mémorisée, sinon écran de repli.
 */
'use strict';

const CACHE_NAME = 'emaths-v1';

const OFFLINE_PAGE =
  '<!doctype html><html lang="fr"><head><meta charset="utf-8">' +
  '<meta name="viewport" content="width=device-width, initial-scale=1">' +
  '<title>eMaths</title></head>' +
  '<body style="margin:0;font-family:Georgia,serif;background:#FBF9F5;color:#111114;display:flex;align-items:center;justify-content:center;min-height:100vh">' +
  '<div style="text-align:center;padding:24px">' +
  '<div style="font-size:44px;font-weight:700;color:#111114">&#8730;x</div>' +
  '<p style="margin-top:16px">Vous êtes hors connexion.<br>Réessayez une fois le réseau retrouvé.</p>' +
  '</div></body></html>';

self.addEventListener('install', (event) => {
  // Pas de précache : le shell est mémorisé à la première visite réussie.
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
      await self.clients.claim();
    })(),
  );
});

/** Assets produits par Metro/Expo : le nom change à chaque build. */
function isImmutableAsset(url) {
  return url.pathname.startsWith('/_expo/') || /\.[0-9a-f]{8,}\.[a-z0-9]+$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // API tierces : réseau direct

  if (isImmutableAsset(url)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      })(),
    );
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(request);
          if (response.ok && !response.redirected) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, response.clone());
          }
          return response;
        } catch {
          const cache = await caches.open(CACHE_NAME);
          const cached = (await cache.match(request)) || (await cache.match('/'));
          if (cached) return cached;
          return new Response(OFFLINE_PAGE, {
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          });
        }
      })(),
    );
  }
});
