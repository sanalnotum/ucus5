# Görevimiz: Uçuş Simülatörü (5. Sınıf 2. Dönem 2. Yazılı PWA)

**Hazırlayan:** Yıldıray Hoca — Yıldıray Hoca'nın Matematik Stüdyosu

## GitHub Pages Kurulumu
1. Bu klasördeki tüm dosyaları GitHub deponuzun ana dizinine (veya bir alt klasöre) yükleyin.
2. GitHub deposunda **Settings → Pages** bölümünden **Deploy from a branch (`main` / `root`)** seçeneğini etkinleştirin.
3. Oluşan bağlantıyı iPad veya iPhone'da **Safari** ile açın.
4. **Paylaş → Ana Ekrana Ekle** adımıyla uygulamayı yükleyin. İlk açılıştan sonra **tamamen internetsiz (offline)** çalışır.

## Dosya Yapısı
- `index.html`: Ana uygulama, açılış kılavuzu, Hangar, Akademi, Tam Ekran Kokpit ve Pilot Arşivi.
- `style.css`: iPad yatay ve iPhone dikey/yatay ekranlara tam uyumlu modern havacılık arayüzü.
- `data-5sinif.js`: 4 uçak, 4 harita, 4 görev tipi, 7 kazanım için tam konu anlatımı, SVG şekiller, kurallar, formüller, notlar ve 35 yazılı sorusu.
- `audio.js`: Gerçekçi jet türbini, pervaneli motor, kokpit tıklama, radar kilidi, füze, patlama, yakıt ve alarm sesleri (Web Audio API — sıfır dış dosya).
- `sim.js`: Yüksek grafikli 60fps HTML5 Canvas uçuş motoru (arazi, deniz dalgaları, bulut gölgeleri, pist ışıkları, detaylı uçaklar, partiküller, radar ve dokunmatik joystick).
- `app.js`: Ekran geçişleri, soru-cevap döngüsü, yakıt ikmali, puanlama ve JSON destekli arşiv yönetimi.
- `manifest.json`, `sw.js`, `logo.png`, `icon-192.png`: Çevrimdışı PWA altyapısı ve uygulama ikonları.
