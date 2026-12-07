---
title: Cài đặt & Khởi chạy
description: Hướng dẫn build từ mã nguồn Maven, chạy chế độ Standalone qua start.sh và cài đặt plugin cho Minecraft Paper/Spigot/Folia.
---

## 1. Tải bản phát hành có sẵn (Khuyên dùng)

Bạn có thể tải trực tiếp tệp JAR đóng gói sẵn (`v0.2.0`) từ trang phát hành GitHub:

- **Tệp JAR**: [`mjt-box_0.2.0.jar`](https://github.com/mjt-project/mjt-box/releases/download/v0.2.0/mjt-box_0.2.0.jar) (`3.50 MiB` / `3,669,085 bytes`)
- **SHA-256**: `52aaff2ba91c86401396ed4b80b39852b51bfbb58ec9f96444c39d0b437ad7d1`

```bash
sha256sum -c mjt-box_0.2.0.jar.sha256
```

## 2. Build từ mã nguồn

Yêu cầu JDK 11+ (khuyên dùng JDK 17+) và Maven 3.8+:

```bash
git clone https://github.com/mjt-project/mjt-box.git
cd mjt-box
mvn clean test package
```

Tệp shaded JAR hoàn chỉnh duy nhất được tạo tại:

```text
target/mjt-box_0.2.0.jar
```

> Maven Shade Plugin tự động đổi namespace các thư viện nhúng (`org.apache.sshd`, `org.apache.ftpserver`, `org.apache.mina`, `org.slf4j`) sang `com.mjt.box.libs.*` và loại bỏ stub `org/bukkit/**` để đảm bảo tương thích với cả Standalone và PaperMC.

## 3. Chạy ở chế độ Standalone

Trên **Linux / Termux / macOS**:

```bash
chmod +x start.sh
./start.sh nogui
```

Cơ chế tự động của `start.sh`:
1. Tìm `mjt-box_*.jar` ở thư mục hiện tại hoặc `target/`.
2. Kiểm tra Java tại `.mjt-box/jre/bin/java` hoặc `java` hệ thống.
3. Nếu chưa có Java:
   - **Termux**: cài `openjdk-21` (fallback `openjdk-17`) qua `pkg`.
   - **Alpine Linux**: cài `openjdk21-jre` (fallback `openjdk17-jre`) qua `apk`.
   - **Linux khác**: tự tải Adoptium Temurin JRE 21 phù hợp kiến trúc CPU (`x64`, `aarch64`, `arm`, `x86`) vào `.mjt-box/jre/`.

Khi khởi chạy lần đầu, hệ thống tự tạo các tệp cấu hình: `mjt.conf`, `startup-commands.sh`, `config/service.conf` và `config/network.json`.

## 4. Chạy ở chế độ Minecraft Plugin

Hỗ trợ **Bukkit / CraftBukkit / SpigotMC / Paper / Purpur / Folia**:

1. Chép `mjt-box_0.2.0.jar` vào thư mục `plugins/` của máy chủ Minecraft và khởi động server.
2. Thư mục dữ liệu plugin nằm tại `plugins/MJTCore/` (trên PatchBukkit nằm tại `plugins/data/patchbukkit/paper-runtime/plugins/MJTCore/`).
3. Nếu cổng Smart Multiplexer mặc định trùng `server-port` trong `server.properties`, MJT Box tự động dịch cổng để tránh xung đột.
4. Dùng lệnh `/mjt setup [ubuntu-22.04|alpine-3.24|debian-bullseye]` để tải PRoot và rootfs, sau đó `/mjt status` để kiểm tra thông số kết nối.
