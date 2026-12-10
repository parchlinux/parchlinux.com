import Link from "next/link";
import { BlogPostMeta } from "@/lib/blog";
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Cpu,
  Gamepad2,
  HardDriveDownload,
  Lock,
  Newspaper,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";

interface HomeHighlightsProps {
  locale: string;
  posts: BlogPostMeta[];
}

export default function HomeHighlights({ locale, posts }: HomeHighlightsProps) {
  const isFa = locale === "fa";
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const tools = isFa
    ? [
        {
          icon: RotateCcw,
          title: "اسنپ‌شات خودکار Btrfs",
          desc: "پیش و پس از هر به‌روزرسانی به‌صورت خودکار نقطه بازیابی ساخته می‌شود تا در صورت بروز خطا با یک کلیک برگردید.",
        },
        {
          icon: ShoppingBag,
          title: "پارچ‌استور (ParchStore)",
          desc: "فروشگاه یکپارچه برای نصب و مدیریت بسته‌های Arch، AUR، Flathub، فایل‌های .deb و AppImage.",
        },
        {
          icon: Cpu,
          title: "مدیریت کرنل و MirrorMan",
          desc: "جابه‌جایی تک‌کلیک بین کرنل‌های پایدار، LTS یا Zen و انتخاب سریع‌ترین مخزن آینه با ابزار Rust-محور MirrorMan.",
        },
        {
          icon: Gamepad2,
          title: "GameHub، Parch To Go و TOTP 2FA",
          desc: "بهینه‌سازی بازی‌ها، همگام‌سازی موبایل، و احراز هویت دو مرحله‌ای آفلاین PAM TOTP بدون وابستگی به ابر.",
        },
      ]
    : [
        {
          icon: RotateCcw,
          title: "Automatic Btrfs Rollbacks",
          desc: "Pre- and post-update Btrfs snapshots are created automatically so you can roll back cleanly from the boot menu.",
        },
        {
          icon: ShoppingBag,
          title: "ParchStore",
          desc: "One native app store covering official Arch repos, AUR, Flathub, .deb packages, and AppImage management.",
        },
        {
          icon: Cpu,
          title: "Kernel Manager & MirrorMan",
          desc: "Switch between standard, LTS, or Zen kernels in one click and rank mirrors fast with Rust-powered MirrorMan.",
        },
        {
          icon: Gamepad2,
          title: "GameHub, Parch To Go & Local 2FA",
          desc: "Integrated gaming utilities, mobile device integration, and offline PAM TOTP two-factor authentication.",
        },
      ];

  const comparison = isFa
    ? [
        { feature: "نصب‌کننده گرافیکی (Calamares)", parch: "آماده روی ISO", arch: "نصب دستی با ترمینال" },
        { feature: "پارتیشن‌بندی Btrfs و اسنپ‌شات", parch: "پیکربندی خودکار", arch: "نیازمند تنظیم دستی" },
        { feature: "مدیریت نرم‌افزار گرافیکی", parch: "ParchStore (Arch/AUR/Flatpak/.deb)", arch: "فقط CLI (pacman)" },
        { feature: "تغییر کرنل و آینه‌ها", parch: "ابزار گرافیکی + MirrorMan", arch: "تنظیم دستی" },
        { feature: "پشتیبانی فارسی، RTL و تقویم جلالی", parch: "پیش‌فرض از اولین بوت", arch: "نیازمند تنظیمات متعدد" },
        { feature: "تله‌متری و پایش کاربر", parch: "صفر (بدون تله‌متری)", arch: "صفر (بدون تله‌متری)" },
      ]
    : [
        { feature: "Graphical Installer (Calamares)", parch: "Included on ISO", arch: "Manual CLI install" },
        { feature: "Btrfs Subvolumes & Rollbacks", parch: "Preconfigured", arch: "Manual setup" },
        { feature: "Graphical App Store", parch: "ParchStore (Arch/AUR/Flathub/.deb)", arch: "CLI only (pacman)" },
        { feature: "Kernel Switching & Mirror Ranking", parch: "1-Click + MirrorMan", arch: "Manual config" },
        { feature: "Persian, RTL & Jalali Calendar", parch: "Out of the box", arch: "Manual locale setup" },
        { feature: "Telemetry", parch: "Zero telemetry", arch: "Zero telemetry" },
      ];

  const faqs = isFa
    ? [
        {
          q: "آیا می‌توانم پیش از نصب، پارچ را بدون پاک کردن ویندوز امتحان کنم؟",
          a: "بله. پس از ساخت فلش بوتیبل، سیستم به‌صورت کامل در محیط زنده (Live USB) بالا می‌آید و می‌توانید وای‌فای، صدا و میزکار را بدون تغییر در دیسک آزمایش کنید.",
        },
        {
          q: "آیا نصب در کنار ویندوز (Dual Boot) پشتیبانی می‌شود؟",
          a: "بله. نصاب گرافیکی Calamares امکان نصب کنار سیستم‌عامل فعلی یا پارتیشن‌بندی دستی را دارد. پیش از شروع تنها Secure Boot را در UEFI غیرفعال کنید.",
        },
        {
          q: "کارت گرافیک NVIDIA و Wayland چطور کار می‌کنند؟",
          a: "در منوی بوت زنده می‌توانید گزینه سازگار با سخت‌افزار خود را انتخاب کنید و پس از نصب، درایور اختصاصی NVIDIA و کرنل مناسب را از مخازن رسمی یا Kernel Manager دریافت کنید.",
        },
        {
          q: "اگر یک به‌روزرسانی غلتان (Rolling) سیستم را دچار مشکل کرد چه؟",
          a: "پارچ به‌صورت پیش‌فرض پیش از هر به‌روزرسانی اسنپ‌شات Btrfs می‌گیرد؛ بنابراین در منوی بوت می‌توانید به وضعیت سالم قبلی برگردید.",
        },
      ]
    : [
        {
          q: "Can I try Parch Linux without erasing Windows?",
          a: "Yes. Booting from the USB drive launches a full Live session where you can test Wi-Fi, audio, and the desktop without modifying your internal drive.",
        },
        {
          q: "Does Parch support dual-booting alongside Windows?",
          a: "Yes. The Calamares installer supports installing alongside an existing OS or manual partitioning. Disable Secure Boot in UEFI settings before booting the Live USB.",
        },
        {
          q: "How does NVIDIA work with Wayland?",
          a: "You can select the compatible boot option from the Live USB menu and install or switch proprietary NVIDIA drivers and kernels cleanly after installation.",
        },
        {
          q: "What happens if a rolling-release update breaks something?",
          a: "Parch automatically creates Btrfs snapshots before and after package updates, allowing you to roll back to a working state directly from your boot menu.",
        },
      ];

  const hamnavaHref = `/${locale}/blog/${
    isFa ? "parch-accessibility" : "a-linux-distribution-that-leaves-no-one-behind"
  }`;

  return (
    <div className="container max-w-7xl mx-auto space-y-20">
      {/* Signature Engineering & Tools */}
      <section aria-labelledby="differentiators-heading" className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 id="differentiators-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              {isFa
                ? "فراتر از یک آرچ خام: ابزارهای اختصاصی پارچ"
                : "More than stock Arch: built-in Parch engineering"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isFa
                ? "تمام قدرت مخازن آرچ، همراه با ابزارهایی که نگهداری و استفاده روزمره را ساده و ایمن می‌کنند."
                : "All the speed and freshness of Arch Linux, paired with first-party tools for safe updates, software management, and hardware control."}
            </p>
          </div>
          <Link
            href={`/${locale}/features`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-parch hover:underline shrink-0"
          >
            <span>{isFa ? "مشاهده همه ویژگی‌ها" : "Explore all features"}</span>
            <ArrowIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.title}
                className="rounded-2xl border border-border/70 bg-card/60 p-5 space-y-3"
              >
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/10 text-parch">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-foreground">{tool.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tool.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Project Hamnava Spotlight */}
        <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-parch">
              <Accessibility className="size-5" aria-hidden="true" />
              <span>{isFa ? "پروژه هم‌نوا (Hamnava)" : "Project Hamnava"}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">
              {isFa
                ? "نخستین توزیع مبتنی بر آرچ با نصب کاملاً آفلاین برای کاربران نابینا"
                : "Offline screen-reader accessible Arch installation"}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isFa
                ? "پروژه هم‌نوا با هدف دسترس‌پذیری کامل توسعه یافته تا کاربران دارای اختلال بینایی بتوانند بدون نیاز به کمک دیگران و به‌صورت آفلاین سیستم را نصب کنند."
                : "Built so blind and low-vision users can install and configure a full Arch-based system independently, completely offline, with screen-reader guidance."}
            </p>
          </div>
          <Link
            href={hamnavaHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50"
          >
            <span>{isFa ? "داستان پروژه هم‌نوا" : "Read about Hamnava"}</span>
            <ArrowIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Parch vs Stock Arch Table */}
      <section aria-labelledby="compare-heading" className="space-y-6">
        <div className="space-y-2">
          <h2 id="compare-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            {isFa ? "پارچ در برابر آرچ خام" : "Parch Linux vs. Stock Arch"}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            {isFa
              ? "همان پایه آرچ و همان آزادی عمل، بدون ساعات طولانی پیکربندی اولیه."
              : "Same Arch repositories and zero telemetry, without spending hours configuring snapshots and localization."}
          </p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-border/70 bg-card/60">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-border/70 bg-muted/40">
                <th className="px-4 py-3.5 text-start font-semibold text-foreground">
                  {isFa ? "قابلیت" : "Capability"}
                </th>
                <th className="px-4 py-3.5 text-start font-semibold text-parch">
                  Parch Linux
                </th>
                <th className="px-4 py-3.5 text-start font-semibold text-muted-foreground">
                  Arch Linux
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {comparison.map((row) => (
                <tr key={row.feature}>
                  <td className="px-4 py-3 font-medium text-foreground">{row.feature}</td>
                  <td className="px-4 py-3 text-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="size-4 text-parch shrink-0" aria-hidden="true" />
                      {row.parch}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{row.arch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Latest News Strip */}
      {posts.length > 0 && (
        <section aria-labelledby="news-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-parch">
                <Newspaper className="size-4" aria-hidden="true" />
                <span>{isFa ? "تازه‌های بلاگ" : "Latest from the Blog"}</span>
              </div>
              <h2 id="news-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
                {isFa ? "اخبار و انتشارهای اخیر" : "Recent Releases & Updates"}
              </h2>
            </div>
            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-parch hover:underline shrink-0"
            >
              <span>{isFa ? "همه نوشته‌ها" : "All articles"}</span>
              <ArrowIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/${locale}/blog/${post.slug}`}
                className="group rounded-2xl border border-border/70 bg-card/60 p-5 flex flex-col justify-between gap-4 transition-colors hover:border-primary/40"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="font-semibold text-parch">{post.category}</span>
                    <span>{post.date.slice(0, 10)}</span>
                  </div>
                  <h3 className="text-base font-bold text-foreground group-hover:text-parch transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {post.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">
                  {isFa ? "مطالعه" : "Read more"}
                  <ArrowIcon className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Switcher FAQ */}
      <section aria-labelledby="faq-heading" className="space-y-6">
        <div className="space-y-2">
          <h2 id="faq-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            {isFa ? "پرسش‌های رایج مهاجرت به پارچ" : "Frequently Asked Questions"}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            {isFa
              ? "پاسخ کوتاه به سوالاتی که معمولاً پیش از نصب مطرح می‌شوند."
              : "Practical answers before you flash a USB drive or switch from another OS."}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-border/70 bg-card/60 p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm sm:text-base font-semibold text-foreground">
                <span>{item.q}</span>
                <ChevronDown
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
