---
title: "How to Enable Secure Boot on Parch Linux Using Pastor"
description: "A step-by-step guide to enabling shim-based Secure Boot on Parch Linux directly from Pastor (Parch Store), with support for GRUB, rEFInd, UKI, and btrfs."
date: "2026-12-30T12:00:00Z"
category: "Guide"
tags: ["Parch Linux", "Pastor", "Parch Store", "Secure Boot", "UEFI", "rEFInd", "GRUB"]
author: "Parch Linux Team"
featured: false
draft: false
---

Secure Boot is a UEFI feature that ensures only cryptographically signed bootloaders and kernels are allowed to start on your computer. Parch Linux now offers opt-in, shim-based Secure Boot setup through `parch-secureboot`, integrated directly into **Pastor (Parch Store)** so you can configure and maintain it without memorizing complex signing commands.

This guide walks you through enabling Secure Boot safely, step by step, including how to enroll your Machine Owner Key (MOK) and avoid common firmware pitfalls.

## Before You Begin

Check the following requirements before starting:

- Your system must be **`x86_64`** and booted in **UEFI mode** (not Legacy/CSM).
- Make sure your system is up to date (`sudo pacman -Syu`).
- Check your EFI System Partition (ESP) has enough free space (at least ~150 MB is recommended if you use UKI mode).
- **Important firmware note:** If your motherboard is in **Setup Mode** (for example, after clearing CMOS), do **not** turn on Secure Boot yet. Keep Secure Boot **disabled** during setup and key enrollment, and restore Factory/Standard keys in BIOS/UEFI before enabling Secure Boot at the end.

## Step 1: Open Secure Boot in Pastor

1. Open **Pastor (Parch Store)**.
2. Go to **System Tools** → **Maintenance & Recovery** → **Secure Boot**.
   - Alternatively, you can open it directly via the URI `pastor://secureboot`.
3. If `parch-secureboot` is not yet installed, Pastor will display an **Install `parch-secureboot`** button. Click it to install the package and wait for the view to refresh.

Once installed, the page displays your current firmware Secure Boot state (`Enabled` or `Disabled`) along with the setup options.

## Step 2: Choose Your Bootloader and Mode

Select the bootloader and boot mode that match your system:

- **GRUB (Standard GRUB mode)**
  - Uses a signed standalone GRUB loaded by `shim`, which verifies a MOK-signed kernel and GPG-signed initramfs and microcode stored under `/boot/parch-grub-secureboot/`.
  - Supports unencrypted `ext2`/`ext3`/`ext4` and `btrfs` (including subvolumes such as `/@`) for `/boot`.
- **GRUB (UKI mode)**
  - Bundles the kernel, microcode, initramfs, and `/etc/kernel/cmdline` into a single signed Unified Kernel Image (UKI) stored directly on the ESP.
  - Works with any `/boot` filesystem, including `btrfs` and LUKS-encrypted root/boot layouts.
- **rEFInd (UKI mode)**
  - Signs `refind_x64.efi` and places the signed UKI directly on the ESP (`EFI/Linux/ParchLinux.efi`), so no extra filesystem driver is needed and it works seamlessly on `btrfs`, `ext2`/`ext3`/`ext4`, and other layouts.
  - Automatically copies the `parch-minimal` theme if installed and configures `scanfor manual` so unsigned entries are hidden under Secure Boot.
  - For safety, Pastor enforces **UKI mode** whenever `rEFInd` is selected.

If your ESP is mounted at a non-standard path, you can optionally specify it; otherwise leave it on auto-detect (`/efi`, `/boot/efi`, or `/boot`).

## Step 3: Enable Secure Boot and Set a One-Time Password

1. Click **Enable Secure Boot**.
2. When prompted, enter a **one-time MOK enrollment password** and confirm it.
   - This password is **not** your Linux login password or disk encryption password.
   - You will only need to type it once on the next reboot inside **MokManager**.
3. Wait for Pastor to complete the setup. Behind the scenes, `parch-secureboot`:
   - Creates a machine-specific MOK certificate and private key in `/etc/parch-secureboot/` (or reuses existing ones if already present).
   - Builds and signs the bootloader and kernel/UKI images, verifying every signature with `sbverify`.
   - Deploys `shimx64.efi`, `mmx64.efi`, `Parch-MOK.der`, and the signed boot files to your ESP.
   - Adds a new firmware boot entry (`Parch Linux Secure Boot` or `Parch Linux Secure Boot (rEFInd)`) at the **end** of `BootOrder` so your existing default boot entry is not overwritten.
   - Queues the MOK certificate for enrollment on the next reboot.

## Step 4: Enroll Your MOK Key on Reboot

Leave Secure Boot **disabled** in your BIOS/UEFI for this reboot:

1. Restart your computer.
2. Open your firmware's **one-time boot menu** (usually `F11`, `F12`, `F8`, or `Esc` depending on your motherboard).
3. Select **Parch Linux Secure Boot** (or **Parch Linux Secure Boot (rEFInd)**).
4. The blue **MokManager** screen will appear automatically. Choose:
   - **Enroll MOK** → **Continue** → **Yes**
5. Enter the **one-time password** you created in Step 3.
6. Select **Reboot**.

## Step 5: Enable Secure Boot in BIOS/UEFI

1. Enter your BIOS/UEFI setup during reboot.
2. Open the **Security** or **Boot** → **Secure Boot** section.
3. Make sure the Secure Boot key mode is set to **Standard** (not **Setup Mode**). If your board is in Setup Mode, choose **Restore Factory Keys** or **Install Default Secure Boot Keys** first so Microsoft's UEFI CA keys (which sign `shim`) are present.
4. Set **Secure Boot** to **Enabled**.
5. Under **Boot Option Priorities**, set **Parch Linux Secure Boot** (or **Parch Linux Secure Boot (rEFInd)**) as **Boot Option #1**.
   - **Tip:** If an older unsigned `rEFInd` or `GRUB` entry stays ahead of the Parch Secure Boot entry, AMI/UEFI firmware will display a red **Secure Boot Violation: Invalid signature detected** dialog before falling back to the signed entry. Moving the Parch Secure Boot entry to #1 removes that warning.
6. Save and exit (`F10`).

## Step 6: Verify Secure Boot Status

Once back in Parch Linux, open **Pastor** → **System Tools** → **Secure Boot** (or run the CLI check):

```bash
sudo parch-secureboot status
```

A working setup reports:

```text
Secure Boot firmware state: SecureBoot enabled
Parch Secure Boot ESP: /boot/efi
Parch Secure Boot bootloader: refind
Parch Secure Boot mode: uki
Parch MOK files: present in /etc/parch-secureboot
Parch MOK enrollment: enrolled
```

## Automatic Updates

After setup, you do not need to re-sign anything manually after kernel or bootloader updates. The `parch-secureboot` package includes an ALPM hook (`/usr/share/libalpm/hooks/zzzz99-parch-secureboot.hook`) that automatically rebuilds and re-signs your boot files whenever `linux`, `linux-*`, `mkinitcpio`, `grub`, `refind`, `intel-ucode`, `amd-ucode`, `shim-signed-bin`, or `systemd-ukify` is upgraded — whether you update from Pastor or `pacman`.

You can also trigger a rebuild manually from Pastor using **Rebuild & Re-sign Boot Files**, or from a terminal with `sudo parch-secureboot update`.

## Disabling Secure Boot Safely

If you ever need to remove the Secure Boot configuration:

1. **First**, reboot into BIOS/UEFI and turn **Secure Boot** **OFF**, then boot back into Parch Linux.
2. Open **Pastor** → **System Tools** → **Secure Boot** and click **Disable Secure Boot** (or run `sudo parch-secureboot disable`).

For safety, `parch-secureboot` refuses to remove its signed EFI files while firmware Secure Boot is still enabled. Your signing keys remain preserved in `/etc/parch-secureboot/` in case you re-enable Secure Boot later.

## CLI Quick Reference

If you prefer using the terminal directly, the same actions are available via `parch-secureboot`:

```bash
sudo parch-secureboot enable
sudo parch-secureboot enable --bootloader grub --mode uki
sudo parch-secureboot enable --bootloader refind --mode uki /boot/efi
sudo parch-secureboot status
sudo parch-secureboot update
sudo parch-secureboot enroll
sudo parch-secureboot disable
```

In order, those commands enable Secure Boot with the default GRUB backend, enable GRUB in UKI mode, enable rEFInd in UKI mode (using `/boot/efi`), print the current status, rebuild and re-sign boot files, re-queue MOK enrollment, and disable Secure Boot (after turning it off in BIOS).

If you encounter an issue or want to contribute improvements, check the [parch-secureboot repository](https://github.com/parchlinux/parch-secureboot) and the [Pastor repository](https://github.com/parchlinux/pastor), or ask on the [Parch Linux Forum](https://forum.parchlinux.com).
