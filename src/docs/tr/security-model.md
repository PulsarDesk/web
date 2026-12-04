# Güvenlik modeli

Her Pulsar oturumu uçtan uca şifrelidir. Görüntüyü, girişi, dosyaları, sohbeti ve sesi sadece iki cihaz okuyabilir. Şifresiz mod yoktur.

## El sıkışma

Pulsar, ileri gizlilikli, şifre doğrulamalı bir anahtar değişimi (PAKE) kullanır. Şifre ağ üzerinden gönderilmeden kim olduğunu kanıtlar ve her oturum yeni anahtarlar alır. Bir anahtar sonradan sızsa bile eski oturumlar kapalı kalır.

## Kim girebilir

| Seçenek | Ne yapar |
|---|---|
| Tek seferlik şifre | Her oturum için yeni bir şifre. Birine bir kez yardım etmek için ideal. |
| Sabit şifre | Senin belirlediğin, sık eriştiğin cihazlar için bir şifre. |
| İzin Ver / Reddet | Host'taki kişi kimin istediğini görür ve cevap verir. |
| Güvenilen cihazlar | Eşlenmiş cihazlar şifresiz ve onaysız bağlanır. |
| Gözetimsiz erişim | Başında kimse yokken kendi bilgisayarına eriş. |
| İki adımlı kodlar (TOTP) | İkinci adım olarak doğrulama uygulamandan bir kod. Güvenilen cihazlardan da istenir. |

## Relay

Relay, iki cihazın birbirini bulmasına yardım eder ve doğrudan yol çalışmazsa akışı iletir. Cihaz kimliklerini ve ağ adreslerini görür, okuyamadığı şifreli paketleri iletir. Bkz. [Gizlilik](/privacy).

> [!NOTE]
> Bir güvenlik sorunu mu buldun? Lütfen herkese açık issue açma. [GitHub Discussions](https://github.com/PulsarDesk/pulsar-desktop/discussions) üzerinden özel bir iletişim kanalı iste.
