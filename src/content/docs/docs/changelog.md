---
title: Nhật ký phát hành & Giấy phép
description: Lịch sử thay đổi các phiên bản MJT Box (v0.2.0, v0.1.0), checksum SHA-256 và thông tin giấy phép Apache-2.0.
---

## [v0.2.0] — 2026-12-07

- **Tải trực tiếp**: [`mjt-box_0.2.0.jar`](https://github.com/mjt-project/mjt-box/releases/download/v0.2.0/mjt-box_0.2.0.jar) (`3,669,085 bytes`)
- **SHA-256**: `52aaff2ba91c86401396ed4b80b39852b51bfbb58ec9f96444c39d0b437ad7d1`

### Tính năng mới
- **Built-in SSH / SFTP / FTP Server**: Nhúng sẵn Apache MINA SSHD (`2.14.0`) và Apache FtpServer (`1.2.1`) vào tệp shaded JAR `mjt-box_0.2.0.jar`.
- **Cấu hình thống nhất `config/service.conf` & `config/network.json`**: Tách dịch vụ ra khỏi `network.json`, dùng chung một cặp `username`/`password` cho SSH, SFTP và FTP, bổ sung `hostname=` và tự di chuyển cấu hình cũ.
- **Thư mục runtime `.mjt-box/`**: Gom `proot`, `roots/<distro>-fs`, `profile`, `proot-version`, `proot-tmp`, `restart-request` và `jre/` về cùng một thư mục gọn gàng.
- **Bộ kiểm thử tích hợp (`ServiceIntegrationTest`)**: Kiểm thử khởi tạo/di chuyển cấu hình, đa phiên đồng thời qua SmartMultiplexer, lịch sử mũi tên, `Ctrl+C` và dấu nhắc lệnh.

### Cải tiến
- **PTY đa tầng cho SSH**: Cấp phát PTY theo thứ tự `guest-python3` → `host-python3` → `script` → `pipe` fallback; chuẩn hóa prompt `<username>@mjt-box:<cwd>$ ` với `HOME` tại `/workspace`; hỗ trợ `Ctrl+C` (`SIGINT`), `Ctrl+L` và lịch sử phím mũi tên.
- **Smart Multiplexer v4 & FTP Passive**: Tách biệt nhận diện SSH/SFTP với FTP trên Tầng 1, thêm giải cứu gói SSH chậm và mở bind Passive FTP `0.0.0.0`.

---

## [v0.1.0] — 2026-11-27

- **Tải trực tiếp**: [`mjt-box.jar`](https://github.com/mjt-project/mjt-box/releases/download/v0.1.0/mjt-box.jar) (`146,477 bytes`)
- **SHA-256**: `664c308c2f42fe0b88205489312002f3029ea8d7399bf894d6229cfe3de85332`

### Tính năng chính
- **Dual-Mode Single JAR**: Hỗ trợ chạy song song Standalone CLI và Minecraft Server Plugin (Bukkit / CraftBukkit / SpigotMC / Paper / Purpur / Folia) kèm tự né trùng `server-port`.
- **Rootless Linux Provisioning**: Tự tải PRoot tĩnh và rootfs (`ubuntu-22.04`, `alpine-3.24`, `debian-bullseye`), giải nén nguyên tử và fallback `.tar.xz`.
- **Startup Commands & Safe Restart**: Tự chuẩn hóa Unix LF cho `startup-commands.sh` và xác nhận Có/Không khi chạy `mjt-restart` / `/mjt restart`.
- **Smart Multiplexer v4 + Mini AI + MCPE NetherNet**: Dồn kênh 3 tầng TCP/UDP hỗ trợ HTTP Path, Minecraft Java và Bedrock.

---

## Ghi nhận và Giấy phép

Mã nguồn của **MJT Box** được phát hành theo giấy phép **Apache License 2.0**. Ở chế độ runtime, phần mềm có thể tải động các thành phần mã nguồn mở từ nguồn phát hành chính thức của tác giả tương ứng:

| Thành phần | Giấy phép | Nguồn chính thức |
|---|---|---|
| PRoot | GPL-2.0 | https://github.com/proot-me/proot |
| Alpine Linux Mini RootFS | MIT | https://alpinelinux.org/downloads/ |
| Ubuntu 22.04 Base RootFS | Ubuntu / Canonical Licensing | https://ubuntu.com/download/server |
| Debian Minimal RootFS | DFSG | https://www.debian.org/ |
| Apache MINA SSHD & FtpServer | Apache-2.0 | https://mina.apache.org/ |
