# Kumandalar

Herhangi bir kumandayı (USB ya da Bluetooth) **bağlantıyı kurduğun** cihaza tak. Host'taki oyunlar sanal bir kumanda görür.

| Senin kumandan | Host'un gördüğü (Windows / Linux) |
|---|---|
| Xbox, Switch Pro, genel | Xbox 360 kumandası |
| DualShock 3 / 4 | DualShock 4 (Windows'ta) |
| DualSense | Gerçek bir DualSense: uyarlanabilir tetikler, HD titreşim, ışık çubuğu, hoparlör, jiroskop, dokunmatik yüzey |

- Her kumanda için sanal kumandayı **Kumandalar** panelinden seç. *Otomatik*, PlayStation kumandaları için DualShock 4 kullanır.
- PS ya da Xbox tuşu oyun modunda Pulsar'ı öne getirir.
- Windows'ta sürücüleri kurulum programı ekler. Linux'ta Pulsar çekirdeğin `uinput`'unu kullanır.

> [!WARNING]
> macOS host'larda henüz sanal kumanda yok. Bağlantıyı Mac'ten kuruyorsan kumandalar çalışır.

## Linux host'lar

Uzaktan giriş için `/dev/uinput`'a yazma izni gerekir. `.deb` ve `.rpm` bir udev kuralı kurar. AppImage ile Pulsar'ın bildirimine tıklayıp kuralı kur.
