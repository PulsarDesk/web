# Game streaming

Choose **Game stream** before you connect. Pulsar then opens a full-screen, low-latency stream of the host.

## Picture

- Resolution from 720p to 4K, or the host monitor's own modes.
- 30 to 240 fps. Pick the frame rate per stream.
- H.264, H.265 or AV1, with 10-bit HDR when both ends support it.
- Hardware encoding and decoding where the graphics card supports it, with a software fallback.

## Adaptive stream

Before the picture starts, Pulsar measures the link. During the session it tunes bitrate, resolution, error correction and loss recovery, so a busy Wi-Fi network costs quality, not the session.

## Upscaling

Turn on upscaling to sharpen a lower-resolution stream: AMD FSR everywhere, plus NVIDIA RTX and Intel Video Super Resolution on Windows.

## Audio

Game audio uses Opus up to 320 kb/s, or uncompressed audio on a local network. The host's own speakers can stay silent.

## Same-PC co-op

Split the screen so two people play on one host. Each pane gets its own game window and controller.

> [!EXPERIMENTAL]
> Some combinations of graphics card and operating system are not tested yet. See the tested hardware on the [FAQ](/faq).
