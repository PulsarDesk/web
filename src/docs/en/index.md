# Introduction

Pulsar is a free, open-source app for remote desktop and game streaming. Use it to help someone with their computer, to reach your own machine from anywhere, or to play your PC's games on another screen.

> [!NOTE]
> Pulsar is alpha (0.x). The main features work today, but expect rough edges. Please [report what you find](https://github.com/PulsarDesk/pulsar-desktop/issues).

## What you need

- Pulsar on **both** devices: the one you connect **to** (the host) and the one you connect **from**.
- No account and no open ports. Each device gets an ID on its own.

## How a connection works

1. Each device gets a 9-digit ID.
2. You type the other device's ID and its password.
3. Pulsar tries a direct, peer-to-peer path first. If that fails, the relay forwards the stream.
4. Either way, the session is end-to-end encrypted. The relay can't read it.

## Where Pulsar runs

| Platform | Share this device | Connect to others |
|---|---|---|
| Windows 10 / 11 (x64, ARM64) | Yes | Yes |
| macOS (Apple Silicon, Intel) | Yes (no virtual controllers) | Yes |
| Linux (x64, arm64), Orange Pi 5 | Yes | Yes |
| Android | — | Yes |
| PS5 (jailbroken) | Yes | Yes |

There is no iOS app.

## Next

- [Install Pulsar](install)
- [Make your first connection](first-connection)
