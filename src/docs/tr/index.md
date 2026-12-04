# Giriş

Pulsar, uzak masaüstü ve oyun akışı için ücretsiz, açık kaynak bir uygulama. Birine bilgisayarında yardım etmek, kendi makinene her yerden erişmek ya da PC'nin oyunlarını başka bir ekranda oynamak için kullan.

> [!NOTE]
> Pulsar alfa aşamasında (0.x). Ana özellikler bugün çalışıyor ama pürüzler olabilir. Lütfen [bulduklarını bildir](https://github.com/PulsarDesk/pulsar-desktop/issues).

## Neye ihtiyacın var

- **İki** cihazda da Pulsar: **bağlandığın** cihaz (host) ve bağlantıyı **kurduğun** cihaz.
- Hesap yok, port açmak yok. Her cihaz kendi kimliğini (ID) kendisi alır.

## Bağlantı nasıl çalışır

1. Her cihaz 9 haneli bir kimlik alır.
2. Diğer cihazın kimliğini ve şifresini yazarsın.
3. Pulsar önce doğrudan, eşler arası bir yol dener. Olmazsa akışı relay iletir.
4. Her iki durumda da oturum uçtan uca şifrelidir. Relay onu okuyamaz.

## Pulsar nerede çalışır

| Platform | Bu cihazı paylaş | Başkalarına bağlan |
|---|---|---|
| Windows 10 / 11 (x64, ARM64) | Evet | Evet |
| macOS (Apple Silicon, Intel) | Evet (sanal kumanda yok) | Evet |
| Linux (x64, arm64), Orange Pi 5 | Evet | Evet |
| Android | — | Evet |
| PS5 (jailbreak'li) | Evet | Evet |

iOS uygulaması yok.

## Sonraki adımlar

- [Pulsar'ı kur](install)
- [İlk bağlantını yap](first-connection)
