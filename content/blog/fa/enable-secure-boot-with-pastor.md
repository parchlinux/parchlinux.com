---
title: "آموزش فعال‌سازی Secure Boot در پارچ لینوکس با پاستور (پارچ استور)"
description: "راهنمای قدم‌به‌قدم فعال‌سازی Secure Boot مبتنی بر shim در پارچ لینوکس از طریق پاستور (پارچ استور) با پشتیبانی از GRUB، rEFInd، UKI و فایل‌سیستم btrfs."
date: "2026-12-30T12:00:00Z"
category: "آموزش"
tags: ["پارچ لینوکس", "پاستور", "پارچ استور", "Secure Boot", "UEFI", "rEFInd", "GRUB"]
author: "تیم پارچ لینوکس"
featured: false
draft: false
---

**Secure Boot** یکی از قابلیت‌های UEFI است که مطمئن می‌شود فقط بوت‌لودرها و کرنل‌های امضاشده و معتبر اجازه اجرا روی سیستم شما را داشته باشند. پارچ لینوکس اکنون با کمک ابزار `parch-secureboot` امکان فعال‌سازی اختیاری (opt-in) Secure Boot مبتنی بر `shim` را فراهم کرده است و این قابلیت مستقیم داخل **پاستور (پارچ استور)** قرار دارد تا بدون نیاز به حفظ کردن دستورهای پیچیده امضا، آن را راه‌اندازی و مدیریت کنید.

در این راهنما به‌صورت قدم‌به‌قدم یاد می‌گیرید چطور Secure Boot را به‌شکل ایمن فعال کنید، کلید MOK خود را ثبت کنید و از خطاهای رایج BIOS/UEFI جلوگیری کنید.

## پیش‌نیازها و نکات مهم قبل از شروع

قبل از شروع، موارد زیر را بررسی کنید:

- سیستم شما باید **`x86_64`** باشد و در حالت **UEFI** بوت شده باشد (نه Legacy/CSM).
- بهتر است سیستم کاملاً به‌روز باشد (`sudo pacman -Syu`).
- مطمئن شوید پارتیشن ESP فضای آزاد کافی دارد (در حالت UKI حداقل حدود ۱۵۰ مگابایت پیشنهاد می‌شود).
- **نکته‌ی حیاتی درباره‌ی مادربرد:** اگر BIOS شما در حالت **Setup Mode** است (مثلاً بعد از ریست CMOS)، **فعلاً Secure Boot را روشن نکنید**. در طول مراحل راه‌اندازی و ثبت کلید، Secure Boot باید **خاموش** بماند و قبل از روشن کردن آن در پایان، کلیدهای استاندارد کارخانه را بازیابی کنید.

## قدم ۱: باز کردن بخش Secure Boot در پاستور

1. برنامه **پاستور (پارچ استور)** را باز کنید.
2. به مسیر **System Tools** ← **Maintenance & Recovery** ← **Secure Boot** بروید.
   - همچنین می‌توانید این صفحه را مستقیم با نشانی `pastor://secureboot` باز کنید.
3. اگر بسته‌ی `parch-secureboot` هنوز نصب نباشد، دکمه‌ی **Install `parch-secureboot`** نمایش داده می‌شود. روی آن بزنید تا بسته نصب شود و صفحه خودکار به‌روز شود.

پس از نصب، وضعیت فعلی Secure Boot در فریمور (`Enabled` یا `Disabled`) همراه با گزینه‌های راه‌اندازی نمایش داده می‌شود.

## قدم ۲: انتخاب بوت‌لودر و حالت بوت

بوت‌لودر و مود متناسب با سیستم خود را انتخاب کنید:

- **GRUB (حالت Standard GRUB)**
  - یک GRUB مستقل و امضاشده را از طریق `shim` بارگذاری می‌کند و کرنل امضاشده با MOK به همراه initramfs و microcode امضاشده با GPG را از `/boot/parch-grub-secureboot/` اجرا می‌کند.
  - از `/boot` با فایل‌سیستم `ext2`/`ext3`/`ext4` و `btrfs` (شامل subvolumeها مثل `/@`) به‌صورت رمزگذاری‌نشده پشتیبانی می‌کند.
- **GRUB (حالت UKI)**
  - کرنل، microcode، initramfs و `/etc/kernel/cmdline` را داخل یک فایل امضاشده‌ی واحد (UKI) روی پارتیشن ESP قرار می‌دهد.
  - با هر نوع فایل‌سیستم `/boot` (از جمله `btrfs` و چیدمان‌های رمزگذاری‌شده با LUKS) کار می‌کند.
- **rEFInd (حالت UKI)**
  - فایل `refind_x64.efi` را امضا می‌کند و UKI امضاشده را مستقیم روی ESP (`EFI/Linux/ParchLinux.efi`) می‌گذارد؛ بنابراین هیچ نیازی به درایور فایل‌سیستم اضافی نیست و روی `btrfs`، `ext2`/`ext3`/`ext4` و سایر فایل‌سیستم‌ها بدون مشکل کار می‌کند.
  - اگر تم `parch-minimal` نصب باشد آن را به‌صورت خودکار کپی می‌کند و `scanfor manual` را فعال می‌گذارد تا ورودی‌های امضانشده در حالت Secure Boot نمایش داده نشوند.
  - برای حفظ امنیت، هنگام انتخاب `rEFInd` حالت **UKI** به‌صورت خودکار اجباری می‌شود.

اگر پارتیشن ESP شما در مسیر غیرمعمولی مانت شده است، می‌توانید آن را دستی وارد کنید؛ در غیر این صورت آن را روی تشخیص خودکار (`/efi`، `/boot/efi` یا `/boot`) بگذارید.

## قدم ۳: فعال‌سازی و تعیین رمز یک‌بارمصرف MOK

1. روی دکمه‌ی **Enable Secure Boot** کلیک کنید.
2. هنگامی که برنامه درخواست کرد، یک **رمز یک‌بارمصرف برای ثبت MOK** وارد و تأیید کنید.
   - این رمز، رمز ورود به لینوکس یا رمز رمزنگاری دیسک شما **نیست**.
   - فقط یک بار در ریبوت بعدی داخل محیط **MokManager** آن را وارد می‌کنید.
3. صبر کنید تا عملیات کامل شود. در پس‌زمینه `parch-secureboot` این کارها را انجام می‌دهد:
   - کلید و گواهی اختصاصی ماشین (MOK) را در `/etc/parch-secureboot/` می‌سازد (یا اگر از قبل وجود داشته باشد از همان استفاده می‌کند).
   - بوت‌لودر و ایمیج‌های کرنل/UKI را می‌سازد، امضا می‌کند و امضای همه‌ی آن‌ها را با `sbverify` بررسی می‌کند.
   - فایل‌های `shimx64.efi`، `mmx64.efi`، `Parch-MOK.der` و فایل‌های بوت امضاشده را روی ESP قرار می‌دهد.
   - یک ورودی بوت جدید (`Parch Linux Secure Boot` یا `Parch Linux Secure Boot (rEFInd)`) به **انتهای** `BootOrder` اضافه می‌کند تا ورودی پیش‌فرض فعلی شما تغییر نکند.
   - گواهی MOK را در صف ثبت برای ریبوت بعدی قرار می‌دهد.

## قدم ۴: ثبت کلید MOK در ریبوت بعدی

برای این ریبوت، Secure Boot را همچنان در BIOS **خاموش** نگه دارید:

1. سیستم را ریبوت کنید.
2. منوی بوت یک‌بارمصرف مادربرد (معمولاً `F11`، `F12`، `F8` یا `Esc`) را باز کنید.
3. گزینه‌ی **Parch Linux Secure Boot** (یا **Parch Linux Secure Boot (rEFInd)**) را انتخاب کنید.
4. صفحه‌ی آبی **MokManager** ظاهر می‌شود. این مسیر را انتخاب کنید:
   - **Enroll MOK** ← **Continue** ← **Yes**
5. **رمز یک‌بارمصرفی** را که در قدم ۳ ساختید وارد کنید.
6. گزینه‌ی **Reboot** را بزنید.

## قدم ۵: روشن کردن Secure Boot در BIOS/UEFI

1. هنگام بالا آمدن سیستم وارد تنظیمات BIOS/UEFI شوید.
2. به بخش **Security** یا **Boot** ← **Secure Boot** بروید.
3. مطمئن شوید حالت کلیدها روی **Standard** است (نه **Setup Mode**). اگر سیستم در Setup Mode بود، ابتدا گزینه‌ی **Restore Factory Keys** یا **Install Default Secure Boot Keys** را بزنید تا کلیدهای رسمی Microsoft UEFI CA (که `shim` را امضا کرده‌اند) بارگذاری شوند.
4. گزینه‌ی **Secure Boot** را روی **Enabled** بگذارید.
5. در بخش **Boot Option Priorities**، گزینه‌ی **Parch Linux Secure Boot** (یا **Parch Linux Secure Boot (rEFInd)**) را روی **Boot Option #1** قرار دهید.
   - **نکته‌ی مهم:** اگر یک ورودی قدیمی و امضانشده‌ی `rEFInd` یا `GRUB` قبل از ورودی Secure Boot باقی بماند، فریمور مادربرد یک پنجره‌ی قرمز **Secure Boot Violation: Invalid signature detected** نشان می‌دهد و بعد سراغ ورودی امضاشده می‌رود. قرار دادن ورودی Secure Boot در جایگاه اول این خطا را کاملاً برطرف می‌کند.
6. تنظیمات را ذخیره کرده و خارج شوید (`F10`).

## قدم ۶: بررسی نهایی وضعیت

پس از بالا آمدن پارچ لینوکس، دوباره به **پاستور** ← **System Tools** ← **Secure Boot** بروید یا دستور زیر را در ترمینال اجرا کنید:

```bash
sudo parch-secureboot status
```

در یک راه‌اندازی سالم، خروجی شبیه این خواهد بود:

```text
Secure Boot firmware state: SecureBoot enabled
Parch Secure Boot ESP: /boot/efi
Parch Secure Boot bootloader: refind
Parch Secure Boot mode: uki
Parch MOK files: present in /etc/parch-secureboot
Parch MOK enrollment: enrolled
```

## به‌روزرسانی خودکار پس از آپدیت کرنل

پس از راه‌اندازی، دیگر نیازی نیست بعد از آپدیت کرنل یا بوت‌لودر فایل‌ها را دستی امضا کنید. بسته‌ی `parch-secureboot` یک هوک ALPM (`/usr/share/libalpm/hooks/zzzz99-parch-secureboot.hook`) دارد که با هر بار نصب یا به‌روزرسانی بسته‌های `linux`، `linux-*`، `mkinitcpio`، `grub`، `refind`، `intel-ucode`، `amd-ucode`، `shim-signed-bin` و `systemd-ukify` فایل‌های بوت را به‌صورت خودکار بازسازی و دوباره امضا می‌کند — چه از طریق پاستور آپدیت کنید و چه با `pacman`.

همچنین در هر زمان می‌توانید از طریق دکمه‌ی **Rebuild & Re-sign Boot Files** در پاستور یا دستور `sudo parch-secureboot update` در ترمینال این کار را دستی انجام دهید.

## غیرفعال‌سازی ایمن Secure Boot

اگر زمانی خواستید پیکربندی Secure Boot را حذف کنید:

1. **اول** وارد BIOS/UEFI شوید، **Secure Boot** را **خاموش** کنید و دوباره وارد پارچ لینوکس شوید.
2. در **پاستور** ← **System Tools** ← **Secure Boot** روی **Disable Secure Boot** بزنید (یا دستور `sudo parch-secureboot disable` را اجرا کنید).

برای امنیت سیستم، `parch-secureboot` تا وقتی Secure Boot در فریمور روشن است اجازه حذف فایل‌های EFI امضاشده را نمی‌دهد. کلیدهای امضا نیز در `/etc/parch-secureboot/` حفظ می‌شوند تا در صورت فعال‌سازی مجدد دوباره قابل استفاده باشند.

## مرجع سریع خط فرمان

اگر ترجیح می‌دهید از ترمینال استفاده کنید، همه‌ی عملیات‌ها با `parch-secureboot` در دسترس هستند:

```bash
sudo parch-secureboot enable
sudo parch-secureboot enable --bootloader grub --mode uki
sudo parch-secureboot enable --bootloader refind --mode uki /boot/efi
sudo parch-secureboot status
sudo parch-secureboot update
sudo parch-secureboot enroll
sudo parch-secureboot disable
```

به ترتیب، این دستورها Secure Boot را با GRUB پیش‌فرض، GRUB در حالت UKI و rEFInd در حالت UKI (با مسیر `/boot/efi`) فعال می‌کنند، وضعیت را نمایش می‌دهند، فایل‌های بوت را بازسازی و دوباره امضا می‌کنند، MOK را دوباره در صف ثبت قرار می‌دهند و (پس از خاموش کردن Secure Boot در BIOS) آن را غیرفعال می‌کنند.

برای مشاهده کد منبع، گزارش باگ یا مشارکت می‌توانید به [مخزن parch-secureboot](https://github.com/parchlinux/parch-secureboot) و [مخزن پاستور](https://github.com/parchlinux/pastor) سر بزنید یا در [انجمن پارچ لینوکس](https://forum.parchlinux.com) مطرح کنید.
