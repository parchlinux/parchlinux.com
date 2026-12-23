import Image from "next/image";
import Link from "next/link";
import { routing } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";
import { sponsors } from "@/data/sponsors";
import DesktopShowcase from "@/components/custom/main/desktop-showcase";
import EditionPicker from "@/components/custom/main/edition-picker";
import { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Download,
  FolderGit2,
  Globe2,
  Package,
  RotateCcw,
  ShoppingBag,
  SlidersHorizontal,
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

  const solvedHeadaches = isFa
    ? [
        {
          icon: RotateCcw,
          title: "اسنپ‌شات‌های Btrfs",
          body: "به‌روزرسانی خراب شد؟ در ۱۰ ثانیه از منوی بوت به وضعیت سالم قبلی برگردید. انتشار غلتان وقتی آرامش دارد که پشتیبان خودکار همراهش باشد.",
        },
        {
          icon: ShoppingBag,
          title: "ParchStore و Parch Doctor",
          body: "مخازن Arch، AUR، Flathub، فایل‌های .deb و AppImage در یک جا، همراه با بررسی خودکار سلامت سیستم برای رفع خطاهای رایج.",
        },
        {
          icon: Globe2,
          title: "MirrorMan و آینه فلت‌پک",
          body: "دانلود سریع و پایدار بسته‌ها با رتبه‌بندی هوشمند آینه‌ها، حتی روی اینترنت‌های کند یا محدود.",
        },
        {
          icon: SlidersHorizontal,
          title: "Parch Tweaks، مدیریت کرنل و GameHub",
          body: "فونت‌ها، پوسته ترمینال، کرنل و تنظیمات بازی را بدون حفظ کردن فایل‌های کانفیگ تنظیم کنید.",
        },
      ]
    : [
        {
          icon: RotateCcw,
          title: "Btrfs Snapshots",
          body: "Bad update? Roll back in 10 seconds from the boot menu. Rolling release stays practical because automatic pre- and post-update snapshots back you up.",
        },
        {
          icon: ShoppingBag,
          title: "ParchStore & Parch Doctor",
          body: "Arch repos, AUR, Flathub, .deb packages, and AppImages in one place, plus built-in system health checks when something needs fixing.",
        },
        {
          icon: Globe2,
          title: "MirrorMan & Flatpak Proxy Mirror",
          body: "Fast, resilient downloads with Rust-based mirror ranking, even on slow or restricted networks.",
        },
        {
          icon: SlidersHorizontal,
          title: "Parch Tweaks, Kernel Manager & GameHub",
          body: "Tune fonts, shells, kernels, and gaming setups without memorizing config files or editing system scripts by hand.",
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
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 pb-20 space-y-20 sm:space-y-24">
      {/* 1. Hero: Internal Trigger -> Immediate Clarity */}
      <section className="pt-4 sm:pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Link
              href={`/${locale}/blog/pastor-0-4-0-release`}
              className="inline-flex items-center gap-2.5 rounded-lg border border-border bg-card px-3.5 py-2 text-xs sm:text-sm font-medium text-foreground hover:border-primary/50 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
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
                  ? "text-3xl sm:text-5xl leading-[1.25]"
                  : "text-3xl sm:text-5xl leading-[1.12]"
              }`}
            >
              {isFa
                ? "قدرت آرچ لینوکس، بدون تنظیمات طولانی و نگرانی از آپدیت"
                : "Rock-solid, all-rounder GNU/Linux distribution"}
            </h1>

            <p
              className={`text-base sm:text-lg text-muted-foreground max-w-xl ${
                isFa ? "leading-[1.8]" : "leading-relaxed"
              }`}
            >
              {isFa
                ? "یک توزیع غلتان و بدون تله‌متری با اسنپ‌شات‌های خودکار Btrfs، پارچ‌استور و پشتیبانی فارسی و عربی که از همان بوت اول درست و تمیز کار می‌کند."
                : "Focused on a solid experience with user-friendliness as the main goal, featuring Parch apps and built on Arch Linux."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/${locale}/download`}
                className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>{isFa ? "دانلود پارچ" : "Download Parch"}</span>
              </Link>
              <Link
                href={`/${locale}/install`}
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
              >
                <span>
                  {isFa ? "امتحان روی فلش (راهنمای نصب)" : "Try on USB (Install Guide)"}
                </span>
                <ArrowIcon className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-1.5">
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
            <div className="mt-3 flex items-center px-1 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Image
                  src="/logo.svg"
                  width={14}
                  height={14}
                  alt=""
                  aria-hidden="true"
                  className="size-3.5 shrink-0"
                />
                <span>{isFa ? "میزکار KDE Plasma 6" : "KDE Plasma 6 Desktop"}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why People Stay on Parch (Real Tools, Plain Language) */}
      <section aria-labelledby="stay-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <h2 id="stay-heading" className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            {isFa
              ? "چرا پارچ؟"
              : "Why Parch?"}
          </h2>
          <p className={`text-sm sm:text-base text-muted-foreground ${isFa ? "leading-[1.8]" : "leading-relaxed"}`}>
            {isFa
              ? "ابزارهای بومی پارچ برای حل مشکلات واقعی روزمره نوشته شده‌اند، نه برای پر کردن فهرست ویژگی‌ها."
              : "Native tools written by the Parch team to solve real day-to-day headaches rather than pad a spec sheet."}
          </p>
          <div className="pt-2">
            <Link
              href={`/${locale}/features`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-parch hover:underline"
            >
              <span>{isFa ? "لیست قابلیت‌ها و امکانات" : "Explore all features & capabilities"}</span>
              <ArrowIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <Link
            href={`/${locale}/blog/pastor-0-4-0-release`}
            className="group block pt-3"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-1.5 transition-colors group-hover:border-primary/50">
              <div className="overflow-hidden rounded-xl border border-border/60">
                <Image
                  src="/blog/en/pastor-0-4-0-release/cover.png"
                  alt={
                    isFa
                      ? "نمای نرم‌افزار فروشگاه پارچ (پاستور) نسخه ۰.۴.۰"
                      : "Parch Store (Pastor) 0.4.0 interface preview"
                  }
                  width={1280}
                  height={720}
                  quality={75}
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="w-full h-auto object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-1 text-xs text-muted-foreground">
              <span>{isFa ? "فروشگاه پارچ (پاستور)" : "Parch Store (Pastor)"}</span>
              <span className="font-mono">{isFa ? "نسخه ۰.۴.۰" : "v0.4.0"}</span>
            </div>
          </Link>
        </div>

        <div className="lg:col-span-7 divide-y divide-border border-t border-b border-border">
          {solvedHeadaches.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="py-6 flex gap-4 sm:gap-5 items-start">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-parch mt-0.5">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className={`text-sm text-muted-foreground ${isFa ? "leading-[1.75]" : "leading-relaxed"}`}>
                    {item.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Authentic Desktop Showcase */}
      <DesktopShowcase locale={locale} />

      {/* 4. Low-Friction Edition Picker */}
      <EditionPicker locale={locale} />

      {/* 5. Ecosystem */}
      <section aria-labelledby="ecosystem-heading" className="space-y-6">
        <div className="space-y-1.5 max-w-2xl">
          <h2 id="ecosystem-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            {isFa ? "مستندات و مخازن" : "Documentation & Repositories"}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            {isFa
              ? "هر چیزی که برای نصب، بسته‌بندی و مشارکت نیاز دارید."
              : "Everything you need for installing, packaging, and contributing."}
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

      {/* 6. Latest from the Community */}
      <section aria-labelledby="updates-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 id="updates-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
              {isFa ? "آخرین یادداشت‌ها و انتشارها" : "Recent Release Notes & Community"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isFa
                ? "گزارش‌های توسعه و یادداشت‌های انتشار به قلم تیم پارچ."
                : "Development dispatches and release notes written by Parch maintainers."}
            </p>
          </div>
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-parch hover:underline shrink-0"
          >
            <span>{isFa ? "مشاهده همه مطالب" : "All announcements"}</span>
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
                <span>{isFa ? "مطالعه مطلب" : "Read more"}</span>
                <ArrowIcon className="size-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. Built by Real Humans */}
      <section
        aria-labelledby="community-heading"
        className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8 lg:p-10 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 id="community-heading" className="text-2xl font-bold tracking-tight">
              {isFa ? "ساخته‌شده توسط توسعه‌دهندگان واقعی" : "Built by real humans"}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {isFa
                ? "پارچ توسط تیمی از برنامه‌نویسان، طراحان و مترجمان ساخته می‌شود که خودشان هر روز از آن استفاده می‌کنند. در انجمن سوال بپرسید یا در گیت‌هاب همراه شوید."
                : "Parch is built by maintainers, designers, and translators who daily-drive it. Ask questions on the forum, join Matrix rooms, or contribute on GitHub."}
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
            <Link
              href={`/${locale}/team`}
              className="inline-flex h-10 items-center rounded-lg border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
            >
              {isFa ? "تیم" : "Team"}
            </Link>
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
              {isFa ? "حمایت از پروژه (اسپانسرینگ)" : "Become a sponsor"}
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
