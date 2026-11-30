// Minimal service worker: makes the app installable and shows an offline notice.
// It deliberately caches nothing, so balances and transactions are never served stale.
const OFFLINE_HTML = `<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Judtang</title><style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;padding:24px;text-align:center;color:#171717}button{margin-top:16px;padding:10px 20px;border-radius:8px;border:1px solid #d4d4d4;background:#fff;font-size:16px}</style></head><body><div><h1 style="font-size:20px">ไม่มีการเชื่อมต่ออินเทอร์เน็ต</h1><p>You are offline. Please reconnect and try again.</p><button onclick="location.reload()">ลองใหม่ / Retry</button></div></body></html>`;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return; // let the browser handle everything else
  event.respondWith(
    fetch(event.request).catch(
      () => new Response(OFFLINE_HTML, { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } }),
    ),
  );
});
