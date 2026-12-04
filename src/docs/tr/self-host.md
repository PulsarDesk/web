# Kendi relay sunucunu çalıştır

Relay, iki cihazın birbirini bulmasına yardım eder ve doğrudan bağlanamadıklarında akışı iletir. Bizimkini kullanabilir ya da kendininkini çalıştırabilirsin.

> [!NOTE]
> Cihazlar yine önce doğrudan, eşler arası bir yol dener. Senin relay'in sadece ona ihtiyaç duyan oturumları taşır.

## Docker ile çalıştır

`21116` portunda UDP alabilen bir sunucuda:

```bash
docker run -d --name pulsar-relay \
  --restart unless-stopped \
  -p 21116:21116/udp \
  ghcr.io/pulsardesk/relay
```

## Uygulamayla çalıştır

Pulsar uygulamasında relay yerleşik olarak gelir:

```bash
pulsar --relay
```

> [!EXPERIMENTAL]
> Uygulamadaki relay modu Docker imajından daha az test edildi. Test edilen yol Docker ile Linux.

## Cihazlarını ona yönlendir

1. Cihazda Pulsar'ı aç.
2. **Ayarlar → Ağ**'a git.
3. Relay olarak `your-server:21116` gir.

> [!WARNING]
> Sunucunun güvenlik duvarında da UDP `21116` portunu aç. Port kapalıysa cihazlar relay'ine ulaşamaz.

## Seçenekler

Relay, bir cihaz kaydolmadan önce şifre ya da TOTP kodu isteyebilir ve bant genişliğini cihaz, IP ya da oturum başına sınırlayabilir. Hepsi varsayılan olarak kapalı. Bkz. [relay README](https://github.com/PulsarDesk/relay).

## Bilmekte fayda var

- Linux host'larda, relay üzerinden akıcı akış için UDP tampon sınırlarını (`net.core.rmem_max`, `net.core.wmem_max`) yükselt.
- Relay cihaz kimliklerini bellekte tutar. Yeniden başlatma her cihaza yeni bir kimlik verir.
