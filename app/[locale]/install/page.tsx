import type { Metadata } from "next";
import { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { use } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Download, ShieldCheck, Terminal, Usb } from "lucide-react";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isFa = locale === "fa";

  const title = isFa
    ? "راهنمای نصب پارچ لینوکس | Parch GNU/Linux"
    : "Install Guide | Parch GNU/Linux";
  const description = isFa
    ? "راهنمای گام‌به‌گام نصب پارچ لینوکس: پیش‌نیازهای سخت‌افزاری، بررسی چکسام ISO، ساخت فلش بوتیبل با Ventoy و Rufus، پارتیشن‌بندی Btrfs و اولین به‌روزرسانی."
    : "Step-by-step Parch Linux installation guide: hardware requirements, ISO verification, creating a bootable USB with Ventoy or Rufus, Calamares setup, and first update.";

  return {
    title,
    description,
    alternates: {
      canonical: `https://parchlinux.com/${locale}/install`,
      languages: {
        en: "https://parchlinux.com/en/install",
        fa: "https://parchlinux.com/fa/install",
        "x-default": "https://parchlinux.com/en/install",
      },
    },
    openGraph: {
      title,
      description,
      url: `https://parchlinux.com/${locale}/install`,
      siteName: "Parch GNU/Linux",
      locale: isFa ? "fa_IR" : "en_US",
      type: "article",
      images: [
        {
          url: "https://parchlinux.com/images/sitep1.webp",
          width: 1200,
          height: 675,
          alt: isFa ? "راهنمای نصب پارچ لینوکس" : "Parch Linux Install Guide",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://parchlinux.com/images/sitep1.webp"],
    },
  };
}

export default function InstallPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const isFa = locale === "fa";
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const steps = isFa
    ? [
        {
          num: "01",
          title: "انتخاب و دانلود فایل ISO",
          body: "به صفحه دانلود بروید و میزکار دلخواه خود را انتخاب کنید: KDE Plasma برای امکانات کامل، GNOME برای محیط مینیمال، XFCE برای سیستم‌های سبک‌تر، یا Hyprland (کاندید انتشار) برای پنجره‌چین کاشی‌کار.",
        },
        {
          num: "02",
          title: "بررسی اصالت فایل (Checksum)",
          body: "پیش از رایت روی فلش، چکسام فایل دانلودشده را بررسی کنید تا از سلامت فایل مطمئن شوید. در لینوکس با دستور md5sum و در ویندوز با Get-FileHash مقدار خروجی را با کارت دانلود مقایسه کنید.",
        },
        {
          num: "03",
          title: "ساخت فلش مموری بوتیبل (حداقل ۴ گیگابایت)",
          body: "روی ویندوز و لینوکس می‌توانید از Ventoy (کافی است فایل ISO را داخل فلش کپی کنید)، Rufus (در حالت DD Image) یا BalenaEtcher استفاده کنید. در لینوکس دستور dd نیز مستقیماً قابل استفاده است.",
        },
        {
          num: "04",
          title: "تنظیمات بایوس / UEFI و بوت زنده",
          body: "پیش از بوت، در تنظیمات UEFI/BIOS گزینه Secure Boot را موقتاً غیرفعال کنید. سپس کلید منوی بوت دستگاه (معمولاً F12، F11، F8 یا Esc) را بزنید و فلش را انتخاب کنید. می‌توانید پیش از نصب، سیستم را در محیط زنده آزمایش کنید.",
        },
        {
          num: "05",
          title: "نصب با Calamares و اسنپ‌شات Btrfs",
          body: "نصاب گرافیکی Calamares را باز کنید. انتخاب سیستم فایل Btrfs به‌صورت پیش‌فرض اسنپ‌شات خودکار پیش و پس از هر به‌روزرسانی را فعال می‌کند. در صورت نصب کنار ویندوز (Dual Boot)، گزینه کنار سیستم‌عامل فعلی یا پارتیشن‌بندی دستی را انتخاب کنید.",
        },
        {
          num: "06",
          title: "اولین بوت و به‌روزرسانی کامل",
          body: "پس از ریستارت و حذف فلش، با یک دستور سیستم را به آخرین نسخه بسته‌های آرچ و پارچ به‌روزرسانی کنید و از ParchStore و Kernel Manager برای نصب برنامه‌ها و مدیریت کرنل استفاده کنید.",
        },
      ]
    : [
        {
          num: "01",
          title: "Download an ISO Edition",
          body: "Pick the desktop that fits your workflow on the Download page: KDE Plasma for full customization, GNOME for a focused Wayland desktop, XFCE for older or low-RAM machines, or Hyprland (Release Candidate) for tiling workflows.",
        },
        {
          num: "02",
          title: "Verify Your Download",
          body: "Check the downloaded ISO against the checksum published on the download card before writing it to USB. Use md5sum (or sha256sum once published) on Linux/macOS, or Get-FileHash in Windows PowerShell.",
        },
        {
          num: "03",
          title: "Create a Bootable USB (4 GB+)",
          body: "Flash the ISO using Ventoy (recommended: copy the ISO directly onto a Ventoy drive), BalenaEtcher, or Rufus in DD Image mode on Windows. On Linux, you can also write it directly with dd.",
        },
        {
          num: "04",
          title: "UEFI Settings & Live USB Test",
          body: "Disable Secure Boot in your UEFI/BIOS firmware before booting. Open your boot menu (often F12, F11, F8, or Esc) and select the USB drive. You can test hardware, Wi-Fi, and audio in the Live session without touching your disk.",
        },
        {
          num: "05",
          title: "Install with Calamares & Btrfs",
          body: "Launch the Calamares installer from the Live desktop. Choosing Btrfs sets up subvolumes with automatic pre/post-update snapshots so you can roll back if an update breaks. For dual-booting alongside Windows, choose Install Alongside or Manual Partitioning.",
        },
        {
          num: "06",
          title: "First Boot & System Update",
          body: "Reboot, remove the USB drive, and run a full system update. From there, open ParchStore to install Arch, AUR, Flathub, or AppImage apps, and use Parch Kernel Manager if you want an LTS or Zen kernel.",
        },
      ];

  return (
    <div className="container mx-auto max-w-5xl px-4 sm:px-6 md:px-8 py-6 sm:py-10 space-y-12">
      <header className="space-y-4 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
          {isFa ? "راهنمای نصب پارچ گنو/لینوکس" : "Install Parch GNU/Linux"}
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          {isFa
            ? "از دانلود ایمیج و ساخت فلش بوتیبل تا راه‌اندازی اسنپ‌شات‌های خودکار Btrfs و اولین به‌روزرسانی سیستم."
            : "Everything you need to go from downloading the ISO to booting your new Arch-based desktop with automatic Btrfs rollbacks."}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href={`/${locale}/download`}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--parch-solid)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-primary dark:text-primary-foreground"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>{isFa ? "رفتن به صفحه دانلود" : "Go to Download Page"}</span>
          </Link>
          <a
            href={`https://wiki.parchlinux.com/${locale}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary/50"
          >
            <span>{isFa ? "مستندات ویکی" : "Parch Wiki"}</span>
            <ArrowIcon className="size-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Hardware Checklist */}
      <section aria-labelledby="hw-heading" className="rounded-2xl border border-border/70 bg-card/60 p-6 space-y-4">
        <h2 id="hw-heading" className="text-xl font-bold text-foreground">
          {isFa ? "پیش‌نیازهای سخت‌افزاری" : "Before You Start"}
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="size-4 text-parch shrink-0" aria-hidden="true" />
            <span>{isFa ? "پردازنده ۶۴ بیتی (x86_64)" : "64-bit x86_64 dual-core processor"}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="size-4 text-parch shrink-0" aria-hidden="true" />
            <span>{isFa ? "حداقل ۲ گیگابایت رم (۴ گیگابایت پیشنهاد می‌شود)" : "2 GB RAM minimum (4 GB+ recommended)"}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="size-4 text-parch shrink-0" aria-hidden="true" />
            <span>{isFa ? "۲۰ گیگابایت فضای خالی دیسک" : "20 GB available storage space"}</span>
          </li>
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="size-4 text-parch shrink-0" aria-hidden="true" />
            <span>{isFa ? "فلش مموری ۴ گیگابایت یا بیشتر" : "4 GB+ USB flash drive"}</span>
          </li>
        </ul>
      </section>

      {/* Step-by-step */}
      <section aria-labelledby="steps-heading" className="space-y-4">
        <h2 id="steps-heading" className="text-2xl font-bold text-foreground">
          {isFa ? "مراحل نصب" : "Step-by-Step Installation"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((s) => (
            <article key={s.num} className="rounded-2xl border border-border/70 bg-card/60 p-5 space-y-2">
              <span className="text-xs font-bold tracking-wider text-parch">{s.num}</span>
              <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Useful commands */}
      <section aria-labelledby="commands-heading" className="rounded-2xl border border-border/70 bg-card/60 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Terminal className="size-5 text-parch" aria-hidden="true" />
          <h2 id="commands-heading" className="text-xl font-bold text-foreground">
            {isFa ? "دستورات کاربردی در ترمینال" : "Helpful Terminal Commands"}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" dir="ltr">
          <div className="rounded-xl border border-border/60 bg-muted/40 p-4 space-y-2">
            <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <Usb className="size-3.5 text-parch" aria-hidden="true" />
              Flash ISO on Linux (replace /dev/sdX carefully)
            </p>
            <pre className="overflow-x-auto text-xs font-mono text-foreground/90">
              <code>{`lsblk\nsudo dd bs=4M if=Parchlinux-*.iso of=/dev/sdX status=progress oflag=sync`}</code>
            </pre>
          </div>
          <div className="rounded-xl border border-border/60 bg-muted/40 p-4 space-y-2">
            <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-parch" aria-hidden="true" />
              First update after install
            </p>
            <pre className="overflow-x-auto text-xs font-mono text-foreground/90">
              <code>{`sudo pacman -Syu`}</code>
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
