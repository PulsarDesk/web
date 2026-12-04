# Kurulum

Pulsar'ı [pulsardesk.com/download](/download) adresinden indir. Sayfa sistemine uygun dosyayı seçer. Her dosya [GitHub](https://github.com/PulsarDesk/pulsar-desktop/releases/latest) üzerinde de var.

## Windows

`Pulsar-Setup_…_x64.exe` dosyasını çalıştır (ARM dizüstünde `_arm64.exe`). Kurulum programı kumanda sürücülerini de ekler.

> [!WARNING]
> Kurulum programı henüz imzalı değil. SmartScreen çıkarsa **Ek bilgi → Yine de çalıştır**'a tıkla.

## macOS

`.dmg` dosyasını aç (Apple Silicon için `_aarch64`, Intel için `_x64`) ve Pulsar'ı Uygulamalar'a sürükle.

> [!WARNING]
> Uygulama henüz imzalı değil. İlk seferde Pulsar'a sağ tıkla ve **Aç**'ı seç.

## Linux

Birini seç:

- **AppImage** — çoğu dağıtımda çalışır (Ubuntu 22.04 ya da daha yenisi). Çalıştırılabilir yap ve başlat.
- **.deb** — Debian, Ubuntu ve türevleri.
- **.rpm** — Fedora, openSUSE.

```bash
chmod +x Pulsar_*.AppImage
./Pulsar_*.AppImage
```

Wayland'de masaüstün, Pulsar ekranı paylaşmadan önce bir kez sorar. Makinende hangi video kodlayıcıların çalıştığını görmek için `Pulsar.AppImage --selftest` çalıştır.

## Orange Pi 5

`_opi5_arm64.deb` paketini kur. Donanımsal video için `ppa:jjriek/rockchip-multimedia` ile Ubuntu 22.04 gerekir.

## Android

APK'yı indirme sayfasından indir ve aç. Android ilk seferde tarayıcından kurulum yapılmasına izin vermeni ister. Google Play ve F-Droid yakında.

## PS5

Pulsar jailbreak'li bir PS5'te host olarak da istemci olarak da çalışır. Bkz. [PS5 kurulum rehberi](https://github.com/PulsarDesk/pulsar-embedded#readme). Bu bir homebrew'dur ve Sony ile bağlantısı yoktur.

## Güncellemeler

Masaüstü uygulaması kendini günceller. Güncelleme kontrolünü Ayarlar'dan kapatabilirsin.
