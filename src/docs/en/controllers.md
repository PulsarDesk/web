# Controllers

Plug any controller (USB or Bluetooth) into the device you connect **from**. The host's games see a virtual controller.

| Your controller | What the host sees (Windows / Linux) |
|---|---|
| Xbox, Switch Pro, generic | Xbox 360 pad |
| DualShock 3 / 4 | DualShock 4 (on Windows) |
| DualSense | A real DualSense: adaptive triggers, HD haptics, lightbar, speaker, gyro, touchpad |

- Pick the virtual pad per controller in the **Controllers** panel. *Automatic* uses a DualShock 4 for PlayStation pads.
- The PS or Xbox button brings Pulsar forward in game mode.
- On Windows the installer adds the drivers. On Linux Pulsar uses the kernel's `uinput`.

> [!WARNING]
> macOS hosts have no virtual controllers yet. Controllers work when the Mac is the device you connect from.

## Linux hosts

Remote input needs write access to `/dev/uinput`. The `.deb` and `.rpm` install a udev rule. With the AppImage, click Pulsar's notice to install it.
