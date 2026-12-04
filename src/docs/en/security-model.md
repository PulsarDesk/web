# Security model

Every Pulsar session is end-to-end encrypted. Only the two devices can read the picture, input, files, chat and voice. There is no unencrypted mode.

## The handshake

Pulsar uses a password-authenticated key exchange (PAKE) with forward secrecy. The password proves who you are without being sent over the network, and every session gets new keys. If a key leaks later, old sessions stay closed.

## Who gets in

| Option | What it does |
|---|---|
| One-time password | A new password for each session. Good for helping someone once. |
| Fixed password | A password you set, for devices you reach often. |
| Allow / Deny | The person at the host sees who asks and answers. |
| Trusted devices | Paired devices connect without a password or a prompt. |
| Unattended access | Reach your own computer with nobody at it. |
| Two-factor codes (TOTP) | A code from your authenticator app as a second step. It is still asked for trusted devices. |

## The relay

The relay helps two devices find each other and forwards the stream when a direct path fails. It sees device IDs and network addresses, and forwards encrypted packets it can't read. See [Privacy](/privacy).

> [!NOTE]
> Found a security problem? Please don't open a public issue. Ask for a private contact in [GitHub Discussions](https://github.com/PulsarDesk/pulsar-desktop/discussions).
