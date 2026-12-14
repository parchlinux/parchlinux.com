import Image from "next/image";
import Link from "next/link";
import { routing } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";
import { sponsors } from "@/data/sponsors";
import DesktopShowcase from "@/components/custom/main/desktop-showcase";
import {
  BtrfsSnapshotsVector,
  DesktopHardwareVector,
  ParchStoreVector,
} from "@/components/custom/main/apple-vectors";
import { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Download,
  Feather,
  FolderGit2,
  Layers,
  Monitor,
  Package,
  RefreshCw,
  RotateCcw,
  ShoppingBag,
  Terminal,
} from "lucide-react";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function IndexPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const isFa = locale === "fa";
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const posts = getAllPosts(locale).slice(0, 3);

  const pillars = isFa
    ? [
        {
          icon: RotateCcw,
          num: "01",
          title: "اسنپ‌شات خودکار Btrfs",
          body: "پیش و پس از هر به‌روزرسانی به‌صورت خودکار نقطه بازیابی ساخته می‌شود تا در صورت بروز خطا با یک انتخاب از منوی بوت به وضعیت قبلی برگردید.",
        },
        {
          icon: ShoppingBag,
          num: "02",
          title: "پارچ‌استور و ابزارهای سیستمی",
          body: "فروشگاه یکپارچه ParchStore برای Arch، AUR، Flathub، .deb و AppImage در کنار Kernel Manager و MirrorMan (نوشته‌شده با Rust).",
        },
        {
          icon: Accessibility,
          num: "03",
          title: "فارسی‌سازی بومی و پروژه هم‌نوا",
          body: "پشتیبانی کامل از RTL، فونت‌های بهینه، تقویم جلالی و پروژه هم‌نوا برای نصب کاملاً آفلاین با صفحه‌خوان برای کاربران نابینا.",
        },
        {
          icon: RefreshCw,
          num: "04",
          title: "پایه غلتان آرچ، بدون تله‌متری",
          body: "هم‌راستا با مخازن رسمی Arch Linux، همیشه به‌روز بدون نیاز به نصب مجدد و بدون هیچ‌گونه ردیابی یا جمع‌آوری داده کاربر.",
        },
      ]
    : [
        {
          icon: RotateCcw,
          num: "01",
          title: "Automatic Btrfs rollbacks",
          body: "Pre- and post-update snapshots are created automatically so you can recover cleanly from the boot menu if an update breaks.",
        },
        {
          icon: ShoppingBag,
          num: "02",
          title: "ParchStore & system utilities",
          body: "One native app store for Arch repos, AUR, Flathub, .deb, and AppImage, paired with Kernel Manager and Rust-based MirrorMan.",
        },
        {
          icon: Accessibility,
          num: "03",
          title: "Persian/RTL & Project Hamnava",
          body: "First-class RTL layout, tuned Persian fonts, Jalali calendar, and Project Hamnava for offline screen-reader accessible installation.",
        },
        {
          icon: RefreshCw,
          num: "04",
          title: "Rolling Arch base, zero telemetry",
          body: "Aligned closely with upstream Arch Linux so software stays current without reinstalls, with zero telemetry or user tracking.",
        },
      ];

  const editions = isFa
    ? [
        {
          icon: Monitor,
          name: "KDE Plasma",
          status: "رسمی",
          isPreview: false,
          fit: "مناسب برای مهاجران از ویندوز و کاربران حرفه‌ای که شخصی‌سازی کامل می‌خواهند.",
        },
        {
          icon: Layers,
          name: "GNOME",
          status: "رسمی",
          isPreview: false,
          fit: "مناسب برای محیط مدرن Wayland، متمرکز و بدون شلوغی با میانبرهای کیبورد.",
        },
        {
          icon: Feather,
          name: "XFCE",
          status: "رسمی",
          isPreview: false,
          fit: "مناسب برای سخت‌افزارهای قدیمی‌تر و سیستم‌هایی با حافظه رم محدود.",
        },
        {
          icon: Terminal,
          name: "Hyprland",
          status: "کاندید انتشار",
          isPreview: true,
          fit: "کامپوزیتور کاشی‌کار Wayland برای کاربران کیبورد-محور (در مرحله آزمایشی).",
        },
      ]
    : [
        {
          icon: Monitor,
          name: "KDE Plasma",
          status: "Official",
          isPreview: false,
          fit: "Best for Windows switchers and power users who want full customization.",
        },
        {
          icon: Layers,
          name: "GNOME",
          status: "Official",
          isPreview: false,
          fit: "Best for a clean, distraction-free Wayland workflow with touchpad gestures.",
        },
        {
          icon: Feather,
          name: "XFCE",
          status: "Official",
          isPreview: false,
          fit: "Best for older laptops and low-RAM hardware needing responsive performance.",
        },
        {
          icon: Terminal,
          name: "Hyprland",
          status: "Release Candidate",
          isPreview: true,
          fit: "Dynamic tiling Wayland compositor for keyboard-driven workflows (preview build).",
        },
      ];

  const ecosystem = isFa
    ? [
        {
          icon: Package,
          name: "مخازن نرم‌افزاری و فلت‌هاب",
          desc: "مخازن Pacman (world و void) و آینه فلت‌هاب پارچ.",
          href: `/${locale}/repo`,
          external: false,
        },
        {
          icon: Code2,
          name: "پرتال توسعه‌دهندگان",
          desc: "معماری بسته‌بندی، ساخت ISO و مستندات فنی.",
          href: "https://developer.parchlinux.com",
          external: true,
        },
        {
          icon: BookOpen,
          name: "ویکی و صفحات راهنما (Man)",
          desc: "مستندات کاربری و راهنمای ابزارهای خط فرمان.",
          href: `https://wikinext.parchlinux.com/${locale}`,
          external: true,
        },
        {
          icon: FolderGit2,
          name: "کد منبع (GitHub)",
          desc: "مخازن عمومی ابزارها و پروفایل‌های رسمی پارچ.",
          href: "https://github.com/parchlinux",
          external: true,
        },
      ]
    : [
        {
          icon: Package,
          name: "Repositories & Flathub Mirror",
          desc: "Pacman repositories (world, void) and Flathub proxy mirror.",
          href: `/${locale}/repo`,
          external: false,
        },
        {
          icon: Code2,
          name: "Developer Portal",
          desc: "Packaging, ISO generation, and architecture documentation.",
          href: "https://developer.parchlinux.com",
          external: true,
        },
        {
          icon: BookOpen,
          name: "Wiki & Manual Pages",
          desc: "User guides, troubleshooting, and CLI documentation.",
          href: `https://wikinext.parchlinux.com/${locale}`,
          external: true,
        },
        {
          icon: FolderGit2,
          name: "GitHub Organization",
          desc: "Public source code for Parch tools and ISO profiles.",
          href: "https://github.com/parchlinux",
          external: true,
        },
      ];

  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 pb-20 space-y-24 sm:space-y-28">
      {/* 1. Hero — Real OS Presentation + Atmospheric #40E0D0 Glow */}
      <section className="relative pt-4 sm:pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 start-1/4 h-80 w-[34rem] max-w-full rounded-full bg-[#40E0D0]/12 blur-3xl"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Link
              href={`/${locale}/blog/pastor-0-4-0-release`}
              className="inline-flex items-center gap-2.5 rounded-lg border border-border bg-card/80 px-3.5 py-2 text-xs sm:text-sm font-medium text-foreground hover:border-primary/50 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-[#40E0D0]" aria-hidden="true" />
              <span>
                {isFa
                  ? "انتشار جدید: پارچ‌استور نسخه ۰.۴.۰ منتشر شد"
                  : "New release: ParchStore 0.4.0 is out"}
              </span>
              <ArrowIcon className="size-3.5 text-parch" aria-hidden="true" />
            </Link>

            <h1
              className={`font-extrabold tracking-tight text-foreground ${
                isFa
                  ? "text-4xl sm:text-5xl leading-[1.2]"
                  : "text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08]"
              }`}
            >
              {isFa ? (
                <>
                  پارچ گنو/لینوکس،{" "}
                  <span className="text-parch">ساده و آماده برای کار</span>
                </>
              ) : (
                <>
                  Parch GNU/Linux,{" "}
                  <span className="text-parch">built for daily work</span>
                </>
              )}
            </h1>

            <p
              className={`text-base sm:text-lg text-muted-foreground max-w-xl ${
                isFa ? "leading-[1.8]" : "leading-relaxed"
              }`}
            >
              {isFa
                ? "یک سیستم‌عامل مستقل و غلتان بر پایه آرچ لینوکس با نصب گرافیکی، اسنپ‌شات خودکار Btrfs، پارچ‌استور و پشتیبانی بومی از زبان فارسی."
                : "An independent, Arch-based, rolling-release operating system with automatic Btrfs rollbacks, ParchStore, and first-class Persian/RTL support."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/${locale}/download`}
                className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>{isFa ? "دانلود پارچ" : "Download Parch"}</span>
              </Link>
              <Link
                href={`/${locale}/features`}
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-border bg-card/70 px-6 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
              >
                <span>{isFa ? "آشنایی با پروژه" : "Explore the project"}</span>
                <ArrowIcon className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl border border-border bg-card/90 p-2 shadow-2xl shadow-[#40E0D0]/10">
              <div className="overflow-hidden rounded-xl border border-border/60">
                <Image
                  src="/images/sitep1.webp"
                  alt={
                    isFa
                      ? "نمای میزکار پلاسما در پارچ گنو/لینوکس"
                      : "Parch GNU/Linux KDE Plasma desktop environment"
                  }
                  width={1280}
                  height={720}
                  priority
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between px-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2 font-medium text-foreground">
                <Image
                  src="/logo.svg"
                  width={16}
                  height={16}
                  alt=""
                  aria-hidden="true"
                />
                <span>{isFa ? "میزکار KDE Plasma 6" : "KDE Plasma 6 Desktop"}</span>
              </span>
              <span>{isFa ? "مبتنی بر Arch • انتشار غلتان" : "Arch-based • Rolling release"}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Desktop Showcase */}
      <DesktopShowcase locale={locale} />

      {/* 2.5. Minimalist Vector Architecture Showcase */}
      <section aria-labelledby="architecture-heading" className="space-y-6">
        <div className="space-y-1.5 max-w-2xl">
          <h2 id="architecture-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            {isFa ? "طراحی‌شده در لایه‌های زیرین" : "Engineered beneath the surface"}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            {isFa
              ? "معماری تمیز برای بازیابی فوری سیستم، مدیریت یکپارچه بسته‌ها و هماهنگی با سخت‌افزار."
              : "Clean system architecture for instant rollbacks, unified software delivery, and refined desktop ergonomics."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-border bg-card/60 p-5 space-y-4">
            <BtrfsSnapshotsVector />
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-foreground">
                {isFa ? "اسنپ‌شات لایه‌ای Btrfs" : "Layered Btrfs Snapshots"}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {isFa
                  ? "ایجاد خودکار نقطه بازیابی پیش و پس از هر به‌روزرسانی."
                  : "Automatic pre- and post-update restore points built into the boot flow."}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/60 p-5 space-y-4">
            <ParchStoreVector />
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-foreground">
                {isFa ? "درگاه یکپارچه ParchStore" : "Unified ParchStore"}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {isFa
                  ? "دسترسی به Arch، AUR، Flathub و بسته‌های .deb در یک محیط واحد."
                  : "Arch repos, AUR, Flathub, and .deb packages unified in one interface."}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/60 p-5 space-y-4">
            <DesktopHardwareVector />
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-foreground">
                {isFa ? "هماهنگی دسکتاپ و سخت‌افزار" : "Tuned Desktop & Hardware"}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {isFa
                  ? "پشتیبانی از Wayland، مدیریت کرنل و اجرای روان روی سخت‌افزارهای متنوع."
                  : "Wayland-ready desktops with 1-click kernel switching for modern and legacy PCs."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Editorial Section: What makes Parch different */}
      <section aria-labelledby="diff-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <h2 id="diff-heading" className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            {isFa
              ? "قدرت آرچ، بدون دردسرهای راه‌اندازی اولیه"
              : "Arch Linux power, without the manual setup"}
          </h2>
          <p className={`text-sm sm:text-base text-muted-foreground ${isFa ? "leading-[1.8]" : "leading-relaxed"}`}>
            {isFa
              ? "ابزارهایی که تیم پارچ برای پایداری، سرعت و دسترس‌پذیری ساخته و نگهداری می‌کند."
              : "First-party engineering built and maintained by the Parch team for safe updates, software discovery, and accessibility."}
          </p>
          <div className="pt-2">
            <Link
              href={`/${locale}/features`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-parch hover:underline"
            >
              <span>{isFa ? "مشاهده مقایسه کامل با آرچ" : "Compare Parch vs. stock Arch"}</span>
              <ArrowIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-border border-t border-b border-border">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.num} className="py-6 flex gap-4 sm:gap-5 items-start">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-parch mt-0.5">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-semibold text-parch">
                      {item.num}
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                  </div>
                  <p className={`text-sm text-muted-foreground ${isFa ? "leading-[1.75]" : "leading-relaxed"}`}>
                    {item.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Editions */}
      <section aria-labelledby="editions-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 id="editions-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              {isFa ? "نسخه‌های در دسترس" : "Editions"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isFa
                ? "میزکار متناسب با سخت‌افزار و روش کار خود را انتخاب کنید."
                : "Choose the desktop environment that fits your hardware and workflow."}
            </p>
          </div>
          <Link
            href={`/${locale}/download`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-parch hover:underline shrink-0"
          >
            <span>{isFa ? "دانلود فایل ISO" : "Download ISO"}</span>
            <ArrowIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {editions.map((ed) => {
            const Icon = ed.icon;
            return (
              <Link
                key={ed.name}
                href={`/${locale}/download`}
                className="group rounded-xl border border-border bg-card/70 p-5 transition-colors hover:border-primary/50 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Icon className="size-4 text-parch shrink-0" aria-hidden="true" />
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-parch transition-colors">
                      {ed.name}
                    </h3>
                  </div>
                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded-md border ${
                      ed.isPreview
                        ? "border-[var(--earth)]/40 text-[var(--earth)]"
                        : "border-primary/30 text-parch"
                    }`}
                  >
                    {ed.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{ed.fit}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Ecosystem */}
      <section aria-labelledby="ecosystem-heading" className="space-y-6">
        <div className="space-y-1.5 max-w-2xl">
          <h2 id="ecosystem-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            {isFa ? "اکوسیستم پارچ" : "Ecosystem"}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            {isFa
              ? "مستندات، مخازن رسمی و منابع توسعه‌دهندگان."
              : "Official documentation, repositories, and developer resources."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ecosystem.map((item) => {
            const Icon = item.icon;
            return item.external ? (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-border bg-card/70 p-5 transition-colors hover:border-primary/50 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon className="size-5 text-parch shrink-0" aria-hidden="true" />
                  <ArrowUpRight className="size-4 text-muted-foreground shrink-0" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground group-hover:text-parch transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </a>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="group rounded-xl border border-border bg-card/70 p-5 transition-colors hover:border-primary/50 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon className="size-5 text-parch shrink-0" aria-hidden="true" />
                  <ArrowIcon className="size-4 text-muted-foreground shrink-0" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground group-hover:text-parch transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. Announcements & Latest Updates (Prominent 3-column editorial strip) */}
      <section aria-labelledby="updates-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 id="updates-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              {isFa ? "اطلاعیه‌ها و آخرین انتشارها" : "Announcements & Releases"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isFa
                ? "گزارش‌های توسعه، یادداشت‌های انتشار و تازه‌های پروژه پارچ."
                : "Release notes, engineering updates, and project dispatches."}
            </p>
          </div>
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-parch hover:underline shrink-0"
          >
            <span>{isFa ? "مشاهده همه اطلاعیه‌ها" : "All announcements"}</span>
            <ArrowIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/${locale}/blog/${post.slug}`}
              className="group rounded-2xl border border-border bg-card/80 p-6 transition-colors hover:border-primary/50 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="rounded-md border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-semibold text-parch">
                    {post.category}
                  </span>
                  <span className="font-mono text-muted-foreground">
                    {post.date.slice(0, 10)}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-parch transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                  {post.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground group-hover:text-parch transition-colors">
                <span>{isFa ? "مطالعه اطلاعیه" : "Read announcement"}</span>
                <ArrowIcon className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Community & Contribution */}
      <section
        aria-labelledby="community-heading"
        className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8 lg:p-10 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 id="community-heading" className="text-2xl font-bold tracking-tight">
              {isFa ? "جامعه کاربری و مشارکت" : "Community and contribution"}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isFa
                ? "پارچ یک پروژه آزاد و جامعه‌محور است. می‌توانید در انجمن گفتگو کنید، باگ گزارش دهید یا در توسعه کد و ترجمه مشارکت کنید."
                : "Parch is built in the open. Join the forum, report issues, share feedback, or contribute code and translations."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="https://forum.parchlinux.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-lg border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
            >
              {isFa ? "انجمن" : "Forum"}
            </a>
            <a
              href="https://feedback.parchlinux.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-lg border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
            >
              {isFa ? "بازخوردها" : "Feedback"}
            </a>
            <Link
              href={`/${locale}/contributors`}
              className="inline-flex h-10 items-center rounded-lg border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
            >
              {isFa ? "مشارکت‌کنندگان" : "Contributors"}
            </Link>
            <a
              href="https://daramet.com/parchlinux"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {isFa ? "حمایت مالی" : "Donate"}
            </a>
          </div>
        </div>

        {sponsors.length > 0 && (
          <div className="border-t border-border/60 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {isFa ? "حامیان زیرساخت" : "Infrastructure Sponsors"}
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {sponsors.map((sponsor) => (
                  <a
                    key={sponsor.id}
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-background/80 px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
                  >
                    <Image
                      src={sponsor.logo}
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={24}
                      className="size-6 object-contain"
                    />
                    <span>{sponsor.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <a
              href="mailto:contact@parchlinux.com"
              className="text-xs font-medium text-parch hover:underline shrink-0"
            >
              {isFa ? "حمایت از پروژه (اسپانسرینگ) ←" : "Become a sponsor ->"}
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
