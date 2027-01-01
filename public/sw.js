const CACHE_NAME = "clear-ledger-v1";
const STATIC_CACHE = "clear-ledger-static-v1";
const CORE_ASSETS = [
  "/manifest.webmanifest",
  "/icon-192.png",
  "/icon-512.png",
  "/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE_NAME && k !== STATIC_CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  if (request.cache === "only-if-cached" && request.mode !== "same-origin") return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (url.origin !== self.location.origin) return;
  if (
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/monitor") ||
    url.pathname.startsWith("/admin")
  ) {
    return;
  }

  // Static immutable build chunks & brand assets: stale-while-revalidate
  if (
    url.pathname.startsWith("/_next/static/") ||
    /\.(?:png|jpg|jpeg|webp|svg|ico|woff2?)$/i.test(url.pathname)
  ) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((res) => {
            if (res && res.ok && res.type === "basic") {
              cache.put(request, res.clone()).catch(() => {});
            }
            return res;
          })
          .catch(() => cached || new Response("", { status: 504, statusText: "Offline" }));
        return cached || networkPromise;
      }),
    );
    return;
  }

  // HTML page navigations (books, chapters, hall): network-first with offline fallback
  if (
    request.mode === "navigate" ||
    (request.headers.get("accept") || "").includes("text/html")
  ) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok && res.type === "basic" && !res.redirected) {
            const copy = res.clone();
            caches
              .open(CACHE_NAME)
              .then((cache) => cache.put(request, copy))
              .catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          const cached = await cache.match(request);
          if (cached) return cached;
          const localeMatch = url.pathname.match(/^\/(zh|en|ja|ko)(?:\/|$)/);
          if (localeMatch) {
            const hallCached = await cache.match(`/${localeMatch[1]}`);
            if (hallCached) return hallCached;
          }
          return new Response(
            "<!doctype html><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Offline</title><body style='font-family:system-ui;padding:32px;max-width:480px;margin:auto;line-height:1.6'><h2>当前处于离线状态</h2><p>此前打开过的书目与章节已自动缓存，请返回已读页面或联网后重试。</p></body>",
            { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } },
          );
        }),
    );
  }
});
