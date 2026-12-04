# Install

Download Pulsar from [pulsardesk.com/download](/download). The page picks the right file for your system. Every file is also on [GitHub](https://github.com/PulsarDesk/pulsar-desktop/releases/latest).

## Windows

Run `Pulsar-Setup_…_x64.exe` (or `_arm64.exe` on an ARM laptop). The installer also adds the controller drivers.

> [!WARNING]
> The installer isn't signed yet. If SmartScreen appears, click **More info → Run anyway**.

## macOS

Open the `.dmg` (`_aarch64` for Apple Silicon, `_x64` for Intel) and drag Pulsar to Applications.

> [!WARNING]
> The app isn't signed yet. The first time, right-click Pulsar and choose **Open**.

## Linux

Pick one:

- **AppImage** — runs on most distributions (Ubuntu 22.04 or newer). Make it executable and start it.
- **.deb** — Debian, Ubuntu and their relatives.
- **.rpm** — Fedora, openSUSE.

```bash
chmod +x Pulsar_*.AppImage
./Pulsar_*.AppImage
```

On Wayland, your desktop asks once before Pulsar can share the screen. To see which video encoders work on your machine, run `Pulsar.AppImage --selftest`.

## Orange Pi 5

Install the `_opi5_arm64.deb`. It needs Ubuntu 22.04 with `ppa:jjriek/rockchip-multimedia` for hardware video.

## Android

Download the APK from the download page and open it. Android asks you to allow installs from your browser the first time. Google Play and F-Droid are coming soon.

## PS5

Pulsar runs on a jailbroken PS5 as a host and as a client. See the [PS5 install guide](https://github.com/PulsarDesk/pulsar-embedded#readme). This is homebrew and not affiliated with Sony.

## Updates

The desktop app updates itself. You can turn the update check off in Settings.
