---
title: Configuration & Layout
description: Complete reference for config/service.conf, mjt.conf, config/network.json, startup-commands.sh, and the .mjt-box/ runtime directory.
---

All configuration files are created automatically at startup, migrate legacy files (`network-config.json`, `config/server.conf`, `config/service/*`) seamlessly, and support **Hot-Reload** via `/mjt reload`.

## 1. `config/service.conf` — SSH / SFTP / FTP Services

| Key | Default | Description |
|---|---|---|
| `ssh-enable`, `sftp-enable`, `ftp-enable` | `true` | Enable or disable each embedded server independently |
| `username`, `password` | `mjt` / *generated* | Single unified credential pair shared across SSH, SFTP, and FTP |
| `smart-multiplexer-route` | `true` | Route through Smart Multiplexer (`false` binds directly via `ip`/`port`) |
| `ip` | `127.0.0.1` | Internal bind address for embedded services |
| `hostname` | *(empty)* | Prompt hostname after `@` (empty or `auto` renders `mjt-box`) |
| `max-sessions` | `0` | Concurrent session limit (`0` = unlimited) |
| `ssh-port`, `sftp-port`, `ftp-port` | `auto` | `auto` (prefers `22`/`21`, falls back to `2222`/`2121`) or explicit port |
| `ssh-shell-mode` | `auto` | `auto` (PRoot when ready), `proot`, or `host` |
| `sftp-root-dir`, `ftp-root-dir` | `auto` | `auto` (launch directory), `rootfs`, or custom path |
| `ftp-passive-ports` | `auto` | Passive FTP data port range (default `21200-21250`) |

## 2. `mjt.conf` — System & PRoot

| Key | Default | Description |
|---|---|---|
| `auto-boot-os` | *(empty)* | Distro ID to boot automatically without showing the console menu (`alpine-3.24`, `ubuntu-22.04`, `debian-bullseye`) |
| `debian-frontend-noninteractive` | `true` | Run `apt` non-interactively on Ubuntu/Debian guests |
| `force-architecture` | `auto` | Override CPU architecture detection (`auto`, `x86_64`, `aarch64`, `armv7`, `armhf`, `x86`) |
| `proot-seccomp` | `auto` | Enable/disable PRoot seccomp (`auto`, `true`, `false`) |

## 3. `config/network.json` — Virtual Network & Smart Multiplexer

Configures:
- `smart_multiplexer`: `enabled`, `listen_port`, `public_host`, `public_port`, `ssh_check_timeout_ms`, `web_check_timeout_ms`.
- `ai_assistant`: `MiniAiEngine` Q-Score traffic classification settings.
- `tcp` (`web_port`, `minecraft_pc`, `minecraft_pe`, ...) and `udp` routing groups.
- `port_mappings`: internal TCP/UDP forwarding entries (`TcpForwarder`, `UdpForwarder`).

## 4. `startup-commands.sh` & `.mjt-box/` Layout

`startup-commands.sh` is automatically normalized to Unix LF line endings, executed when PRoot boots, and leaves the interactive shell active afterward.

```text
<workspace>/
├── mjt.conf                      # PRoot system configuration
├── startup-commands.sh           # Script executed automatically on PRoot boot
├── config/
│   ├── service.conf              # Unified SSH / SFTP / FTP settings
│   ├── network.json              # Smart Multiplexer & TCP/UDP port mappings
│   └── .keys/ssh_host_key.ser    # Persisted SSH host key
└── .mjt-box/                     # Consolidated runtime & state directory
    ├── profile                   # Active distro & shell record
    ├── proot-version             # Installed PRoot version & architecture
    ├── proot-tmp/                # PROOT_TMP_DIR scratch directory
    ├── restart-request           # Flag file created by mjt-restart
    ├── jre/                      # Portable Temurin JRE 21 (via start.sh)
    ├── proot/bin/proot           # Static PRoot binary
    └── roots/<distro>-fs/        # Linux guest RootFS (e.g. ubuntu-22.04-fs)
```
