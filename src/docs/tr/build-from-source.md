# Kaynaktan derle

Pulsar, [github.com/PulsarDesk](https://github.com/PulsarDesk) altında birkaç depoya bölünmüştür:

| Depo | Ne işe yarar |
|---|---|
| `pulsar-desktop` | Masaüstü uygulaması (Tauri 2, SvelteKit, Rust) |
| `pulsar-mobile` | Android uygulaması |
| `pulsar-core` | Ortak akış motoru |
| `relay` | relay sunucusu |
| `pulsar-proto` | Ağ protokolü |
| `web` | Bu site ve bu dokümanlar |

## Masaüstü uygulaması

Rust (stable) ve [bun](https://bun.sh) gerekir. Linux'ta GTK/WebKit ve GStreamer geliştirme paketleri de gerekir.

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
