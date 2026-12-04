# Self-host the relay

The relay helps two devices find each other, and forwards the stream when they can't connect directly. You can use ours, or run your own.

> [!NOTE]
> Devices still try a direct, peer-to-peer path first. Your relay only carries sessions that need it.

## Run it with Docker

On a server that can receive UDP on port `21116`:

```bash
docker run -d --name pulsar-relay \
  --restart unless-stopped \
  -p 21116:21116/udp \
  ghcr.io/pulsardesk/relay
```

## Run it with the app

The Pulsar app has the relay built in:

```bash
pulsar --relay
```

> [!EXPERIMENTAL]
> Relay mode in the app is less tested than the Docker image. Linux with Docker is the tested path.

## Point your devices at it

1. Open Pulsar on the device.
2. Go to **Settings → Network**.
3. Enter `your-server:21116` as the relay.

> [!WARNING]
> Open UDP port `21116` on the server's firewall too. If the port is closed, devices can't reach your relay.

## Options

The relay can require a password or a TOTP code before a device registers, and can limit bandwidth per device, per IP or per session. All of it is off by default. See the [relay README](https://github.com/PulsarDesk/relay).

## Good to know

- On Linux hosts, raise the UDP buffer limits (`net.core.rmem_max`, `net.core.wmem_max`) for smooth relayed streams.
- The relay keeps device IDs in memory. A restart gives every device a new ID.
