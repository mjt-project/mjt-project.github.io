---
title: Quickstart
description: Build MJT Box from source with Maven, launch Standalone CLI via start.sh, or install as a Minecraft Paper/Spigot/Folia plugin.
---

## 1. Download a Prebuilt Release (Recommended)

Download the single shaded JAR (`v0.2.0`) directly from GitHub Releases:

- **JAR Artifact**: [`mjt-box_0.2.0.jar`](https://github.com/mjt-project/mjt-box/releases/download/v0.2.0/mjt-box_0.2.0.jar) (`3.50 MiB` / `3,669,085 bytes`)
- **SHA-256**: `52aaff2ba91c86401396ed4b80b39852b51bfbb58ec9f96444c39d0b437ad7d1`

```bash
sha256sum -c mjt-box_0.2.0.jar.sha256
```

## 2. Build from Source

Requires JDK 11+ (JDK 17+ recommended) and Maven 3.8+:

```bash
git clone https://github.com/mjt-project/mjt-box.git
cd mjt-box
mvn clean test package
```

The single shaded JAR is produced at:

```text
target/mjt-box_0.2.0.jar
```

> Maven Shade Plugin relocates embedded libraries (`org.apache.sshd`, `org.apache.ftpserver`, `org.apache.mina`, `org.slf4j`) under `com.mjt.box.libs.*` and excludes compile-only `org/bukkit/**` stubs so it works safely in both Standalone and PaperMC environments.

## 3. Standalone Mode

On **Linux / Termux / macOS**:

```bash
chmod +x start.sh
./start.sh nogui
```

What `start.sh` automates:
1. Locates `mjt-box_*.jar` in the working directory or `target/`.
2. Checks for Java in `.mjt-box/jre/bin/java` or the system `PATH`.
3. If Java is missing:
   - **Termux**: installs `openjdk-21` (fallback `openjdk-17`) via `pkg`.
   - **Alpine Linux**: installs `openjdk21-jre` (fallback `openjdk17-jre`) via `apk`.
   - **Other Linux hosts**: downloads Adoptium Temurin JRE 21 matching the CPU architecture (`x64`, `aarch64`, `arm`, `x86`) into `.mjt-box/jre/`.

On first launch, MJT Box automatically generates `mjt.conf`, `startup-commands.sh`, `config/service.conf`, and `config/network.json`.

## 4. Minecraft Plugin Mode

Supports **Bukkit / CraftBukkit / SpigotMC / Paper / Purpur / Folia**:

1. Copy `mjt-box_0.2.0.jar` into the server's `plugins/` folder and start the server.
2. Plugin data is stored under `plugins/MJTCore/` (or `plugins/data/patchbukkit/paper-runtime/plugins/MJTCore/` on PatchBukkit).
3. If the Smart Multiplexer port overlaps `server-port` in `server.properties`, MJT Box automatically shifts ports to avoid conflict.
4. Run `/mjt setup [ubuntu-22.04|alpine-3.24|debian-bullseye]` to provision PRoot Linux, then `/mjt status` to inspect active endpoints.
