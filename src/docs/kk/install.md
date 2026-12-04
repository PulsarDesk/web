# Орнату

Pulsar-ды [pulsardesk.com/download](/download) бетінен жүктеп алыңыз. Бет жүйеңізге сай файлды өзі таңдайды. Барлық файл [GitHub](https://github.com/PulsarDesk/pulsar-desktop/releases/latest) сайтында да бар.

## Windows

`Pulsar-Setup_…_x64.exe` файлын іске қосыңыз (ARM ноутбугында `_arm64.exe`). Орнатқыш джойстик драйверлерін де қосады.

> [!WARNING]
> Орнатқыш әзірге қолтаңбаланбаған. SmartScreen шықса, **Қосымша ақпарат → Бәрібір іске қосу** түймесін басыңыз.

## macOS

`.dmg` файлын ашыңыз (Apple Silicon үшін `_aarch64`, Intel үшін `_x64`) және Pulsar-ды Applications қалтасына сүйреңіз.

> [!WARNING]
> Қолданба әзірге қолтаңбаланбаған. Бірінші рет Pulsar-ды тінтуірдің оң жағымен басып, **Ашу** таңдаңыз.

## Linux

Біреуін таңдаңыз:

- **AppImage** — көп дистрибутивте жұмыс істейді (Ubuntu 22.04 немесе жаңарақ). Оны орындалатын етіп, іске қосыңыз.
- **.deb** — Debian, Ubuntu және туыс дистрибутивтер.
- **.rpm** — Fedora, openSUSE.

```bash
chmod +x Pulsar_*.AppImage
./Pulsar_*.AppImage
```

Wayland-та Pulsar экранды бөліспес бұрын жұмыс үстеліңіз бір рет сұрайды. Компьютеріңізде қай бейнекодтауыштар жұмыс істейтінін көру үшін `Pulsar.AppImage --selftest` іске қосыңыз.

## Orange Pi 5

`_opi5_arm64.deb` пакетін орнатыңыз. Аппараттық бейне үшін `ppa:jjriek/rockchip-multimedia` бар Ubuntu 22.04 керек.

## Android

APK файлын жүктеу бетінен жүктеп алып, ашыңыз. Бірінші рет Android браузерден орнатуға рұқсат беруді сұрайды. Google Play мен F-Droid жақында.

## PS5

Pulsar jailbreak жасалған PS5-те хост ретінде де, клиент ретінде де жұмыс істейді. [PS5-ке орнату нұсқаулығын](https://github.com/PulsarDesk/pulsar-embedded#readme) қараңыз. Бұл homebrew, Sony-мен байланысы жоқ.

## Жаңартулар

Компьютерге арналған қолданба өзін өзі жаңартады. Жаңартуды тексеруді баптаулардан өшіре аласыз.
