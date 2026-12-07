---
title: Architecture & SmartPlex
description: Java package structure (com.mjt.box.*), atomic PRoot rootfs provisioning, and 3-tier Smart Multiplexer v4 routing.
---

This overview reflects the actual Java codebase structure of **MJT Box (`v0.2.0`)** documented in `STRUCTER.md`.

## Java Source Layout (`com.mjt.box`)

```text
src/main/java/
├── org/bukkit/                               # Compile-only Bukkit/Paper stubs (excluded from final JAR)
└── com/mjt/box/
    ├── ServerMain.java                       # Standalone entrypoint, lifecycle & service coordinator
    ├── paper/MjtPaperPlugin.java             # Minecraft plugin entrypoint, /mjt & port-conflict guard
    ├── boot/HardwareProber.java              # Host OS, CPU arch, Termux/Docker/WSL & ELF probing
    ├── config/
    │   ├── ConfigManager.java                # mjt.conf manager
    │   ├── MjtPaths.java                     # Normalizes .mjt-box/, .mjt-box/roots/ & legacy migration
    │   └── StartupScriptManager.java         # startup-commands.sh & restart-request handling
    ├── registry/
    │   ├── DistroManager.java                # Parses distro-registry.json & filters by CPU arch
    │   └── DistroManifest.java               # Linux distro metadata model
    ├── provision/DistroProvisioner.java      # Static PRoot install, .part download & atomic .tmp extract
    ├── engine/ProotOrchestrator.java         # PRoot runner, interactive SSH shell, PTY & prompt
    ├── service/
    │   ├── ServiceType.java                  # SSH, SFTP, FTP identifiers & default/fallback ports
    │   ├── ServiceConfig.java                # Service model & prompt hostname formatting
    │   ├── ServiceConfigManager.java         # Unified config/service.conf loader & migrator
    │   ├── EmbeddedSshSftpServer.java        # Embedded SSH + SFTP server (Apache MINA SSHD)
    │   ├── EmbeddedFtpServer.java            # Embedded FTP server (Apache FtpServer)
    │   └── ServiceManager.java               # Service lifecycle, hot-reload & SmartPlex endpoints
    ├── network/
    │   ├── VirtualNetworkManager.java        # Port mapping, Minecraft Router & network hot-reload
    │   ├── NetworkConfig.java                # config/network.json reader/writer & migration
    │   ├── SimpleJsonParser.java             # Pure-Java JSON parser
    │   ├── TcpForwarder.java / UdpForwarder.java
    │   ├── MinecraftRouter.java
    │   └── multiplexer/
    │       ├── SmartMultiplexer.java         # 3-tier TCP + UDP multiplexer (Service → Web → Other)
    │       ├── ProtocolSniffer.java          # Detects SSH, FTP, HTTP, TLS, and Minecraft packets
    │       ├── MiniAiEngine.java             # Traffic classification & Q-Score calculation
    │       └── NetherNetHelper.java          # SDP ICE rewriting & UDP relay for Minecraft Bedrock
    └── ui/
        ├── ConsoleColors.java
        ├── ConsoleMenu.java
        └── OutputLogger.java                 # Clean 10%/25% progress logging for Web Panels & Console
```

## How Smart Multiplexer v4 Works

When deployed on hosts offering only **one public TCP/UDP port**, `SmartMultiplexer` listens on that shared port and passes the initial packet slice through `ProtocolSniffer` across 3 priority tiers:

1. **Tier 1 (Services)**: separately detects `SSH`/`SFTP` and `FTP` (including slow-packet rescue for delayed SSH banners) and forwards to `EmbeddedSshSftpServer` or `EmbeddedFtpServer`.
2. **Tier 2 (Web)**: inspects `HTTP` / `TLS` traffic and dispatches to `tcp.web_port` by path, group, or `web_main`.
3. **Tier 3 (Gaming & Other)**: routes `minecraft_pc`, `minecraft_pe`, and fallback protocols via Round-Robin + `MiniAiEngine` Q-Score, paired with `NetherNetHelper` for RakNet / SDP ICE UDP relay on Bedrock.

## Atomic RootFS Provisioning

`DistroProvisioner` downloads archives into `.part` files, extracts atomically inside `.tmp`, and validates integrity via `isRootfsHealthy(...)` (including `usrmerge` directory layout). When host `xz` is unavailable, extraction falls back sequentially through `busybox unxz` → `python3 lzma` → static BusyBox `x86_64`.
