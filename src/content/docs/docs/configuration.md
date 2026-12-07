---
title: Cấu hình & Bố cục thư mục
description: Tham chiếu đầy đủ các khóa cấu hình trong config/service.conf, mjt.conf, config/network.json và thư mục runtime .mjt-box/.
---

Tất cả tệp cấu hình đều được tự động tạo khi khởi chạy lần đầu, hỗ trợ di chuyển tự động từ bố cục cũ (`network-config.json`, `config/server.conf`, `config/service/*`) và hỗ trợ **Hot-Reload** qua `/mjt reload`.

## 1. `config/service.conf` — Dịch vụ SSH / SFTP / FTP

| Khóa cấu hình | Mặc định | Mô tả |
|---|---|---|
| `ssh-enable`, `sftp-enable`, `ftp-enable` | `true` | Bật/tắt từng dịch vụ độc lập |
| `username`, `password` | `mjt` / *tự sinh* | Một cặp tài khoản thống nhất dùng chung cho cả SSH, SFTP và FTP |
| `smart-multiplexer-route` | `true` | Định tuyến qua cổng chung Smart Multiplexer (`false` = bind trực tiếp theo `ip`/`port`) |
| `ip` | `127.0.0.1` | Địa chỉ bind nội bộ cho các dịch vụ |
| `hostname` | *(trống)* | Tên hiển thị sau `@` trên prompt SSH (để trống hoặc `auto` = `mjt-box`) |
| `max-sessions` | `0` | Giới hạn số phiên đồng thời (`0` = không giới hạn) |
| `ssh-port`, `sftp-port`, `ftp-port` | `auto` | `auto` (ưu tiên `22`/`21`, tự fallback `2222`/`2121`) hoặc chỉ định số cổng cụ thể |
| `ssh-shell-mode` | `auto` | `auto` (dùng PRoot nếu sẵn sàng), `proot`, hoặc `host` |
| `sftp-root-dir`, `ftp-root-dir` | `auto` | `auto` (thư mục khởi chạy), `rootfs`, hoặc đường dẫn tùy chỉnh |
| `ftp-passive-ports` | `auto` | Dải cổng dữ liệu Passive FTP (mặc định `21200-21250`) |

## 2. `mjt.conf` — Hệ thống và PRoot

| Khóa cấu hình | Mặc định | Mô tả |
|---|---|---|
| `auto-boot-os` | *(trống)* | ID distro tự khởi chạy bỏ qua menu console (`alpine-3.24`, `ubuntu-22.04`, `debian-bullseye`) |
| `debian-frontend-noninteractive` | `true` | Chạy `apt` ở chế độ không tương tác trên Ubuntu/Debian |
| `force-architecture` | `auto` | Ghi đè nhận diện kiến trúc CPU (`auto`, `x86_64`, `aarch64`, `armv7`, `armhf`, `x86`) |
| `proot-seccomp` | `auto` | Bật/tắt PRoot seccomp (`auto`, `true`, `false`) |

## 3. `config/network.json` — Mạng ảo & Smart Multiplexer

Điều khiển các nhóm cấu hình chính:
- `smart_multiplexer`: `enabled`, `listen_port`, `public_host`, `public_port`, `ssh_check_timeout_ms`, `web_check_timeout_ms`.
- `ai_assistant`: cấu hình `MiniAiEngine` chấm điểm Q-Score định tuyến.
- Nhóm `tcp` (`web_port`, `minecraft_pc`, `minecraft_pe`, ...) và `udp`.
- `port_mappings`: danh sách ánh xạ chuyển tiếp TCP/UDP nội bộ (`TcpForwarder`, `UdpForwarder`).

## 4. `startup-commands.sh` & Bố cục `.mjt-box/`

`startup-commands.sh` được chuẩn hóa định dạng dòng Unix LF tự động và thực thi khi PRoot khởi động, sau đó giữ nguyên shell tương tác hoạt động.

```text
<workspace>/
├── mjt.conf                      # Cấu hình hệ thống PRoot
├── startup-commands.sh           # Kịch bản tự động chạy khi PRoot khởi động
├── config/
│   ├── service.conf              # Cấu hình SSH / SFTP / FTP thống nhất
│   ├── network.json              # Cấu hình Smart Multiplexer & TCP/UDP mapping
│   └── .keys/ssh_host_key.ser    # Khóa SSH Host Key được lưu cố định
└── .mjt-box/                     # Toàn bộ runtime & trạng thái MJT Box
    ├── profile                   # Ghi nhận distro & shell đang kích hoạt
    ├── proot-version             # Phiên bản/kiến trúc PRoot hiện tại
    ├── proot-tmp/                # Thư mục tạm PROOT_TMP_DIR
    ├── restart-request           # Cờ yêu cầu khởi động lại từ mjt-restart
    ├── jre/                      # Portable JRE (cài tự động qua start.sh)
    ├── proot/bin/proot           # Nhị phân PRoot tĩnh
    └── roots/<distro>-fs/        # Hệ thống tệp gốc Linux (vd: ubuntu-22.04-fs)
```
