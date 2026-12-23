import type { Metadata } from "next";
import { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { use } from "react";
import Link from "next/link";
import {
  Accessibility,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  HardDrive,
  Keyboard,
  Languages,
  Monitor,
  PlayCircle,
  RefreshCw,
  ShieldAlert,
  Terminal,
  Usb,
  UserCheck,
} from "lucide-react";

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
    ? "آموزش کامل نصب پارچ لینوکس | Parch GNU/Linux"
    : "Complete Installation Guide | Parch GNU/Linux";
  const description = isFa
    ? "راهنمای کامل و گام‌به‌گام نصب پارچ لینوکس بر اساس ویکی رسمی: ساخت فلش بوتیبل، گزینه‌های منوی بوت، محیط زنده، کالامارس، پارتیشن‌بندی و اقدامات پس از نصب."
    : "Complete step-by-step Parch Linux installation guide based on the official Wiki: USB preparation, boot options, live session, Parch Installer, partitioning, and post-install setup.";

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
          width: 2420,
          height: 1353,
          alt: isFa ? "آموزش نصب پارچ لینوکس" : "Parch Linux Installation Guide",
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

  const bootOptions = isFa
    ? [
        {
          icon: Monitor,
          title: "۱. نصب عادی پارچ (Normal)",
          desc: "مناسب برای اکثر کاربران با سخت‌افزار معمولی. تمام قابلیت‌های پارچ به‌صورت عادی بارگذاری می‌شوند.",
        },
        {
          icon: Accessibility,
          title: "۲. نصب با صفحه‌خوان (Screen Reader)",
          desc: "ویژه کاربران نابینا و کم‌بینا؛ صفحه‌خوان صوتی محتوای صفحه را می‌خواند تا نصب به‌صورت مستقل انجام شود.",
        },
        {
          icon: Cpu,
          title: "۳. کپی در حافظه رم (Copy to RAM)",
          desc: "برای سیستم‌های با بیش از ۴ گیگابایت رم؛ فایل‌های نصب در رم بارگذاری می‌شوند تا در صورت جدا شدن تصادفی فلش، نصب متوقف نشود.",
        },
        {
          icon: ShieldAlert,
          title: "۴. حالت سازگاری (Compatibility Mode)",
          desc: "اگر در گزینه‌های قبل صفحه سیاه شد یا سیستم بالا نیامد، بدون درایورهای گرافیکی پیشرفته برای سخت‌افزارهای قدیمی‌تر بوت می‌شود.",
        },
      ]
    : [
        {
          icon: Monitor,
          title: "1. Normal Parch installation",
          desc: "Best for most users with standard hardware. Loads all Parch features and drivers normally.",
        },
        {
          icon: Accessibility,
          title: "2. Installation with a screen reader",
          desc: "Designed for blind and low-vision users (Project Hamnava). Activates spoken audio feedback throughout setup.",
        },
        {
          icon: Cpu,
          title: "3. Installation with Copy to RAM",
          desc: "Recommended if you have more than 4 GB RAM. Copies installer files to memory so accidental USB unplugging won't break setup.",
        },
        {
          icon: ShieldAlert,
          title: "4. Compatibility mode",
          desc: "Use this if the screen goes black or fails to load. Starts without advanced graphics drivers for older or non-standard hardware.",
        },
      ];

  const swapModes = isFa
    ? [
        { name: "بدون swap", detail: "مناسب سیستم‌های با ۸ گیگابایت رم یا بیشتر که نیاز به Hibernate ندارند." },
        { name: "swap بدون hibernate", detail: "پارتیشن swap می‌سازد اما حالت خواب عمیق (Hibernate) فعال نمی‌شود." },
        { name: "swap با hibernate", detail: "امکان خاموش کردن سیستم و بازگشت دقیق به برنامه‌های باز را می‌دهد." },
        { name: "swap به صورت پرونده / zram", detail: "به‌جای پارتیشن جدا، فایل swap می‌سازد یا از فشرده‌سازی zram در رم استفاده می‌کند." },
      ]
    : [
        { name: "No swap", detail: "Suitable for systems with 8 GB+ RAM that do not need hibernate." },
        { name: "Swap without hibernate", detail: "Creates a swap partition for overflow memory without hibernation." },
        { name: "Swap with hibernate", detail: "Creates a swap partition sized to support saving session state to disk." },
        { name: "Swap as a file / zram", detail: "Uses a resizable swap file or compressed RAM via zram instead of a fixed partition." },
      ];

  const filesystems = isFa
    ? [
        { name: "ext4", detail: "قدیمی‌ترین، پایدارترین و مناسب‌ترین گزینه پیش‌فرض برای اکثر کاربران." },
        { name: "btrfs", detail: "گزینه مدرن با پشتیبانی از اسنپ‌شات‌های خودکار برای بازگشت سیستم در صورت بروز خطا." },
        { name: "xfs", detail: "بهینه‌شده برای کار با فایل‌های بسیار بزرگ، ویدیو و پایگاه‌های داده." },
      ]
    : [
        { name: "ext4", detail: "The most battle-tested default filesystem, trusted and reliable for most users." },
        { name: "btrfs", detail: "Modern copy-on-write filesystem supporting system snapshots and instant rollbacks." },
        { name: "xfs", detail: "Optimized for large media files, video editing, and heavy databases." },
      ];

  return (
    <div className="container mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-10 space-y-12">
      {/* Header */}
      <header className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-parch">
          <BookOpen className="size-4" aria-hidden="true" />
          <span>{isFa ? "مستندات رسمی نصب پارچ" : "Official Parch Installation Documentation"}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          {isFa ? "راهنمای کامل نصب پارچ لینوکس" : "Complete Guide to Installing Parch"}
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          {isFa
            ? "از آماده‌سازی فلش بوتیبل و انتخاب گزینه راه‌اندازی تا پارتیشن‌بندی در کالامارس و اولین به‌روزرسانی پس از نصب."
            : "Step-by-step walkthrough from preparing a bootable USB drive and choosing a boot mode to Parch Installer partitioning and your first system update."}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href={`/${locale}/download`}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>{isFa ? "صفحه دانلود ISO" : "Download ISO"}</span>
          </Link>
          <a
            href={`https://wikinext.parchlinux.com/${locale}/installation`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-card/70 px-5 text-sm font-medium transition-colors hover:border-primary/50"
          >
            <span>{isFa ? "مشاهده در ویکی پارچ" : "View on Parch Wiki"}</span>
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Video Tutorial */}
      <section aria-labelledby="video-heading" className="rounded-2xl border border-border bg-card/70 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <PlayCircle className="size-5 text-parch shrink-0" aria-hidden="true" />
          <h2 id="video-heading" className="text-lg sm:text-xl font-bold text-foreground">
            {isFa ? "ویدیوی آموزشی نصب پارچ" : "Installation Video Tutorial"}
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          {isFa
            ? "اگر ترجیح می‌دهید مراحل نصب را به‌صورت تصویری ببینید، ویدیوی کامل ضبط‌شده توسط امیرحسین پناهی‌فر تمام مراحل را گام‌به‌گام نمایش می‌دهد."
            : "Prefer a visual walkthrough? Watch the complete step-by-step installation video recorded by Amirhossein Panahifar."}
        </p>
        <div className="relative w-full overflow-hidden rounded-xl border border-border bg-background aspect-video">
          <iframe
            title={isFa ? "آموزش نصب پارچ لینوکس" : "Parch Linux installation tutorial"}
            src="https://tubedu.org/videos/embed/1JBgRjx489wYsHHQuc6yfH"
            allowFullScreen
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </section>

      {/* Step 1: Preparing USB & Boot Menu */}
      <section aria-labelledby="prep-heading" className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2.5">
          <Usb className="size-5 text-parch shrink-0" aria-hidden="true" />
          <h2 id="prep-heading" className="text-xl sm:text-2xl font-bold text-foreground">
            {isFa ? "۱. آماده‌سازی فلش و ورود به منوی بوت" : "1. Preparing the USB Drive & Boot Menu"}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-muted-foreground leading-relaxed">
          <div className="space-y-2">
            <h3 className="text-base font-semibold text-foreground">
              {isFa ? "رایت ایمیج روی فلش (حداقل ۴ گیگابایت)" : "Write the ISO to a USB Stick (4 GB+)"}
            </h3>
            <p>
              {isFa
                ? "در ویندوز از Rufus (در حالت DD Image) یا Ventoy استفاده کنید. در لینوکس می‌توانید از Ventoy، BalenaEtcher یا دستور dd استفاده کنید."
                : "On Windows, use Rufus or Ventoy (recommended). On Linux, you can copy the ISO directly onto a Ventoy drive or write it with dd."}
            </p>
            <div className="rounded-xl border border-border bg-background/80 p-3.5 mt-2" dir="ltr">
              <pre className="overflow-x-auto text-xs font-mono text-foreground/90">
                <code>{`lsblk\nsudo dd bs=4M if=Parchlinux-*.iso of=/dev/sdX status=progress oflag=sync`}</code>
              </pre>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-semibold text-foreground">
              {isFa ? "ورود به منوی بوت (Boot Menu)" : "Opening the Boot Menu"}
            </h3>
            <p>
              {isFa
                ? "رایانه را ریستارت کنید و هنگام روشن شدن کلید منوی بوت را بزنید (بسته به مادربرد معمولاً F12، F2، F9، F10 یا Delete). اگر فلش نمایش داده نشد، تنظیمات BIOS/UEFI را بررسی کرده و Secure Boot را غیرفعال کنید."
                : "Reboot and press your motherboard's boot menu key (commonly F12, F2, F9, F10, or Delete). If the USB drive does not appear, check BIOS/UEFI settings and disable Secure Boot."}
            </p>
          </div>
        </div>
      </section>

      {/* Step 2: Boot Options */}
      <section aria-labelledby="boot-heading" className="space-y-5">
        <div className="space-y-1.5">
          <h2 id="boot-heading" className="text-xl sm:text-2xl font-bold text-foreground">
            {isFa ? "۲. انتخاب گزینه راه‌اندازی مناسب" : "2. Choosing the Right Boot Option"}
          </h2>
          <p className="text-sm text-muted-foreground">
            {isFa
              ? "پس از بوت شدن از فلش، منوی راه‌اندازی چهار گزینه برای شرایط سخت‌افزاری مختلف نمایش می‌دهد:"
              : "When booting from the USB stick, the boot screen presents four options tailored to different needs:"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bootOptions.map((opt) => {
            const Icon = opt.icon;
            return (
              <div key={opt.title} className="rounded-xl border border-border bg-card/70 p-5 space-y-2">
                <div className="flex items-center gap-2.5 text-parch">
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-foreground">{opt.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{opt.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Step 3: Live Session & Parch Installer Initial Steps */}
      <section aria-labelledby="live-heading" className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-border bg-card/70 p-6 space-y-3">
          <h2 id="live-heading" className="text-lg sm:text-xl font-bold text-foreground">
            {isFa ? "۳. محیط زنده (Live Session)" : "3. The Parch Live Environment"}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isFa
              ? "پارچ ابتدا از روی فلش در حالت زنده بالا می‌آید و هیچ تغییری روی هارد دیسک شما ایجاد نمی‌کند. در این حالت می‌توانید وای‌فای، صدا و برنامه‌ها را آزمایش کنید و سپس «Parch Installer» را اجرا کنید."
              : "Parch boots into a full Live session without modifying your disk. Test Wi-Fi, audio, and hardware first, then launch Parch Installer from the desktop or menu."}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card/70 p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Languages className="size-5 text-parch shrink-0" aria-hidden="true" />
            <Keyboard className="size-5 text-parch shrink-0" aria-hidden="true" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              {isFa ? "۴. زبان، صفحه‌کلید و منطقه زمانی" : "4. Language, Keyboard & Time Zone"}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isFa
              ? "زبان، چیدمان صفحه‌کلید (مثلاً فارسی + انگلیسی و تست کلیدها) و شهر/منطقه زمانی خود را انتخاب کنید."
              : "Select your installer language, add keyboard layouts (such as Persian + English and test them), and pick your city/time zone on the map."}
          </p>
          <div className="rounded-xl border border-[var(--earth)]/40 bg-[var(--earth)]/10 p-3 flex items-start gap-2.5 text-xs text-foreground">
            <AlertTriangle className="size-4 text-[var(--earth)] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {isFa
                ? "نکته برای نسخه پلاسما: در زمان نصب نسخه KDE Plasma، توصیه می‌شود زبان نصب‌کننده را روی انگلیسی بگذارید تا از ناهماهنگی‌های ترجمه جزئی جلوگیری شود."
                : "Plasma tip: If installing the KDE Plasma edition, leaving the installer language set to English avoids partial-translation UI quirks during setup."}
            </span>
          </div>
        </div>
      </section>

      {/* Step 5: Partitioning */}
      <section aria-labelledby="partition-heading" className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <HardDrive className="size-5 text-parch shrink-0" aria-hidden="true" />
            <h2 id="partition-heading" className="text-xl sm:text-2xl font-bold text-foreground">
              {isFa ? "۵. پارتیشن‌بندی هارد دیسک (مرحله حساس)" : "5. Partitioning the Disk (Handle with Care)"}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            {isFa
              ? "پیش از تغییر پارتیشن‌ها از اطلاعات مهم خود بکاپ بگیرید. در صورت تردید درباره دوال‌بوت، در انجمن پارچ بپرسید."
              : "Back up important data before modifying partitions. If unsure during dual-boot setup, ask on the Parch Forum first."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Erase Disk */}
          <div className="rounded-xl border border-border bg-background/70 p-5 space-y-4">
            <h3 className="text-lg font-bold text-foreground">
              {isFa ? "حالت اول: پاک کردن کامل دیسک (Erase Disk)" : "Option A: Full Disk Erase"}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {isFa
                ? "ساده‌ترین روش وقتی دیسک خالی است یا کل فضای آن را به پارچ اختصاص می‌دهید."
                : "Simplest option when dedicating an entire drive to Parch."}
            </p>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-parch uppercase tracking-wider">
                {isFa ? "انتخاب فایل‌سیستم" : "Filesystem"}
              </p>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {filesystems.map((fs) => (
                  <li key={fs.name}>
                    <strong className="text-foreground font-mono">{fs.name}:</strong> {fs.detail}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-parch uppercase tracking-wider">
                {isFa ? "تنظیم فضای Swap" : "Swap Options"}
              </p>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {swapModes.map((sw) => (
                  <li key={sw.name}>
                    <strong className="text-foreground">{sw.name}:</strong> {sw.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Manual / Dual Boot */}
          <div className="rounded-xl border border-border bg-background/70 p-5 space-y-4">
            <h3 className="text-lg font-bold text-foreground">
              {isFa ? "حالت دوم: پارتیشن‌بندی دستی و دوال‌بوت" : "Option B: Manual Partitioning & Dual Boot"}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {isFa
                ? "برای نصب در کنار ویندوز یا کنترل کامل روی پارتیشن‌ها. مراقب باشید پارتیشن‌های سیستم‌عامل فعلی را دستکاری نکنید."
                : "Best for installing alongside Windows or full layout control. Do not modify existing OS partitions."}
            </p>
            <ul className="space-y-3 text-xs sm:text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-parch shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-foreground">{isFa ? "پارتیشن ریشه (/):" : "Root (/):"}</strong>{" "}
                  {isFa
                    ? "حداقل ۲۰ گیگابایت (۴۰+ گیگابایت پیشنهاد می‌شود)، فرمت ext4 یا btrfs."
                    : "Minimum 20 GB (40 GB+ recommended), ext4 or btrfs, mount point `/`."}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-parch shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-foreground">{isFa ? "پارتیشن EFI (/efi) برای UEFI:" : "EFI (/efi) for UEFI:"}</strong>{" "}
                  {isFa
                    ? "حداقل ۱ گیگابایت با فرمت fat32. در دوال‌بوت کنار ویندوز، پارتیشن EFI موجود را انتخاب و بدون فرمت به `/efi` متصل کنید."
                    : "1 GB minimum, fat32. When dual-booting alongside Windows, reuse the existing EFI partition mounted at `/efi` without formatting it."}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="size-4 text-parch shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-foreground">{isFa ? "پارتیشن Swap (اختیاری):" : "Swap (optional):"}</strong>{" "}
                  {isFa
                    ? "در سیستم‌های با رم کم تا ۴ گیگابایت، حدود ۴ گیگابایت (یا برای Hibernate هم‌اندازه رم)؛ در غیر این صورت می‌توانید از zram استفاده کنید."
                    : "4 GB for systems with >4 GB RAM (or match RAM for hibernate), or skip and rely on compressed zram."}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Step 6 & 7: User Account + Post Install */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-border bg-card/70 p-6 space-y-3">
          <div className="flex items-center gap-2">
            <UserCheck className="size-5 text-parch shrink-0" aria-hidden="true" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              {isFa ? "۶. حساب کاربری، خلاصه و اتمام نصب" : "6. User Account, Summary & Install"}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isFa
              ? "نام نمایشی، نام کاربری (فقط حروف کوچک انگلیسی بدون فاصله) و رمز عبور قوی وارد کنید. پس از بررسی صفحه خلاصه، نصب را بزنید (حدود ۱۰ تا ۲۰ دقیقه). در این مدت سیستم را خاموش یا فلش را جدا نکنید."
              : "Enter your display name, lowercase English username (no spaces), and a strong password. Review the Summary screen carefully and click Install (typically 10-20 minutes; do not power off or unplug the USB)."}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card/70 p-6 space-y-3">
          <div className="flex items-center gap-2">
            <RefreshCw className="size-5 text-parch shrink-0" aria-hidden="true" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              {isFa ? "۷. بعد از نصب و اولین به‌روزرسانی" : "7. After Installation"}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isFa
              ? "پس از ریستارت و جدا کردن فلش، به اینترنت متصل شوید، ترمینال را باز کنید و سیستم را به‌روزرسانی کنید:"
              : "Remove the USB stick on reboot, connect to the internet, open the terminal, and run a full system update:"}
          </p>
          <div className="rounded-xl border border-border bg-background/80 p-3.5" dir="ltr">
            <pre className="overflow-x-auto text-xs font-mono text-foreground/90 flex items-center gap-2">
              <Terminal className="size-3.5 text-parch shrink-0" aria-hidden="true" />
              <code>sudo pacman -Syu</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Related Wiki Guides */}
      <section aria-labelledby="wiki-links-heading" className="rounded-2xl border border-border bg-card/70 p-6 space-y-4">
        <h2 id="wiki-links-heading" className="text-lg font-bold text-foreground">
          {isFa ? "گام‌های بعدی در ویکی پارچ" : "Next Steps on the Parch Wiki"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <a
            href={`https://wikinext.parchlinux.com/${locale}/use-from-nvidia-in-parch`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background/70 p-3.5 hover:border-primary/50 transition-colors"
          >
            <span>{isFa ? "راهنمای کارت گرافیک NVIDIA" : "NVIDIA Graphics Guide"}</span>
            <ArrowIcon className="size-4 text-parch shrink-0" aria-hidden="true" />
          </a>
          <a
            href={`https://wikinext.parchlinux.com/${locale}/package-management`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background/70 p-3.5 hover:border-primary/50 transition-colors"
          >
            <span>{isFa ? "مدیریت بسته (Pacman)" : "Package Management"}</span>
            <ArrowIcon className="size-4 text-parch shrink-0" aria-hidden="true" />
          </a>
          <a
            href={`https://wikinext.parchlinux.com/${locale}/windows-to-parch-migration`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background/70 p-3.5 hover:border-primary/50 transition-colors"
          >
            <span>{isFa ? "مهاجرت از ویندوز در ۵ گام" : "Windows to Parch Migration"}</span>
            <ArrowIcon className="size-4 text-parch shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
