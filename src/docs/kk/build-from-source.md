# Бастапқы кодтан құрастыру

Pulsar [github.com/PulsarDesk](https://github.com/PulsarDesk) ішіндегі бірнеше репозиторийге бөлінген:

| Репозиторий | Бұл не |
|---|---|
| `pulsar-desktop` | Компьютерге арналған қолданба (Tauri 2, SvelteKit, Rust) |
| `pulsar-mobile` | Android қолданбасы |
| `pulsar-core` | Ортақ ағын қозғалтқышы |
| `relay` | relay сервері |
| `pulsar-proto` | Желілік протокол |
| `web` | Осы сайт пен осы құжаттама |

## Компьютерге арналған қолданба

Сізге Rust (stable) және [bun](https://bun.sh) керек. Linux-та GTK/WebKit және GStreamer әзірлеу пакеттері де керек.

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
