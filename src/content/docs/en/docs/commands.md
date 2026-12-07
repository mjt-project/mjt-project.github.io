---
title: Admin Commands (/mjt)
description: Reference for MJT Box PaperMC plugin commands (mjt.admin) and the confirmed safe restart flow.
---

When loaded as a plugin on **Bukkit / CraftBukkit / Spigot / Paper / Purpur / Folia**, MJT Box exposes the `/mjt` command group (requires `mjt.admin` permission, granted to `OP` by default).

## `/mjt` Command Reference

| Command | Description |
|---|---|
| `/mjt status` | Shows virtual network status, SmartPlex port, SSH/SFTP/FTP service state, PRoot status, and `startup-commands.sh` path |
| `/mjt setup [distro]` | Downloads and initializes PRoot Linux (`ubuntu-22.04`, `alpine-3.24`, `debian-bullseye`, or aliases `ubuntu`, `alpine`, `debian`) |
| `/mjt boot [distro]` | Starts the PRoot Linux guest in the background |
| `/mjt exec <command>` | Sends a shell command directly into the running PRoot session |
| `/mjt log [lines]` | Prints recent log lines from the PRoot guest |
| `/mjt restart` | Requests a PRoot restart (requires explicit confirmation) |
| `/mjt confirm` | Confirms and executes a pending `/mjt restart` |
| `/mjt cancel` | Cancels a pending `/mjt restart` |
| `/mjt reload` | Hot-reloads `mjt.conf`, `startup-commands.sh`, `config/service.conf`, and `config/network.json` |
| `/mjt stop-os` | Gracefully stops the running PRoot Linux process |

## Safe Restart Confirmation

Both `mjt-restart` (inside PRoot) and `/mjt restart` (on PaperMC) enforce a **Yes/No confirmation** step (`y/n` or `/mjt confirm` / `/mjt cancel`) backed by `.mjt-box/restart-request` to prevent accidental downtime.
