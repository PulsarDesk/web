# Установка

Скачайте Pulsar на [pulsardesk.com/download](/download). Страница сама выберет нужный файл для вашей системы. Все файлы также есть на [GitHub](https://github.com/PulsarDesk/pulsar-desktop/releases/latest).

## Windows

Запустите `Pulsar-Setup_…_x64.exe` (или `_arm64.exe` на ноутбуке с ARM). Установщик также добавит драйверы геймпадов.

> [!WARNING]
> Установщик пока не подписан. Если появится SmartScreen, нажмите **Подробнее → Выполнить в любом случае**.

## macOS

Откройте `.dmg` (`_aarch64` для Apple Silicon, `_x64` для Intel) и перетащите Pulsar в «Программы».

> [!WARNING]
> Приложение пока не подписано. В первый раз нажмите на Pulsar правой кнопкой и выберите **Открыть**.

## Linux

Выберите один вариант:

- **AppImage** — работает в большинстве дистрибутивов (Ubuntu 22.04 или новее). Сделайте файл исполняемым и запустите его.
- **.deb** — Debian, Ubuntu и родственные дистрибутивы.
- **.rpm** — Fedora, openSUSE.

```bash
chmod +x Pulsar_*.AppImage
./Pulsar_*.AppImage
```

В Wayland рабочий стол один раз спросит разрешение, прежде чем Pulsar сможет показывать экран. Чтобы узнать, какие видеокодировщики работают на вашей машине, выполните `Pulsar.AppImage --selftest`.

## Orange Pi 5

Установите `_opi5_arm64.deb`. Для аппаратного видео нужна Ubuntu 22.04 с `ppa:jjriek/rockchip-multimedia`.

## Android

Скачайте APK со страницы загрузки и откройте его. В первый раз Android попросит разрешить установку из браузера. Google Play и F-Droid — скоро.

## PS5

Pulsar работает на взломанной PS5 и как хост, и как клиент. См. [инструкцию по установке на PS5](https://github.com/PulsarDesk/pulsar-embedded#readme). Это homebrew, не связанный с Sony.

## Обновления

Приложение для компьютера обновляется само. Проверку обновлений можно отключить в настройках.
