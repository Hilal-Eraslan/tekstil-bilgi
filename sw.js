// İnternetsiz çalışma: uygulama telefondaki kopyadan hemen açılır,
// arkada GitHub'daki yeni hâli indirilir ve değişmişse "Yeni sürüm hazır" uyarısı çıkar.
const AD = 'tekstil-bilgi';
const DOSYALAR = ['./', './index.html', './elyaf.js', './cizimler.js', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './yazi-a.woff2', './yazi-a-tr.woff2', './yazi-b.woff2', './yazi-b-tr.woff2', './yazi-c.woff2', './yazi-c-tr.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYALAR)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

let bekleyen;
const haberVer = () => { clearTimeout(bekleyen); return new Promise(ok => { bekleyen = setTimeout(async () => { for (const c of await self.clients.matchAll()) c.postMessage('yeni-surum'); ok(); }, 1500); }); };

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const is = (async () => {
    const c = await caches.open(AD), eski = await c.match(e.request, { ignoreSearch: true });
    const kiyas = eski && eski.clone(); // sayfaya verilen kopya okununca biter, karşılaştırma için ayrı kopya
    const ag = fetch(e.request.url, { cache: 'no-cache' }).then(async y => {
      if (!y.ok) return y;
      const metin = /\.(js|html)$|\/$/.test(new URL(e.request.url).pathname);
      const degisti = kiyas && metin && (await kiyas.text()) !== (await y.clone().text());
      await c.put(e.request, y.clone());
      if (degisti) haberVer();
      return y;
    });
    return { eski, ag };
  })();
  e.waitUntil(is.then(x => x.ag).then(() => new Promise(r => setTimeout(r, 1600))).catch(() => { }));
  e.respondWith(is.then(x => x.eski || x.ag));
});
