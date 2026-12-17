/* CodePreview — mini static server for the preview.
   Serves the loaded project's files (written into the 'cp-v1' cache by the page)
   at the synthetic /p/v1/... paths — the browser resolves relative paths natively.
   English is the original; the 404 page follows Accept-Language for pt-BR. */
const CACHE = 'cp-v1';
const NOT_FOUND = {
  en: `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>body{background:#100e0a;color:#f2e8d5;font-family:ui-monospace,Menlo,Consolas,monospace;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center}p{color:#9a8b72;max-width:420px;padding:24px;line-height:1.65}</style></head><body><p>🫥 this file isn't in the loaded project — it was cleared or wasn't part of the folder.<br><br>Go back to CodePreview and load it again 😉</p></body></html>`,
  'pt-BR': `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><style>body{background:#100e0a;color:#f2e8d5;font-family:ui-monospace,Menlo,Consolas,monospace;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center}p{color:#9a8b72;max-width:420px;padding:24px;line-height:1.65}</style></head><body><p>🫥 esse arquivo não está no projeto carregado — ele foi limpo ou não fez parte da pasta.<br><br>Volta no CodePreview e carrega de novo 😉</p></body></html>`,
};
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (!u.pathname.includes('/p/v1/')) return; // preview only
  const pt = /^pt\b/i.test(e.request.headers.get('Accept-Language') || '');
  e.respondWith(
    caches.open(CACHE)
      .then(c => c.match(e.request, { ignoreSearch: true }))
      .then(r => r || new Response(NOT_FOUND[pt ? 'pt-BR' : 'en'],
        { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } }))
  );
});
