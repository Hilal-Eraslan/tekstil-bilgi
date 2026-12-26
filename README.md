# Tekstil Bilgi

Telefonda (Android ve iPhone) çalışan tekstil bilgi uygulaması. Sekmeler: **Elyaf, İplik, Örme, Boyahane**.
Şu an Elyaf (12 konu) ve Örme (22 konu) sekmeleri dolu. İnternet olmadan da açılır.
Dolu sekmelerde iki görünüm var: **Akış** (konular, özetleri ve öne çıkan değerleri) ve **Karşılaştırma** (iki üç konu yan yana).
Görsellerin tamamı ELYAF.docx ve Örgü.docx dosyalarındaki görsellerdir; dokununca büyür.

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
| `orme.js` | Örme sekmesinin bütün bilgileri |
| `gorsel/` | Word dosyalarındaki 115 görsel ve listedeki küçük kesitleri |
| `gorseller.js` | Görsellerin listesi ve başlıkları |
| `sw.js` | İnternetsiz çalışma ve otomatik güncelleme |
| `manifest.json`, `icon-*.png`, `apple-touch-icon.png` | Ana ekran simgesi ve adı |
| `yazi-*.woff2` | Yazı tipleri |

## Otomatik güncelleme
Depoya eklenen ya da değiştirilen her bilgi telefona kendiliğinden gelir, uygulamayı silip yeniden eklemek gerekmez.
- Uygulama her açılışta ve arkadan öne her gelişinde GitHub'a bakar, yenilik varsa indirir ve gösterir.
- O sırada bir şey okuyorsan bölmez; "Yeni bilgi eklendi" yazar, uygulamadan çıkınca kendiliğinden yenilenir.
- GitHub'ın yayına alması birkaç dakika sürebilir (en çok 10 dakika kadar).
- Yeni bölüm: `iplik.js`, `orme.js` veya `boyahane.js` yüklenince o sekme kendiliğinden dolar.
