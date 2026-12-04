# Build from source

Pulsar is split into a few repositories under [github.com/PulsarDesk](https://github.com/PulsarDesk):

| Repository | What it is |
|---|---|
| `pulsar-desktop` | The desktop app (Tauri 2, SvelteKit, Rust) |
| `pulsar-mobile` | The Android app |
| `pulsar-core` | The shared streaming engine |
| `relay` | The relay server |
| `pulsar-proto` | The wire protocol |
| `web` | This website and these docs |

## Desktop app

You need Rust (stable) and [bun](https://bun.sh). On Linux you also need the GTK/WebKit and GStreamer development packages.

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
