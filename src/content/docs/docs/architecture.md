---
title: Kiến trúc mã nguồn & SmartPlex
description: Sơ đồ kiến trúc Java com.mjt.box.*, quy trình cấp phát PRoot nguyên tử và cơ chế dồn kênh Smart Multiplexer v4.
---

Tài liệu mô tả cấu trúc thực tế của mã nguồn **MJT Box (`v0.2.0`)** theo tệp `STRUCTER.md` trong kho lưu trữ GitHub.

## Sơ đồ module Java (`com.mjt.box`)

```text
src/main/java/
├── org/bukkit/                               # Stub compile-only cho API Bukkit/Paper (bị loại khỏi JAR)
└── com/mjt/box/
    ├── ServerMain.java                       # Entrypoint Standalone, điều phối vòng đời PRoot & dịch vụ
    ├── paper/MjtPaperPlugin.java             # Entrypoint Minecraft Plugin, lệnh /mjt & né đụng server-port
    ├── boot/HardwareProber.java              # Nhận diện OS host, kiến trúc CPU, Termux/Docker/WSL & ELF
    ├── config/
    │   ├── ConfigManager.java                # Quản lý mjt.conf
    │   ├── MjtPaths.java                     # Chuẩn hóa .mjt-box/, .mjt-box/roots/ & di chuyển cấu hình cũ
    │   └── StartupScriptManager.java         # Quản lý startup-commands.sh & cờ restart-request
    ├── registry/
    │   ├── DistroManager.java                # Đọc distro-registry.json & lọc bản phân phối theo CPU
    │   └── DistroManifest.java               # Mô hình thông tin bản phân phối Linux
    ├── provision/DistroProvisioner.java      # Cài PRoot tĩnh, tải (.part) & giải nén nguyên tử (.tmp)
    ├── engine/ProotOrchestrator.java         # Khởi chạy PRoot, shell SSH tương tác, PTY đa tầng & prompt
    ├── service/
    │   ├── ServiceType.java                  # Định danh SSH, SFTP, FTP & cổng mặc định/fallback
    │   ├── ServiceConfig.java                # Mô hình cấu hình dịch vụ & tên prompt
    │   ├── ServiceConfigManager.java         # Tạo, nạp, di chuyển & thống nhất tài khoản config/service.conf
    │   ├── EmbeddedSshSftpServer.java        # Máy chủ SSH + SFTP nhúng (Apache MINA SSHD)
    │   ├── EmbeddedFtpServer.java            # Máy chủ FTP nhúng (Apache FtpServer)
    │   └── ServiceManager.java               # Điều phối vòng đời dịch vụ, Hot-Reload & endpoint SmartPlex
    ├── network/
    │   ├── VirtualNetworkManager.java        # Điều phối port mapping, Minecraft Router & Hot-Reload mạng
    │   ├── NetworkConfig.java                # Đọc/ghi & di chuyển config/network.json
    │   ├── SimpleJsonParser.java             # Bộ phân tích JSON thuần Java
    │   ├── TcpForwarder.java / UdpForwarder.java
    │   ├── MinecraftRouter.java
    │   └── multiplexer/
    │       ├── SmartMultiplexer.java         # Bộ dồn kênh TCP + UDP 3 tầng (Service → Web → Other)
    │       ├── ProtocolSniffer.java          # Nhận diện giao thức SSH, FTP, HTTP, TLS, Minecraft
    │       ├── MiniAiEngine.java             # Phân loại lưu lượng & chấm điểm Q-Score
    │       └── NetherNetHelper.java          # Viết lại SDP ICE & relay UDP cho Minecraft Bedrock
    └── ui/
        ├── ConsoleColors.java
        ├── ConsoleMenu.java
        └── OutputLogger.java                 # Chuẩn hóa log tiến trình 10%/25% cho Web Panel & Console
```

## Smart Multiplexer v4 hoạt động như thế nào?

Khi triển khai trên môi trường chỉ cấp **1 cổng TCP/UDP công khai**, `SmartMultiplexer` lắng nghe tại cổng chính và chuyển gói đầu tiên qua `ProtocolSniffer` theo 3 tầng ưu tiên:

1. **Tầng 1 (Service)**: nhận diện tách biệt `SSH` / `SFTP` và `FTP` (kèm cơ chế giải cứu gói SSH gửi chậm), chuyển tiếp tới `EmbeddedSshSftpServer` hoặc `EmbeddedFtpServer`.
2. **Tầng 2 (Web)**: nhận diện lưu lượng `HTTP` / `TLS`, định tuyến tới `tcp.web_port` theo path, group hoặc `web_main`.
3. **Tầng 3 (Gaming & Other)**: định tuyến `minecraft_pc`, `minecraft_pe` và giao thức khác bằng Round-Robin kết hợp `MiniAiEngine` Q-Score, kèm `NetherNetHelper` xử lý RakNet / SDP ICE UDP relay cho Minecraft Bedrock.

## Độ tin cậy khi cấp phát PRoot RootFS

`DistroProvisioner` tải tệp về phần mở rộng tạm `.part`, giải nén nguyên tử trong `.tmp`, và kiểm tra `isRootfsHealthy(...)` (bao gồm cấu trúc `usrmerge`). Nếu hệ thống host thiếu lệnh `xz`, MJT Box tự động dự phòng theo chuỗi `busybox unxz` → `python3 lzma` → static BusyBox `x86_64`.
