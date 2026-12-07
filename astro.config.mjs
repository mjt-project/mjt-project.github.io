// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://mjt-project.github.io',
	vite: {
		cacheDir: '.vite-cache',
	},
	integrations: [
		starlight({
			title: 'MJT Project',
			description:
				'Tài liệu kỹ thuật cho MJT Box — Rootless PRoot Linux sandbox, máy chủ SSH/SFTP/FTP nhúng sẵn & Smart Multiplexer TCP/UDP trong một tệp Java JAR duy nhất.',
			favicon: '/favicon.svg',
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Tiếng Việt',
					lang: 'vi',
				},
				en: {
					label: 'English',
					lang: 'en',
				},
			},
			disable404Route: true,
			credits: false,
			customCss: ['./src/styles/tokens.css', './src/styles/starlight-theme.css'],
			head: [
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
				},
				{
					tag: 'link',
					attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
				},
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap',
					},
				},
			],
			components: {
				Header: './src/components/StarlightHeader.astro',
				Footer: './src/components/StarlightFooter.astro',
				MobileMenuFooter: './src/components/StarlightMobileFooter.astro',
			},
			social: [
				{
					icon: 'github',
					label: 'MJT Box on GitHub',
					href: 'https://github.com/mjt-project/mjt-box',
				},
			],
			editLink: {
				baseUrl: 'https://github.com/mjt-project/mjt-project.github.io/edit/main/',
			},
			sidebar: [
				{
					label: 'Bắt đầu với MJT Box',
					translations: { en: 'Getting Started' },
					items: [
						{ label: 'Tổng quan', translations: { en: 'Overview' }, slug: 'docs' },
						{ label: 'Cài đặt & Khởi chạy', translations: { en: 'Quickstart' }, slug: 'docs/quickstart' },
						{ label: 'Kết nối SSH, SFTP & FTP', translations: { en: 'SSH, SFTP & FTP' }, slug: 'docs/ssh-sftp-ftp' },
					],
				},
				{
					label: 'Tham chiếu kỹ thuật',
					translations: { en: 'Technical Reference' },
					items: [
						{ label: 'Cấu hình & Thư mục', translations: { en: 'Configuration & Layout' }, slug: 'docs/configuration' },
						{ label: 'Lệnh quản trị /mjt', translations: { en: 'Admin Commands (/mjt)' }, slug: 'docs/commands' },
						{ label: 'Kiến trúc & SmartPlex', translations: { en: 'Architecture & SmartPlex' }, slug: 'docs/architecture' },
						{ label: 'Nhật ký & Giấy phép', translations: { en: 'Changelog & License' }, slug: 'docs/changelog' },
					],
				},
			],
		}),
	],
});
