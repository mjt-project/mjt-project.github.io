---
title: Changelog & License
description: Release history for MJT Box (v0.2.0, v0.1.0), SHA-256 verification hashes, Apache-2.0 license, and upstream credits.
---

## [v0.2.0] — 2026-12-07

- **Download**: [`mjt-box_0.2.0.jar`](https://github.com/mjt-project/mjt-box/releases/download/v0.2.0/mjt-box_0.2.0.jar) (`3,669,085 bytes`)
- **SHA-256**: `52aaff2ba91c86401396ed4b80b39852b51bfbb58ec9f96444c39d0b437ad7d1`

### Added
- **Built-in SSH / SFTP / FTP Server**: Embedded Apache MINA SSHD (`2.14.0`) and Apache FtpServer (`1.2.1`) inside shaded JAR `mjt-box_0.2.0.jar`.
- **Unified `config/service.conf` & `config/network.json`**: Separated service settings from `network.json`, unified one `username`/`password` for SSH/SFTP/FTP, added `hostname=`, and automated legacy migration.
- **Consolidated `.mjt-box/` Runtime Directory**: Moved `proot`, `roots/<distro>-fs`, `profile`, `proot-version`, `proot-tmp`, `restart-request`, and `jre/` under `.mjt-box/`.
- **Integration Test Suite (`ServiceIntegrationTest`)**: Covers config initialization/migration, concurrent SSH/SFTP/FTP sessions through SmartMultiplexer, arrow history, `Ctrl+C`, and shell prompts.

### Changed
- **Multi-tier SSH PTY**: Allocates PTYs via `guest-python3` → `host-python3` → `script` → `pipe` fallback; normalizes prompt to `<username>@mjt-box:<cwd>$ ` with `/workspace` as `HOME`; handles `Ctrl+C` (`SIGINT`), `Ctrl+L`, and arrow-key history.
- **Smart Multiplexer v4 & Passive FTP**: Separates Tier-1 SSH/SFTP vs FTP detection with slow-packet rescue, binds Passive FTP to `0.0.0.0`, and recommends SFTP on single-port container panels.

---

## [v0.1.0] — 2026-11-27

- **Download**: [`mjt-box.jar`](https://github.com/mjt-project/mjt-box/releases/download/v0.1.0/mjt-box.jar) (`146,477 bytes`)
- **SHA-256**: `664c308c2f42fe0b88205489312002f3029ea8d7399bf894d6229cfe3de85332`

### Highlights
- **Dual-Mode Single JAR**: Supports Standalone CLI and Minecraft server plugin modes (Bukkit / CraftBukkit / SpigotMC / Paper / Purpur / Folia) with automatic `server-port` conflict avoidance.
- **Rootless Linux Provisioning**: Automated static PRoot + rootfs provisioning (`ubuntu-22.04`, `alpine-3.24`, `debian-bullseye`), atomic extraction, and `.tar.xz` fallbacks.
- **Startup Commands & Safe Restart**: Unix LF normalization for `startup-commands.sh` and confirmed restarts via `mjt-restart` / `/mjt restart`.
- **Smart Multiplexer v4 + Mini AI + MCPE NetherNet**: 3-tier TCP/UDP multiplexing on 1 port supporting HTTP Path, Minecraft Java, and Bedrock.

---

## Upstream Credits & License

**MJT Box** source code is licensed under **Apache License 2.0**. At runtime, MJT Box may dynamically fetch upstream open-source components from their official distributions without redistributing them inside the source tree:

| Component | License | Official Source |
|---|---|---|
| PRoot | GPL-2.0 | https://github.com/proot-me/proot |
| Alpine Linux Mini RootFS | MIT | https://alpinelinux.org/downloads/ |
| Ubuntu 22.04 Base RootFS | Ubuntu / Canonical Licensing | https://ubuntu.com/download/server |
| Debian Minimal RootFS | DFSG | https://www.debian.org/ |
| Apache MINA SSHD & FtpServer | Apache-2.0 | https://mina.apache.org/ |
