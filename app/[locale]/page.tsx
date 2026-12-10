import Image from "next/image";
import Link from "next/link";
import { routing } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";
import { sponsors } from "@/data/sponsors";
import DesktopShowcase from "@/components/custom/main/desktop-showcase";
import { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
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
          num: "01",
          title: "اسنپ‌شات خودکار Btrfs",
          body: "پیش و پس از هر به‌روزرسانی به‌صورت خودکار نقطه بازیابی ساخته می‌شود تا در صورت بروز خطا با یک انتخاب از منوی بوت به وضعیت قبلی برگردید.",
        },
        {
          num: "02",
          title: "پارچ‌استور و ابزارهای سیستمی",
          body: "فروشگاه یکپارچه ParchStore برای Arch، AUR، Flathub، .deb و AppImage در کنار Kernel Manager و MirrorMan (نوشته‌شده با Rust).",
        },
        {
          num: "03",
          title: "فارسی‌سازی بومی و پروژه هم‌نوا",
          body: "پشتیبانی کامل از RTL، فونت‌های بهینه، تقویم جلالی و پروژه هم‌نوا برای نصب کاملاً آفلاین با صفحه‌خوان برای کاربران نابینا.",
        },
        {
          num: "04",
          title: "پایه غلتان آرچ، بدون تله‌متری",
          body: "هم‌راستا با مخازن رسمی Arch Linux، همیشه به‌روز بدون نیاز به نصب مجدد و بدون هیچ‌گونه ردیابی یا جمع‌آوری داده کاربر.",
        },
      ]
    : [
        {
          num: "01",
          title: "Automatic Btrfs rollbacks",
          body: "Pre- and post-update snapshots are created automatically so you can recover cleanly from the boot menu if an update breaks.",
        },
        {
          num: "02",
          title: "ParchStore & system utilities",
          body: "One native app store for Arch repos, AUR, Flathub, .deb, and AppImage, paired with Kernel Manager and Rust-based MirrorMan.",
        },
        {
          num: "03",
          title: "Persian/RTL & Project Hamnava",
          body: "First-class RTL layout, tuned Persian fonts, Jalali calendar, and Project Hamnava for offline screen-reader accessible installation.",
        },
        {
          num: "04",
          title: "Rolling Arch base, zero telemetry",
          body: "Aligned closely with upstream Arch Linux so software stays current without reinstalls, with zero telemetry or user tracking.",
        },
      ];

  const editions = isFa
    ? [
        {
          name: "KDE Plasma",
          status: "رسمی",
          isPreview: false,
          fit: "مناسب برای مهاجران از ویندوز و کاربران حرفه‌ای که شخصی‌سازی کامل می‌خواهند.",
        },
        {
          name: "GNOME",
          status: "رسمی",
          isPreview: false,
          fit: "مناسب برای محیط مدرن Wayland، متمرکز و بدون شلوغی با میانبرهای کیبورد.",
        },
        {
          name: "XFCE",
          status: "رسمی",
          isPreview: false,
          fit: "مناسب برای سخت‌افزارهای قدیمی‌تر و سیستم‌هایی با حافظه رم محدود.",
        },
        {
          name: "Hyprland",
          status: "کاندید انتشار",
          isPreview: true,
          fit: "کامپوزیتور کاشی‌کار Wayland برای کاربران کیبورد-محور (در مرحله آزمایشی).",
        },
      ]
    : [
        {
          name: "KDE Plasma",
          status: "Official",
          isPreview: false,
          fit: "Best for Windows switchers and power users who want full customization.",
        },
        {
          name: "GNOME",
          status: "Official",
          isPreview: false,
          fit: "Best for a clean, distraction-free Wayland workflow with touchpad gestures.",
        },
        {
          name: "XFCE",
          status: "Official",
          isPreview: false,
          fit: "Best for older laptops and low-RAM hardware needing responsive performance.",
        },
        {
          name: "Hyprland",
          status: "Release Candidate",
          isPreview: true,
          fit: "Dynamic tiling Wayland compositor for keyboard-driven workflows (preview build).",
        },
      ];

  const ecosystem = isFa
    ? [
        {
          name: "مخازن نرم‌افزاری و فلت‌هاب",
          desc: "مخازن Pacman (world و void) و آینه فلت‌هاب پارچ.",
          href: `/${locale}/repo`,
          external: false,
        },
        {
          name: "پرتال توسعه‌دهندگان",
          desc: "معماری بسته‌بندی، ساخت ISO و مستندات فنی.",
          href: "https://developer.parchlinux.com",
          external: true,
        },
        {
          name: "ویکی و صفحات راهنما (Man)",
          desc: "مستندات کاربری و راهنمای ابزارهای خط فرمان.",
          href: `https://wikinext.parchlinux.com/${locale}`,
          external: true,
        },
        {
          name: "کد منبع (GitHub)",
          desc: "مخازن عمومی ابزارها و پروفایل‌های رسمی پارچ.",
          href: "https://github.com/parchlinux",
          external: true,
        },
      ]
    : [
        {
          name: "Repositories & Flathub Mirror",
          desc: "Pacman repositories (world, void) and Flathub proxy mirror.",
          href: `/${locale}/repo`,
          external: false,
        },
        {
          name: "Developer Portal",
          desc: "Packaging, ISO generation, and architecture documentation.",
          href: "https://developer.parchlinux.com",
          external: true,
        },
        {
          name: "Wiki & Manual Pages",
          desc: "User guides, troubleshooting, and CLI documentation.",
          href: `https://wikinext.parchlinux.com/${locale}`,
          external: true,
        },
        {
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
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-[#40E0D0]" aria-hidden="true" />
              <span>
                {isFa
                  ? "انتشار جدید: پارچ‌استور ۰.۴.۰"
                  : "New release: ParchStore 0.4.0"}
              </span>
              <ArrowIcon className="size-3.5" aria-hidden="true" />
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
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>{isFa ? "دانلود پارچ" : "Download Parch"}</span>
              </Link>
              <Link
                href={`/${locale}/features`}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card/70 px-6 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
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
          {pillars.map((item) => (
            <div key={item.num} className="py-6 flex gap-5 sm:gap-7 items-start">
              <span className="text-xs font-mono font-bold text-parch pt-1 shrink-0">
                {item.num}
              </span>
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className={`text-sm text-muted-foreground ${isFa ? "leading-[1.75]" : "leading-relaxed"}`}>
                  {item.body}
                </p>
              </div>
            </div>
          ))}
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
          {editions.map((ed) => (
            <Link
              key={ed.name}
              href={`/${locale}/download`}
              className="group rounded-xl border border-border bg-card/70 p-5 transition-colors hover:border-primary/50 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-parch transition-colors">
                  {ed.name}
                </h3>
                <span
                  className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${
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
          ))}
        </div>
      </section>

      {/* 5. Asymmetric Split: Ecosystem + Latest Updates */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold tracking-tight">
              {isFa ? "اکوسیستم پارچ" : "Ecosystem"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {isFa
                ? "مستندات، مخازن رسمی و منابع توسعه‌دهندگان."
                : "Official documentation, repositories, and developer resources."}
            </p>
          </div>

          <div className="divide-y divide-border rounded-xl border border-border bg-card/70">
            {ecosystem.map((item) =>
              item.external ? (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 p-4 transition-colors hover:bg-muted/40"
                >
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-foreground group-hover:text-parch transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground mt-0.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="group flex items-start justify-between gap-4 p-4 transition-colors hover:bg-muted/40"
                >
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-foreground group-hover:text-parch transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <ArrowIcon className="size-4 shrink-0 text-muted-foreground mt-0.5" aria-hidden="true" />
                </Link>
              )
            )}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-bold tracking-tight">
                {isFa ? "آخرین نوشته‌ها" : "Latest updates"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {isFa ? "اخبار انتشارها و گزارش‌های توسعه." : "Release notes and engineering updates."}
              </p>
            </div>
            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center gap-1 text-sm font-medium text-parch hover:underline shrink-0"
            >
              <span>{isFa ? "بلاگ" : "All posts"}</span>
              <ArrowIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-border rounded-xl border border-border bg-card/70">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/${locale}/blog/${post.slug}`}
                className="group block p-4 transition-colors hover:bg-muted/40 space-y-1"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-parch transition-colors line-clamp-1">
                    {post.title}
                  </h3>
                  <span className="text-xs text-muted-foreground shrink-0">
                    {post.date.slice(0, 10)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {post.description}
                </p>
              </Link>
            ))}
          </div>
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
              className="inline-flex h-10 items-center rounded-full border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
            >
              {isFa ? "انجمن" : "Forum"}
            </a>
            <a
              href="https://feedback.parchlinux.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-full border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
            >
              {isFa ? "بازخوردها" : "Feedback"}
            </a>
            <Link
              href={`/${locale}/contributors`}
              className="inline-flex h-10 items-center rounded-full border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
            >
              {isFa ? "مشارکت‌کنندگان" : "Contributors"}
            </Link>
            <a
              href="https://daramet.com/parchlinux"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {isFa ? "حمایت مالی" : "Donate"}
            </a>
          </div>
        </div>

        {sponsors.length > 0 && (
          <div className="border-t border-border/60 pt-4 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">
            <span>{isFa ? "حامیان زیرساخت:" : "Infrastructure sponsors:"}</span>
            {sponsors.map((sponsor) => (
              <a
                key={sponsor.id}
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-parch transition-colors"
              >
                {sponsor.name}
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
