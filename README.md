# Tekstil Bilgi

Telefonda (Android ve iPhone) çalışan tekstil bilgi uygulaması. Sekmeler: **Elyaf, İplik, Örme, Boyahane**.
Şu an Elyaf sekmesi dolu (12 konu). İnternet olmadan da açılır.

## GitHub'a yükleme
1. github.com'da sağ üstten **+ > New repository**. Ad: `tekstil-bilgi`, **Public**, **Create repository**.
2. Açılan sayfada **uploading an existing file** bağlantısına tıkla.
3. Zip'ten çıkan **bütün dosyaları** (klasörü değil, içindekileri) sürükleyip bırak, **Commit changes**.
4. **Settings > Pages** > Branch: `main`, klasör `/ (root)` > **Save**.
5. 1-2 dakika sonra adres hazır: `https://KULLANICI-ADIN.github.io/tekstil-bilgi/`

## Telefona ekleme
- **iPhone:** Adresi Safari'de aç > Paylaş > **Ana Ekrana Ekle**
- **Android:** Adresi Chrome'da aç > ⋮ > **Ana ekrana ekle**

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Uygulamanın kendisi: ekranlar, arama, karşılaştırma |
| `elyaf.js` | Elyaf sekmesinin bütün bilgileri |
| `cizimler.js` | Bütün çizimler (kodla çizilir, resim dosyası yok) |
| `sw.js` | İnternetsiz çalışma ve "Yeni sürüm hazır" uyarısı |
| `manifest.json`, `icon-*.png`, `apple-touch-icon.png` | Ana ekran simgesi ve adı |
| `yazi-*.woff2` | Yazı tipleri |

## Bilgi değiştirme
`elyaf.js` içinde ilgili cümleyi bul, düzelt, kaydet. Telefonda uygulamayı açınca "Yeni sürüm hazır" uyarısı çıkar, **Yenile**'ye dokun.
