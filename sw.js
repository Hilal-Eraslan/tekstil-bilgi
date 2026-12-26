// İnternetsiz çalışma ve otomatik güncelleme.
// Uygulama telefondaki kopyadan hemen açılır; arkada GitHub'a bakılır. Değişen ya da yeni eklenen dosya varsa
// hepsi birden indirilir, eksiksiz indiyse hepsi birden değiştirilir (yarısı eski yarısı yeni kalmaz), sonra uygulamaya haber verilir.
const AD = 'tekstil-bilgi-2';
const BILGI = ['index.html', 'cizimler.js', 'cizimler-orme.js', 'elyaf.js', 'iplik.js', 'orme.js', 'boyahane.js'];
const SABIT = ['manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  'yazi-b.woff2', 'yazi-b-tr.woff2', 'yazi-c.woff2', 'yazi-c-tr.woff2'];
const adres = y => new URL(y, location.href).href;

// taze verilirse aradaki bekletilmiş kopyalar atlanır, dosya doğrudan GitHub'dan gelir
async function indir(y, taze) {
  const r = await fetch(adres(y) + (taze ? '?t=' + taze : ''), { cache: taze ? 'no-store' : 'no-cache' });
  // Henüz eklenmemiş bölüm dosyası (ör. iplik.js): boş kabul et, eklendiği gün kendiliğinden gelsin
  if (r.status === 404 && y.endsWith('.js')) return { y, tur: 'text/javascript', veri: '' };
  if (!r.ok) throw new Error(y + ' ' + r.status);
  return { y, tur: r.headers.get('Content-Type') || '', veri: /\.(js|html)$/.test(y) ? await r.text() : await r.blob() };
}
const yaz = (c, d) => Promise.all([d.y, ...(d.y === 'index.html' ? ['./'] : [])].map(y => c.put(adres(y), new Response(d.veri, { headers: { 'Content-Type': d.tur } }))));
const kayitli = async (c, y) => { const r = await c.match(adres(y)); return r ? r.text() : null; };

// Bütün bilgi dosyalarını birlikte alır; biri bile inmezse hiçbirine dokunmaz. Değişiklik olduysa true döner.
async function hepsiniAl(c) {
  const t = Date.now(), ana = await indir('index.html', t);
  const js = [...ana.veri.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  const yeni = [ana, ...await Promise.all([...new Set([...js, ...BILGI.slice(1)])].map(y => indir(y, t)))];
  const fark = []; for (const d of yeni) if (await kayitli(c, d.y) !== d.veri) fark.push(d);
  await Promise.all(fark.map(d => yaz(c, d)));
  return fark.length > 0;
}
const haberVer = async () => { for (const s of await self.clients.matchAll({ includeUncontrolled: true })) s.postMessage('yeni-surum'); };

let suren = null;
const denetle = zorla => suren || (suren = (async () => {
  const c = await caches.open(AD);
  const degisti = zorla || (await Promise.all(BILGI.map(async y => (await indir(y)).veri !== await kayitli(c, y)))).some(Boolean);
  if (degisti && await hepsiniAl(c) || zorla) await haberVer();
})().finally(() => { suren = null; }));

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(AD);
  await Promise.all([hepsiniAl(c), ...SABIT.map(async y => yaz(c, await indir(y)))]);
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const eski = (await caches.keys()).filter(k => k.startsWith('tekstil-bilgi') && k !== AD);
  await self.clients.claim();
  await Promise.all(eski.map(k => caches.delete(k)));
  // İlk sürümlerden geçiş: açık sayfa eski dosyalarla kalmasın, bir kez yeniden açılsın
  if (eski.length) for (const s of await self.clients.matchAll({ type: 'window' })) await s.navigate(s.url).catch(haberVer);
})()));
self.addEventListener('message', e => {
  if (e.data === 'denetle' || e.data === 'onar') e.waitUntil(denetle(e.data === 'onar').catch(() => { }));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.waitUntil(denetle().catch(() => { }));
  e.respondWith(caches.open(AD).then(c => c.match(e.request, { ignoreSearch: true })).then(k => k || fetch(e.request)));
});
