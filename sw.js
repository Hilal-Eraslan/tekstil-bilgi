// İnternetsiz çalışma ve otomatik güncelleme.
// Uygulama telefondaki kopyadan hemen açılır; arkada GitHub'a bakılır. Yeni sürüm varsa sayfa ve şifreli bilgi dosyası
// birlikte indirilir, ikisi de eksiksiz indiyse birlikte değiştirilir (yarısı eski yarısı yeni kalmaz), sonra uygulamaya haber verilir.
const AD = 'tekstil-bilgi-3';
const GORSEL_AD = 'tekstil-gorsel-2'; // görsellerin adı içeriğiyle değişir, inen bir daha indirilmez
const SABIT = ['manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'yazi-b.woff2', 'yazi-b-tr.woff2'];
const adres = y => new URL(y, location.href).href;
const icerikAdi = html => /<meta name="icerik" content="([^"]+)">/.exec(html)?.[1];
const al = async (y, taze) => { const r = await fetch(adres(y) + (taze ? '?t=' + Date.now() : ''), { cache: taze ? 'no-store' : 'default' }); if (!r.ok) throw new Error(y + ' ' + r.status); return r; };
const htmlYaz = (c, t) => Promise.all(['index.html', './'].map(y => c.put(adres(y), new Response(t, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }))));

// Sayfa değiştiyse yeni bilgi dosyasıyla birlikte alır. Biri bile inmezse hiçbirine dokunmaz. Değişiklik olduysa true döner.
async function yenile(c) {
  const t = await (await al('index.html', true)).text(), eski = await c.match(adres('index.html')), ad = icerikAdi(t);
  if (!ad) throw new Error('icerik adı yok');
  if (eski && await eski.text() === t && await c.match(adres(ad))) return false;
  if (!await c.match(adres(ad))) await c.put(adres(ad), await al(ad));
  await htmlYaz(c, t);
  for (const r of await c.keys()) if (/\/icerik-[^/]*\.bin$/.test(r.url) && r.url !== adres(ad)) await c.delete(r);
  return true;
}
// Eksik görselleri dörder dörder indirir (yarıda kalırsa sonraki açılışta kaldığı yerden sürer), artık kullanılmayanı siler
let gorselSuren = null;
const gorselleriTamamla = () => gorselSuren || (gorselSuren = (async () => {
  const b = await caches.open(AD), h = await b.match(adres('index.html')); if (!h) return;
  const r = await b.match(adres(icerikAdi(await h.text()))); if (!r) return;
  const v = await r.arrayBuffer(), n = new DataView(v).getUint32(0, true), bas = JSON.parse(new TextDecoder().decode(new Uint8Array(v, 4, n)));
  const c = await caches.open(GORSEL_AD), liste = new Set(bas.gorsel.map(f => adres('gorsel/' + f + '.bin'))), var_ = new Set((await c.keys()).map(r => r.url));
  for (const u of var_) if (!liste.has(u)) await c.delete(u);
  const eksik = [...liste].filter(u => !var_.has(u));
  await Promise.all([0, 1, 2, 3].map(async () => { for (let u; (u = eksik.shift());) { const r = await fetch(u); if (r.ok) await c.put(u, r); } }));
})().finally(() => { gorselSuren = null; }));

let suren = null;
const denetle = () => suren || (suren = (async () => {
  if (await yenile(await caches.open(AD))) for (const s of await self.clients.matchAll({ includeUncontrolled: true })) s.postMessage('yeni-surum');
})().finally(() => { suren = null; }));
const bakim = () => denetle().catch(() => { }).then(gorselleriTamamla).catch(() => { });

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(AD);
  await Promise.all([yenile(c), ...SABIT.map(async y => c.put(adres(y), await al(y)))]);
  await self.skipWaiting();
})()));
// Önceki sürümlerden geçiş: açık duran sayfa eskiyse bir kez yeniden açılır; yeni sayfa "kim" sorusuna cevap verir, ona dokunulmaz
const yeniMi = s => new Promise(ok => { const k = new MessageChannel(); k.port1.onmessage = () => ok(true); setTimeout(ok, 1500, false); s.postMessage('kim', [k.port2]); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  const eski = (await caches.keys()).filter(k => /^tekstil-(bilgi|gorsel)/.test(k) && k !== AD && k !== GORSEL_AD);
  await self.clients.claim();
  await Promise.all(eski.map(k => caches.delete(k)));
  if (eski.length) for (const s of await self.clients.matchAll({ type: 'window' })) if (!await yeniMi(s)) await s.navigate(s.url).catch(() => { });
})()));
self.addEventListener('message', e => { if (e.data === 'denetle') e.waitUntil(bakim()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/gorsel/')) return e.respondWith((async () => {
    const c = await caches.open(GORSEL_AD), k = await c.match(e.request); if (k) return k;
    const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(e.request.url, r.clone())); return r;
  })());
  if (e.request.mode === 'navigate') e.waitUntil(bakim());
  e.respondWith(caches.open(AD).then(c => c.match(e.request, { ignoreSearch: true })).then(k => k || fetch(e.request)));
});
