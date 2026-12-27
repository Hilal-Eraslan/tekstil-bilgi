# Tekstil Bilgi

Telefonda (Android ve iPhone) çalışan tekstil bilgi uygulaması: https://hilal-eraslan.github.io/tekstil-bilgi/

Sekmeler: **Elyaf, İplik, Örme, Boyahane, Kalite, Hesap, Giysi**. Bilgiler kitap kitap değil konu konu durur. Her konu sıralı adımlardan oluşan bir haritayla açılır. Adımda önce kitaplardan aynen alınmış **Kısaca** bölümü, altında dokununca açılan ayrıntılar durur; her ayrıntıda kaynağı ile sayfası yazar. Okunan adımlar işaretlenir ve yalnız o telefonda saklanır.
İçerik şifrelidir: adresi açan kişi şifreyi yazmadan yazıları ve görselleri göremez. Şifre her telefonda bir kez yazılır, sonra internet olmadan da açılır.

## Telefona ekleme
- **iPhone:** Adresi Safari'de aç > Paylaş > **Ana Ekrana Ekle**
- **Android:** Adresi Chrome'da aç > ⋮ > **Ana ekrana ekle**

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Uygulamanın kendisi: ekranlar, arama, karşılaştırma, şifre ekranı |
| `icerik-*.bin` | Bütün bilgiler (şifreli, AES-GCM; anahtar şifreden PBKDF2 ile üretilir) |
| `gorsel/*.bin` | Görseller (şifreli) |
| `sw.js` | İnternetsiz çalışma ve otomatik güncelleme |
| `arac/paketle.mjs` | İçeriği şifreleyen ve geri açan araç |
| `manifest.json`, `icon-*.png`, `apple-touch-icon.png`, `yazi-*.woff2` | Ana ekran simgesi, adı ve yazı tipi |

## İçeriği güncelleme
```
node arac/paketle.mjs ac . /tmp/ic sifre.txt        # icerik.json ve gorsel/ açılır
node arac/paketle.mjs kapat /tmp/ic . sifre.txt     # değişiklikten sonra yeniden şifrelenir, index.html kendiliğinden güncellenir
```
`sifre.txt` depoya konmaz. Yeni sürüm telefona kendiliğinden gelir (GitHub'ın yayına alması birkaç dakika sürebilir).
