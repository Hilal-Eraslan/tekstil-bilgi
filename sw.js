// İnternetsiz çalışma ve otomatik güncelleme.
// Uygulama telefondaki kopyadan hemen açılır; arkada GitHub'daki dosyalara bakılır,
// değişen ya da yeni eklenen dosya varsa indirilir ve uygulamaya haber verilir.
const AD = 'tekstil-bilgi';
const DOSYALAR = ['./', './index.html', './elyaf.js', './iplik.js', './orme.js', './boyahane.js', './cizimler.js', './cizimler-orme.js', './manifest.json',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  './yazi-a.woff2', './yazi-a-tr.woff2', './yazi-b.woff2', './yazi-b-tr.woff2', './yazi-c.woff2', './yazi-c-tr.woff2'];
const METIN = /\.(js|html)$|\/$/;

let bekleyen;
const haberVer = () => new Promise(ok => {
  clearTimeout(bekleyen);
  bekleyen = setTimeout(async () => { for (const c of await self.clients.matchAll()) c.postMessage('yeni-surum'); ok(); }, 1200);
  setTimeout(ok, 1500);
});

// Dosyanın son hâlini indirir, önbelleğe koyar; içerik değiştiyse haber verir.
async function guncelle(adres) {
  const u = new URL(adres, location.href); u.search = ''; u.hash = '';
  const c = await caches.open(AD), eski = await c.match(u.href);
  let y = await fetch(u.href, { cache: 'no-cache' });
  // Henüz eklenmemiş bölüm dosyası (ör. iplik.js): boş kabul et, eklendiği gün kendiliğinden gelsin
  if (y.status === 404 && u.pathname.endsWith('.js')) y = new Response('', { headers: { 'Content-Type': 'text/javascript' } });
  if (!y.ok) return y;
  const degisti = eski && METIN.test(u.pathname) && (await eski.text()) !== (await y.clone().text());
  await c.put(u.href, y.clone());
  if (degisti) await haberVer();
  return y;
}

self.addEventListener('install', e => e.waitUntil(Promise.all(DOSYALAR.map(guncelle)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('message', e => { if (e.data === 'denetle') e.waitUntil(Promise.allSettled(DOSYALAR.filter(d => METIN.test(d)).map(guncelle))); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const ag = guncelle(e.request.url);
  e.waitUntil(ag.catch(() => { }));
  e.respondWith(caches.open(AD).then(c => c.match(e.request, { ignoreSearch: true })).then(eski => eski || ag));
});
