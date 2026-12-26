// İçeriği şifreler ya da açar.
//   node paketle.mjs kapat <kaynak: icerik.json + gorsel/> <uygulama klasörü> <şifre dosyası>
//   node paketle.mjs ac <uygulama klasörü> <hedef klasör> <şifre dosyası>
import fs from 'node:fs'; import path from 'node:path'; import { webcrypto as W, createHash } from 'node:crypto';
const [, , is, A, B, SF] = process.argv, sub = W.subtle, TUR = 600000;
const sade = t => t.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[^a-z0-9]/g, '');
const sifre = sade(fs.readFileSync(SF, 'utf8'));
const anahtar = async tuz => { const m = await sub.importKey('raw', new TextEncoder().encode(sifre), 'PBKDF2', false, ['deriveBits']); return Buffer.from(await sub.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: tuz, iterations: TUR }, m, 256)); };
const ozet = (b, n) => createHash('sha256').update(b).digest('hex').slice(0, n);
const basOku = p => { const n = p.readUInt32LE(0); return [JSON.parse(p.subarray(4, 4 + n)), p.subarray(4 + n)]; };
if (is === 'kapat') {
  // Tuz mevcut paketten alınır; böylece telefonda saklı anahtar geçerli kalır, şifre yeniden sorulmaz
  const eskiP = fs.readdirSync(B).find(f => /^icerik-.*\.bin$/.test(f)), tuz = eskiP ? Buffer.from(basOku(fs.readFileSync(path.join(B, eskiP)))[0].tuz, 'base64') : Buffer.from(W.getRandomValues(new Uint8Array(16))), ham = await anahtar(tuz), k = await sub.importKey('raw', ham, 'AES-GCM', false, ['encrypt']);
  // Aynı dosya hep aynı sonucu versin (telefona yeniden inmesin) diye IV içerikten, gizli anahtarla üretilir
  const hk = await sub.importKey('raw', Buffer.from(createHash('sha256').update(Buffer.concat([ham, Buffer.from('iv')])).digest()), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const kilitle = async v => { const iv = Buffer.from(await sub.sign('HMAC', hk, v)).subarray(0, 12); return Buffer.concat([iv, Buffer.from(await sub.encrypt({ name: 'AES-GCM', iv }, k, v))]); };
  const V = JSON.parse(fs.readFileSync(path.join(A, 'icerik.json'), 'utf8')), G = path.join(B, 'gorsel'), ad = {}, yeni = new Set;
  fs.mkdirSync(G, { recursive: true });
  for (const f of new Set([...Object.values(V.gorsel.hepsi).map(x => x[0]), ...Object.values(V.gorsel.kucuk)])) { const c = await kilitle(fs.readFileSync(path.join(A, 'gorsel', f))), n = ozet(c, 14); ad[f] = n; yeni.add(n + '.bin'); fs.writeFileSync(path.join(G, n + '.bin'), c); }
  for (const f of fs.readdirSync(G)) if (!yeni.has(f)) fs.rmSync(path.join(G, f));
  for (const x of Object.values(V.gorsel.hepsi)) x[0] = ad[x[0]] ?? x[0]; for (const t in V.gorsel.kucuk) V.gorsel.kucuk[t] = ad[V.gorsel.kucuk[t]];
  const govde = await kilitle(Buffer.from(JSON.stringify(V))), bas = Buffer.from(JSON.stringify({ tuz: tuz.toString('base64'), tur: TUR, gorsel: [...yeni].map(f => f.slice(0, -4)).sort() })), n = Buffer.alloc(4); n.writeUInt32LE(bas.length);
  const son = Buffer.concat([n, bas, govde]), dosya = `icerik-${ozet(son, 12)}.bin`;
  for (const f of fs.readdirSync(B)) if (/^icerik-.*\.bin$/.test(f) && f !== dosya) fs.rmSync(path.join(B, f));
  fs.writeFileSync(path.join(B, dosya), son);
  const hd = path.join(B, 'index.html'), h = fs.readFileSync(hd, 'utf8'); fs.writeFileSync(hd, h.replace(/<meta name="icerik" content="[^"]*">/, `<meta name="icerik" content="${dosya}">`));
  console.log(dosya, son.length >> 10, 'KB', yeni.size, 'görsel');
} else {
  const f = fs.readdirSync(A).find(f => /^icerik-.*\.bin$/.test(f)), [bas, govde] = basOku(fs.readFileSync(path.join(A, f))), k = await sub.importKey('raw', await anahtar(Buffer.from(bas.tuz, 'base64')), 'AES-GCM', false, ['decrypt']);
  const ac = async b => Buffer.from(await sub.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, k, b.subarray(12)));
  fs.mkdirSync(path.join(B, 'gorsel'), { recursive: true }); fs.writeFileSync(path.join(B, 'icerik.json'), await ac(govde));
  for (const n of bas.gorsel) fs.writeFileSync(path.join(B, 'gorsel', n), await ac(fs.readFileSync(path.join(A, 'gorsel', n + '.bin')))); console.log('açıldı', bas.gorsel.length);
}
