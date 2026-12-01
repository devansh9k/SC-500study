const CACHE = "sc500-portrait-1800-1";
const ASSETS = ["/SC-500study/","/SC-500study/404.html","/SC-500study/_next/static/4ZASSVLaZJ0haHxmkx_fa/_buildManifest.js","/SC-500study/_next/static/4ZASSVLaZJ0haHxmkx_fa/_ssgManifest.js","/SC-500study/_next/static/chunks/255-15b9cc804e0d9c7d.js","/SC-500study/_next/static/chunks/4bd1b696-c023c6e3521b1417.js","/SC-500study/_next/static/chunks/551-879bd536f5edbb68.js","/SC-500study/_next/static/chunks/app/_not-found/page-0357b734ffacd415.js","/SC-500study/_next/static/chunks/app/layout-3e689753793b9f4c.js","/SC-500study/_next/static/chunks/app/page-dc8520b5c724e554.js","/SC-500study/_next/static/chunks/framework-acd67e14855de5a2.js","/SC-500study/_next/static/chunks/main-304d3bdb216e1c53.js","/SC-500study/_next/static/chunks/main-app-bd5003808befa30d.js","/SC-500study/_next/static/chunks/pages/_app-7d307437aca18ad4.js","/SC-500study/_next/static/chunks/pages/_error-cb2a52f75f2162e2.js","/SC-500study/_next/static/chunks/polyfills-42372ed130431b0a.js","/SC-500study/_next/static/chunks/webpack-e38dc8446a949efe.js","/SC-500study/_next/static/css/61bbf8a3e6250868.css","/SC-500study/_next/static/media/084282eba306c257-s.woff2","/SC-500study/_next/static/media/0c7826ffb3acea36-s.woff2","/SC-500study/_next/static/media/1aed755f2a5e779d-s.woff2","/SC-500study/_next/static/media/1e377d93cbdd6b44-s.woff2","/SC-500study/_next/static/media/2603157fa2fb7012-s.woff2","/SC-500study/_next/static/media/3b858e8234e422f4-s.woff2","/SC-500study/_next/static/media/45d262064560f5fa-s.p.woff2","/SC-500study/_next/static/media/692df4da22e71021-s.p.woff2","/SC-500study/_next/static/media/6cca48c3e4e6ef07-s.woff2","/SC-500study/_next/static/media/8f69b66743ebadf3-s.woff2","/SC-500study/_next/static/media/b6a6f0b43d027304-s.woff2","/SC-500study/_next/static/media/ec1d0aa2d2fbc083-s.woff2","/SC-500study/_next/static/media/f1dd23950e6cd390-s.woff2","/SC-500study/_next/static/media/f627625e85285513-s.woff2","/SC-500study/apple-touch-icon.png","/SC-500study/favicon.ico","/SC-500study/icon-192.png","/SC-500study/icon-512.png","/SC-500study/index.html","/SC-500study/index.txt","/SC-500study/manifest.webmanifest","/SC-500study/portrait.css"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) return hit;
      return fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match("/SC-500study/index.html"));
    }),
  );
});
