---
title: Lệnh quản trị /mjt & Console
description: Danh sách đầy đủ các lệnh quản trị MJT Box trong Minecraft PaperMC (mjt.admin) và cơ chế xác nhận khởi động lại an toàn.
---

Khi chạy dưới dạng Plugin trên **Bukkit / CraftBukkit / Spigot / Paper / Purpur / Folia**, mọi thao tác điều phối PRoot, mạng ảo và dịch vụ SSH/SFTP/FTP đều có thể điều khiển qua nhóm lệnh `/mjt` (quyền yêu cầu: `mjt.admin`, mặc định `OP`).

## Bảng lệnh `/mjt`

| Lệnh | Mô tả chi tiết |
|---|---|
| `/mjt status` | Hiển thị trạng thái mạng ảo, cổng SmartPlex, dịch vụ SSH/SFTP/FTP, tiến trình PRoot và đường dẫn `startup-commands.sh` |
| `/mjt setup [distro]` | Tải và giải nén PRoot cùng bản phân phối (`ubuntu-22.04`, `alpine-3.24`, `debian-bullseye`, hoặc bí danh `ubuntu`, `alpine`, `debian`) |
| `/mjt boot [distro]` | Khởi chạy môi trường PRoot Linux chạy nền |
| `/mjt exec <lệnh>` | Gửi trực tiếp một lệnh shell vào phiên PRoot đang hoạt động |
| `/mjt log [số_dòng]` | Xem các dòng log gần nhất từ tiến trình PRoot |
| `/mjt restart` | Tạo yêu cầu khởi động lại PRoot (bắt buộc xác nhận trước khi chạy lại) |
| `/mjt confirm` | Xác nhận thực thi yêu cầu `/mjt restart` đang chờ |
| `/mjt cancel` | Hủy yêu cầu `/mjt restart` đang chờ |
| `/mjt reload` | Nạp lại nóng `mjt.conf`, `startup-commands.sh`, `config/service.conf` và `config/network.json` |
| `/mjt stop-os` | Dừng an toàn tiến trình PRoot Linux đang chạy |

## Cơ chế Restart an toàn (Safe Restart Confirmation)

Cả trong shell PRoot (`mjt-restart`) lẫn trên console PaperMC (`/mjt restart`), MJT Box luôn yêu cầu xác nhận **Có/Không** (`y/n` hoặc `/mjt confirm` / `/mjt cancel`) thông qua cờ `.mjt-box/restart-request`, tránh tình huống khởi động lại đột ngột làm mất tiến trình đang chạy.
