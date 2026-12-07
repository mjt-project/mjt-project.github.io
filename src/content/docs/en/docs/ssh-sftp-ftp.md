---
title: SSH, SFTP & FTP Access
description: Connect via SSH with multi-tier PTY allocation and transfer files using FileZilla SFTP/FTP on single-port container panels.
---

Starting in **v0.2.0**, MJT Box embeds **Apache MINA SSHD (2.14.0)** and **Apache FtpServer (1.2.1)** directly inside its shaded JAR — no manual `openssh-server` or `vsftpd` installation is required inside Linux guests.

## Default Credentials

- **Username**: `mjt` (configured in `config/service.conf`)
- **Password**: automatically generated on first boot and saved to `config/service.conf`
- **Default HOME (`~`)**: the MJT Box launch workspace (`/workspace`)

## Terminal Access via SSH

```bash
ssh mjt@<ip-or-domain> -p <smartplex-port>
```

Built-in SSH shell capabilities:
- **Multi-tier PTY allocation**: tries `guest-python3` → `host-python3` (wrapping PRoot for minimal rootfs images like Alpine) → `script` → `pipe` fallback.
- **Standard prompt**: `<username>@mjt-box:<cwd>$ ` (customizable via `hostname=` in `config/service.conf`).
- **Interactive controls**: handles `Ctrl+C` (`SIGINT` forwarded to child processes), `Ctrl+L` clear screen, and ↑/↓ arrow command history across both PTY and Pipe fallback modes.
- Type `exit` to close the SSH session.

## FileZilla Connections (SFTP / FTP)

### SFTP (Recommended for Single-Port Panels)

On panels such as **Pterodactyl**, **OuiPanel**, or NAT setups that expose only **1 port**, always use **SFTP** on the shared Smart Multiplexer port:

- **Host**: `sftp://<ip-or-domain>` *(or select Protocol: `SFTP - SSH File Transfer Protocol`)*
- **Port**: SmartPlex port (or `sftp-port` if `smart-multiplexer-route=false`)
- **Username / Password**: from `config/service.conf`

### Traditional FTP (`ftp://`)

FTP requires opening an additional **Passive** data port range (default `21200-21250`, configurable via `ftp-passive-ports`).
- Smart Multiplexer v4 binds Passive FTP on `0.0.0.0` and disables strict source-IP mismatch checks when routed through SmartMultiplexer.
- However, on hosts where firewalls allow only **1 port**, FTP `PASV` / `MLSD` data connections will time out — use **SFTP** on the same port instead.
