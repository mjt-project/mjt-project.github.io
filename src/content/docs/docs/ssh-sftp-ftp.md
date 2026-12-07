---
title: Kết nối SSH, SFTP & FTP
description: Hướng dẫn kết nối terminal SSH với PTY đa tầng và truyền tệp qua FileZilla SFTP/FTP trên máy chủ chỉ mở 1 cổng.
---

Từ phiên bản **v0.2.0**, MJT Box nhúng sẵn máy chủ **Apache MINA SSHD (2.14.0)** và **Apache FtpServer (1.2.1)** ngay bên trong JAR, không cần cài thêm `openssh-server` hay `vsftpd` bên trong Linux guest.

## Thông tin đăng nhập mặc định

- **Username mặc định**: `mjt` (cấu hình trong `config/service.conf`)
- **Password**: tự động sinh ngẫu nhiên khi khởi tạo lần đầu và lưu trong `config/service.conf`
- **Thư mục HOME mặc định (`~`)**: thư mục gốc khởi chạy MJT Box (`/workspace`)

## Kết nối Terminal qua SSH

```bash
ssh mjt@<ip-hoac-ten-mien> -p <cong-smartplex>
```

Các tính năng terminal hỗ trợ trong phiên SSH:
- **PTY đa tầng**: tự động cấp phát PTY thật theo thứ tự `guest-python3` → `host-python3` (bọc ngoài PRoot cho các rootfs tối giản như Alpine) → `script` → `pipe` fallback.
- **Dấu nhắc chuẩn**: `<username>@mjt-box:<cwd>$ ` (có thể tùy chỉnh hậu tố máy chủ bằng khóa `hostname=` trong `config/service.conf`).
- **Tín hiệu điều khiển**: hỗ trợ `Ctrl+C` (`SIGINT` gửi tới tiến trình con), `Ctrl+L` xóa màn hình và phím mũi tên ↑/↓ xem lịch sử lệnh trên cả PTY thật lẫn chế độ Pipe fallback.
- Gõ `exit` để thoát phiên SSH.

## Kết nối FileZilla (SFTP / FTP)

### SFTP (Khuyên dùng cho môi trường chỉ mở 1 cổng)

Trên các panel như **Pterodactyl**, **OuiPanel** hoặc NAT chỉ mở 1 cổng duy nhất, hãy dùng **SFTP** qua cùng cổng Smart Multiplexer:

- **Host**: `sftp://<ip-hoac-ten-mien>` *(hoặc chọn Protocol: `SFTP - SSH File Transfer Protocol`)*
- **Port**: cổng SmartPlex (hoặc `sftp-port` nếu tắt `smart-multiplexer-route`)
- **Username / Password**: lấy từ `config/service.conf`

### FTP truyền thống (`ftp://`)

FTP yêu cầu mở thêm dải cổng dữ liệu **Passive** (mặc định `21200-21250`, chỉnh bằng `ftp-passive-ports`).
- Smart Multiplexer v4 đã hỗ trợ bind Passive FTP trên `0.0.0.0` và bỏ kiểm tra lệch IP nguồn khi đi qua lớp định tuyến nội bộ.
- Tuy nhiên, nếu tường lửa hoặc nhà cung cấp panel chỉ mở đúng **1 cổng duy nhất**, lệnh `PASV` / `MLSD` của FTP sẽ bị timeout do cổng dữ liệu bị chặn — khi đó hãy chuyển sang dùng **SFTP** trên cổng SmartPlex.
