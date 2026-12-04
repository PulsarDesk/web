# Network and troubleshooting

## How Pulsar connects

1. Pulsar asks the relay where the other device is.
2. Both devices try a direct path: NAT punching, plus UPnP and NAT-PMP port mapping on your router.
3. If no direct path works, the relay forwards the encrypted stream.

You don't need to open ports. Pulsar also works over ZeroTier, Tailscale and other VPNs, and finds Pulsar devices on your local network.

## Change the relay

Open **Settings → Network** and enter a relay address, for example `your-server:21116`. See [Self-host the relay](self-host).

## Common problems

**"Target not online"** — the host is off, not connected, or its ID changed. Read the ID on the host again.

**Black screen on Linux** — on Wayland, accept the screen-sharing prompt. Run `Pulsar.AppImage --selftest` to see which encoders work.

**Low quality or stutter** — Pulsar lowers the bitrate when the link is busy. Try a cable instead of Wi-Fi, or a lower resolution or frame rate.

**Still stuck?** — collect the log file (Settings → General → Open log folder) and [report a bug](report-a-bug).
