export const ORG = {
	name: 'MJT Project',
	handle: 'mjt-project',
	url: 'https://github.com/mjt-project',
	website: 'https://mjt-project.github.io',
	avatarUrl: 'https://avatars.githubusercontent.com/u/292283681?v=4',
	location: 'Vietnam',
	founded: '2026-06-10',
	license: 'Apache-2.0',
	maintainer: {
		name: 'Phương Nguyễn',
		handle: 'simonphuongnguyen',
		url: 'https://github.com/simonphuongnguyen',
	},
} as const;

export const REPO = {
	name: 'mjt-box',
	displayName: 'MJT Box',
	fullName: 'mjt-project/mjt-box',
	url: 'https://github.com/mjt-project/mjt-box',
	releasesUrl: 'https://github.com/mjt-project/mjt-box/releases',
	issuesUrl: 'https://github.com/mjt-project/mjt-box/issues',
	licenseUrl: 'https://github.com/mjt-project/mjt-box/blob/main/LICENSE',
	changelogUrl: 'https://github.com/mjt-project/mjt-box/blob/main/CHANGELOG.md',
	structureUrl: 'https://github.com/mjt-project/mjt-box/blob/main/STRUCTER.md',
	language: 'Java',
	javaTarget: 'Java 11+',
	javaRecommended: 'Java 17+',
	mavenVersion: 'Maven 3.8+',
	latestVersion: '0.2.0',
	latestTag: 'v0.2.0',
} as const;

export interface ReleaseInfo {
	tag: string;
	version: string;
	date: string;
	jarName: string;
	jarUrl: string;
	sha256Url: string;
	sha256: string;
	sizeBytes: number;
	sizeLabel: string;
	latest?: boolean;
	highlightsVi: string[];
	highlightsEn: string[];
}

export const RELEASES: ReleaseInfo[] = [
	{
		tag: 'v0.2.0',
		version: '0.2.0',
		date: '2026-12-07',
		jarName: 'mjt-box_0.2.0.jar',
		jarUrl: 'https://github.com/mjt-project/mjt-box/releases/download/v0.2.0/mjt-box_0.2.0.jar',
		sha256Url: 'https://github.com/mjt-project/mjt-box/releases/download/v0.2.0/mjt-box_0.2.0.jar.sha256',
		sha256: '52aaff2ba91c86401396ed4b80b39852b51bfbb58ec9f96444c39d0b437ad7d1',
		sizeBytes: 3669085,
		sizeLabel: '3.50 MiB',
		latest: true,
		highlightsVi: [
			'Nhúng sẵn máy chủ SSH / SFTP (Apache MINA SSHD 2.14.0) và FTP (Apache FtpServer 1.2.1) vào single shaded JAR.',
			'Tệp cấu hình thống nhất config/service.conf và config/network.json với cơ chế tự động di chuyển cấu hình cũ.',
			'Gom toàn bộ runtime & rootfs vào thư mục .mjt-box/ gọn gàng (proot, roots, jre, profile, restart-request).',
			'PTY đa tầng (guest-python3 → host-python3 → script → pipe) hỗ trợ Ctrl+C, Ctrl+L và lịch sử mũi tên.',
			'Smart Multiplexer v4 tách riêng nhận diện SSH/SFTP và FTP ở Tầng 1, ổn định cho panel chỉ mở 1 cổng.',
		],
		highlightsEn: [
			'Embedded SSH / SFTP (Apache MINA SSHD 2.14.0) and FTP (Apache FtpServer 1.2.1) inside one shaded JAR.',
			'Unified config/service.conf and config/network.json with automatic migration from legacy layouts.',
			'Consolidated runtime state under .mjt-box/ (proot, roots, portable jre, profile, restart flags).',
			'Multi-tier PTY allocation (guest-python3 → host-python3 → script → pipe) with Ctrl+C, Ctrl+L, and history.',
			'Smart Multiplexer v4 with separated Tier-1 SSH/SFTP vs FTP detection and slow-packet rescue for single-port hosts.',
		],
	},
	{
		tag: 'v0.1.0',
		version: '0.1.0',
		date: '2026-11-27',
		jarName: 'mjt-box.jar',
		jarUrl: 'https://github.com/mjt-project/mjt-box/releases/download/v0.1.0/mjt-box.jar',
		sha256Url: 'https://github.com/mjt-project/mjt-box/releases/download/v0.1.0/mjt-box.jar.sha256',
		sha256: '664c308c2f42fe0b88205489312002f3029ea8d7399bf894d6229cfe3de85332',
		sizeBytes: 146477,
		sizeLabel: '143 KiB',
		highlightsVi: [
			'Kiến trúc Dual-Mode Single JAR chạy độc lập (Standalone) hoặc làm Plugin cho Bukkit / Spigot / Paper / Purpur / Folia.',
			'Cấp phát Rootless PRoot Linux tự động (Ubuntu 22.04, Alpine 3.24, Debian Bullseye) và giải nén nguyên tử.',
			'Tự tránh xung đột server-port trên PaperMC và hỗ trợ startup-commands.sh + xác nhận restart an toàn.',
			'Smart Multiplexer v4 + Mini AI Q-Score + NetherNetHelper SDP ICE UDP relay cho Minecraft Bedrock.',
		],
		highlightsEn: [
			'Dual-Mode Single JAR supporting Standalone CLI and Minecraft server plugins (Bukkit / Spigot / Paper / Purpur / Folia).',
			'Automatic rootless PRoot Linux provisioning (Ubuntu 22.04, Alpine 3.24, Debian Bullseye) with atomic extraction.',
			'Automatic PaperMC server-port collision avoidance, startup-commands.sh automation, and confirmed restarts.',
			'Smart Multiplexer v4 + Mini AI Q-Score routing + NetherNetHelper SDP ICE UDP relay for Minecraft Bedrock.',
		],
	},
];

export const DISTROS = [
	{
		id: 'ubuntu-22.04',
		name: 'Ubuntu 22.04',
		alias: 'ubuntu',
		license: 'Ubuntu / Canonical',
		noteVi: 'Tương thích APT rộng rãi, phù hợp chạy công cụ dev, Python, Node.js và dịch vụ nền.',
		noteEn: 'Broad APT ecosystem for general developer tooling, Python, Node.js, and background runtimes.',
	},
	{
		id: 'alpine-3.24',
		name: 'Alpine 3.24',
		alias: 'alpine',
		license: 'MIT',
		noteVi: 'Mini RootFS siêu nhẹ, khởi tạo nhanh; được hỗ trợ bọc PTY qua host-python3 khi thiếu Python guest.',
		noteEn: 'Ultra-lightweight Mini RootFS with fast provisioning and host-python3 PTY wrapping support.',
	},
	{
		id: 'debian-bullseye',
		name: 'Debian Bullseye',
		alias: 'debian',
		license: 'DFSG',
		noteVi: 'Minimal RootFS ổn định, phù hợp môi trường panel hạn chế tài nguyên.',
		noteEn: 'Minimal Debian RootFS tuned for stability on resource-constrained container panels.',
	},
] as const;

export const SHADED_LIBRARIES = [
	{ name: 'Apache MINA SSHD', version: '2.14.0', packagePath: 'com.mjt.box.libs.sshd', role: 'Embedded SSH & SFTP Server' },
	{ name: 'Apache FtpServer', version: '1.2.1', packagePath: 'com.mjt.box.libs.ftpserver', role: 'Embedded FTP Server (PASV)' },
	{ name: 'SLF4J + NOP', version: '2.0.16', packagePath: 'com.mjt.box.libs.slf4j', role: 'Relocated logging without Paper conflicts' },
	{ name: 'JUnit Jupiter', version: '5.10.3', packagePath: 'test scope', role: 'ServiceIntegrationTest suite' },
] as const;

export const UPSTREAM_CREDITS = [
	{ component: 'PRoot', license: 'GPL-2.0', url: 'https://github.com/proot-me/proot' },
	{ component: 'Alpine Linux Mini RootFS', license: 'MIT', url: 'https://alpinelinux.org/downloads/' },
	{ component: 'Ubuntu 22.04 Base RootFS', license: 'Ubuntu / Canonical Licensing', url: 'https://ubuntu.com/download/server' },
	{ component: 'Debian Minimal RootFS', license: 'DFSG', url: 'https://www.debian.org/' },
	{ component: 'Apache MINA SSHD & FtpServer', license: 'Apache-2.0', url: 'https://mina.apache.org/' },
] as const;

export const PAPER_COMMANDS = [
	{ cmd: '/mjt status', descVi: 'Xem trạng thái mạng ảo, cổng SmartPlex, dịch vụ SSH/SFTP/FTP và PRoot.', descEn: 'Inspect virtual network status, SmartPlex port, SSH/SFTP/FTP services, and PRoot state.' },
	{ cmd: '/mjt setup [distro]', descVi: 'Tải và khởi tạo PRoot Linux (ubuntu-22.04, alpine-3.24, debian-bullseye).', descEn: 'Download and initialize PRoot Linux (ubuntu-22.04, alpine-3.24, debian-bullseye).' },
	{ cmd: '/mjt boot [distro]', descVi: 'Khởi chạy PRoot Linux chạy nền.', descEn: 'Start the configured PRoot Linux environment in the background.' },
	{ cmd: '/mjt exec <command>', descVi: 'Gửi trực tiếp lệnh vào shell PRoot đang chạy.', descEn: 'Send a command directly to the active PRoot shell session.' },
	{ cmd: '/mjt log [lines]', descVi: 'Xem các dòng nhật ký gần nhất từ PRoot.', descEn: 'Display the latest log lines from the PRoot process.' },
	{ cmd: '/mjt restart', descVi: 'Yêu cầu khởi động lại PRoot (xác nhận bằng /mjt confirm hoặc /mjt cancel).', descEn: 'Request a PRoot restart (requires /mjt confirm or /mjt cancel).' },
	{ cmd: '/mjt reload', descVi: 'Nạp lại nóng mjt.conf, startup-commands.sh, config/service.conf và config/network.json.', descEn: 'Hot-reload mjt.conf, startup-commands.sh, config/service.conf, and config/network.json.' },
	{ cmd: '/mjt stop-os', descVi: 'Dừng tiến trình PRoot Linux đang hoạt động.', descEn: 'Stop the currently running PRoot Linux container process.' },
] as const;

export const CONFIG_SNIPPETS = {
	serviceConf: `# config/service.conf
ssh-enable=true
sftp-enable=true
ftp-enable=true
username=mjt
password=<auto-generated>
smart-multiplexer-route=true
ip=127.0.0.1
hostname=
max-sessions=0
ssh-port=auto
sftp-port=auto
ftp-port=auto
ssh-shell-mode=auto
sftp-root-dir=auto
ftp-root-dir=auto
ftp-passive-ports=auto`,
	mjtConf: `# mjt.conf
auto-boot-os=
debian-frontend-noninteractive=true
force-architecture=auto
proot-seccomp=auto`,
	networkJson: `{
  "smart_multiplexer": {
    "enabled": true,
    "listen_port": 25565,
    "public_host": "auto",
    "public_port": 25565,
    "ssh_check_timeout_ms": 250,
    "web_check_timeout_ms": 150
  },
  "tcp": {
    "web_port": 8080,
    "minecraft_pc": 25566
  },
  "udp": {
    "minecraft_pe": 19132
  },
  "port_mappings": []
}`,
	layoutTree: `<workspace>/
├── mjt.conf                      # Cấu hình hệ thống PRoot
├── startup-commands.sh           # Kịch bản tự chạy khi PRoot boot
├── config/
│   ├── service.conf              # Tài khoản & cổng SSH / SFTP / FTP
│   ├── network.json              # Smart Multiplexer & TCP/UDP mapping
│   └── .keys/ssh_host_key.ser    # Khóa SSH Host Key cố định
└── .mjt-box/                     # Toàn bộ runtime & trạng thái
    ├── profile                   # Distro & shell đang kích hoạt
    ├── proot-version             # Kiến trúc / phiên bản PRoot
    ├── proot-tmp/                # PROOT_TMP_DIR
    ├── restart-request           # Cờ yêu cầu mjt-restart
    ├── jre/                      # Portable Temurin JRE 21
    ├── proot/bin/proot           # Nhị phân PRoot tĩnh
    └── roots/<distro>-fs/        # RootFS (ubuntu-22.04-fs, ...)`,
} as const;
