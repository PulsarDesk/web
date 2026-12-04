# Ağ ve sorun giderme

## Pulsar nasıl bağlanır

1. Pulsar diğer cihazın nerede olduğunu relay'e sorar.
2. İki cihaz da doğrudan bir yol dener: NAT delme, ayrıca router'ında UPnP ve NAT-PMP port yönlendirme.
3. Hiçbir doğrudan yol çalışmazsa şifreli akışı relay iletir.

Port açman gerekmez. Pulsar ZeroTier, Tailscale ve diğer VPN'ler üzerinden de çalışır ve yerel ağındaki Pulsar cihazlarını bulur.

## Relay'i değiştir

**Ayarlar → Ağ**'ı aç ve bir relay adresi gir, örneğin `your-server:21116`. Bkz. [Kendi relay sunucunu çalıştır](self-host).

## Sık görülen sorunlar

**"Target not online"** — host kapalı, bağlı değil ya da kimliği değişti. Kimliği host'ta yeniden oku.

**Linux'ta siyah ekran** — Wayland'de ekran paylaşımı isteğini kabul et. Hangi kodlayıcıların çalıştığını görmek için `Pulsar.AppImage --selftest` çalıştır.

**Düşük kalite ya da takılma** — bağlantı yoğunken Pulsar bit hızını düşürür. Wi-Fi yerine kablo dene ya da daha düşük bir çözünürlük veya kare hızı seç.

**Hâlâ olmuyor mu?** — günlük dosyasını al (Ayarlar → Genel → Günlük klasörünü aç) ve [hata bildir](report-a-bug).
