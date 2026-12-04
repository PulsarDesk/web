# Сборка из исходников

Pulsar разделён на несколько репозиториев в [github.com/PulsarDesk](https://github.com/PulsarDesk):

| Репозиторий | Что это |
|---|---|
| `pulsar-desktop` | Приложение для компьютера (Tauri 2, SvelteKit, Rust) |
| `pulsar-mobile` | Приложение для Android |
| `pulsar-core` | Общий движок стриминга |
| `relay` | relay-сервер |
| `pulsar-proto` | Сетевой протокол |
| `web` | Этот сайт и эта документация |

## Приложение для компьютера

Нужны Rust (stable) и [bun](https://bun.sh). На Linux также нужны пакеты разработки GTK/WebKit и GStreamer.

```bash
git clone https://github.com/PulsarDesk/pulsar-desktop.git
cd pulsar-desktop
bun install
bun run tauri dev        # run the app
bun run test:unit        # UI tests
```

## Relay

```bash
git clone https://github.com/PulsarDesk/relay.git
cd relay
cargo run --release -p pulsar-relay
```
