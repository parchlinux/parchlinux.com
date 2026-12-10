import DownloadCard from "@/components/custom/download/download-card";
import { Button } from "@/components/ui/button";
import downloads from "@/data/download";
import { routing } from "@/i18n/routing";
import { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { use } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  MessageSquare,
  BookOpen,
  ExternalLink,
  Cpu,
  MemoryStick,
  HardDrive,
  Usb,
  ShieldCheck,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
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
    ? "دانلود پارچ لینوکس | Parch GNU/Linux"
    : "Download Parch Linux | Official ISO Releases";
  const description = isFa
    ? "دانلود مستقیم آخرین ایمیج‌های نصب پارچ لینوکس برای میزکارهای پلاسما ۶، گنوم، XFCE و هایپرلند با راهنمای بررسی اصالت و پیش‌نیازها."
    : "Download official Parch Linux ISOs for KDE Plasma 6, GNOME, XFCE, and Hyprland. Includes system requirements, verification steps, and USB creation guide.";

  return {
    title,
    description,
    alternates: {
      canonical: `https://parchlinux.com/${locale}/download`,
      languages: {
        en: "https://parchlinux.com/en/download",
        fa: "https://parchlinux.com/fa/download",
        "x-default": "https://parchlinux.com/en/download",
      },
    },
    openGraph: {
      title,
      description,
      url: `https://parchlinux.com/${locale}/download`,
      siteName: "Parch GNU/Linux",
      locale: isFa ? "fa_IR" : "en_US",
      type: "website",
      images: [
        {
          url: "https://parchlinux.com/images/sitep1.webp",
          width: 1200,
          height: 675,
          alt: isFa ? "دانلود پارچ لینوکس" : "Download Parch Linux",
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

export default function Download({ params }: PageProps<"/[locale]">) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const isFa = locale === "fa";
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const t = useTranslations("DownloadPage");

  const translatedDownloads = downloads.map((download) => {
    const key = download.title;

    return {
      ...download,
      title: t(`titles.${key}` as any),
      description: t(`descriptions.${key}` as any),
      links: download.links.map((link) => ({
        ...link,
        title: t(`downloadTitles.${link.version.toLowerCase()}` as any),
      })),
    };
  });

  const editionGuide = isFa
    ? [
        { label: "تازه‌واردها و مهاجرت از ویندوز", edition: "KDE Plasma", detail: "چیدمان آشنا، بیشترین امکانات و شخصی‌سازی کامل" },
        { label: "تجربه مینیمال و مدرن Wayland", edition: "GNOME", detail: "محیط متمرکز با میانبرهای کیبورد و تاچ‌پد" },
        { label: "سخت‌افزارهای قدیمی یا رم کم", edition: "XFCE", detail: "سبک، سریع و پایدار روی سیستم‌های با ۲ تا ۴ گیگابایت رم" },
        { label: "کاربران حرفه‌ای و کاشی‌کار", edition: "Hyprland (RC)", detail: "کامپوزیتور سریع Wayland برای گردش کار کیبورد-محور" },
      ]
    : [
        { label: "Switching from Windows or want full control", edition: "KDE Plasma", detail: "Familiar layout, rich settings, and full customization" },
        { label: "Clean, distraction-free Wayland", edition: "GNOME", detail: "Focused workspace with smooth touchpad gestures" },
        { label: "Older laptops or low-RAM PCs", edition: "XFCE", detail: "Lightweight desktop that stays snappy on 2-4 GB RAM" },
        { label: "Tiling Wayland enthusiasts", edition: "Hyprland (RC)", detail: "Keyboard-driven dynamic tiling compositor (Release Candidate)" },
      ];

  const requirements = [
    { icon: Cpu, text: t("requirements.cpu") },
    { icon: MemoryStick, text: t("requirements.ram") },
    { icon: HardDrive, text: t("requirements.storage") },
    { icon: Usb, text: t("requirements.usb") },
  ];

  const quickSteps = [
    { step: "1", title: t("quickStart.step1Title"), desc: t("quickStart.step1Desc") },
    { step: "2", title: t("quickStart.step2Title"), desc: t("quickStart.step2Desc") },
    { step: "3", title: t("quickStart.step3Title"), desc: t("quickStart.step3Desc") },
  ];

  return (
    <div className="container mx-auto max-w-7xl lg:px-4 md:px-8 sm:px-6 px-4 py-4 sm:py-8 space-y-10 sm:space-y-12">
      {/* Hero */}
      <section className="text-center max-w-3xl mx-auto pt-2 pb-1 space-y-3">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
          {t("heroTitle")}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {t("heroSubtitle")}
        </p>
        <p className="text-xs text-muted-foreground">
          {isFa
            ? "پارچ یک توزیع غلتان (Rolling Release) است: تاریخ ساخت ایمیج فقط زمان ایجاد ISO را نشان می‌دهد و پس از نصب با یک دستور به آخرین بسته‌ها به‌روز می‌شود."
            : "Parch is a rolling release: build dates (YYYY-MM-DD) show when the ISO snapshot was generated. Once installed, your system updates continuously via pacman."}
        </p>
      </section>

      {/* Edition Chooser Helper */}
      <section aria-labelledby="edition-guide-heading" className="rounded-2xl border border-border/70 bg-card/60 p-5 sm:p-6">
        <h2 id="edition-guide-heading" className="text-base sm:text-lg font-bold text-foreground mb-3">
          {isFa ? "کدام نسخه برای شما مناسب‌تر است؟" : "Which edition should I pick?"}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {editionGuide.map((item) => (
            <div key={item.edition} className="rounded-xl border border-border/60 bg-background/60 p-3.5 space-y-1">
              <p className="text-xs font-semibold text-parch">{item.edition}</p>
              <p className="text-xs font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Editions Grid - Balanced 2x2 */}
      <section aria-label={isFa ? "نسخه‌های قابل دانلود" : "Downloadable editions"}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {translatedDownloads.map((download) => (
            <DownloadCard
              key={download.logo}
              logo={download.logo}
              title={download.title}
              description={download.description}
              image={download.image}
              isRC={download.isRC}
              hashs={download.hashs}
              links={download.links}
            />
          ))}
        </div>
      </section>

      {/* Collapsible Verify Your Download */}
      <section aria-labelledby="verify-heading">
        <details className="group rounded-2xl border border-border/70 bg-card/60 p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
            <span className="inline-flex items-center gap-2.5 text-base sm:text-lg" id="verify-heading">
              <ShieldCheck className="size-5 text-parch" aria-hidden="true" />
              {isFa ? "بررسی اصالت فایل ISO پس از دانلود" : "Verify your download"}
            </span>
            <ChevronDown className="size-5 text-muted-foreground transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="mt-4 space-y-4 border-t border-border/50 pt-4 text-sm text-muted-foreground">
            <p>
              {isFa
                ? "پیش از رایت ایمیج روی فلش، چکسام فایل دانلودشده را با مقدار درج‌شده در کارت نسخه مطابقت دهید. (فایل‌های SHA-256 و امضای GPG به‌زودی روی مخزن آینه منتشر می‌شوند؛ در حال حاضر MD5 رسمی روی کارت‌ها قرار دارد.)"
                : "Before flashing the ISO to USB, compare the downloaded file hash against the checksum listed on its card above. (SHA-256 checksums and detached GPG .sig files are rolling out on the mirror; legacy MD5 hashes are currently published.)"}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" dir="ltr">
              <div className="rounded-xl border border-border/60 bg-muted/40 p-4 space-y-2">
                <p className="text-xs font-semibold text-foreground">Linux / macOS Terminal</p>
                <pre className="overflow-x-auto text-xs font-mono text-foreground/90">
                  <code>{`# Compare output with the card checksum\nmd5sum Parchlinux-*.iso\n\n# Once .sha256 / .sig are published:\nsha256sum -c Parchlinux-*.iso.sha256\ngpg --verify Parchlinux-*.iso.sig Parchlinux-*.iso`}</code>
                </pre>
              </div>
              <div className="rounded-xl border border-border/60 bg-muted/40 p-4 space-y-2">
                <p className="text-xs font-semibold text-foreground">Windows PowerShell</p>
                <pre className="overflow-x-auto text-xs font-mono text-foreground/90">
                  <code>{`# Compare Hash output with the card checksum\nGet-FileHash .\\Parchlinux-*.iso -Algorithm MD5\n\n# For SHA-256:\nGet-FileHash .\\Parchlinux-*.iso -Algorithm SHA256`}</code>
                </pre>
              </div>
            </div>
          </div>
        </details>
      </section>

      {/* System Requirements */}
      <section aria-labelledby="requirements-heading" className="rounded-2xl border border-border/70 bg-card/60 p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <h2 id="requirements-heading" className="text-xl sm:text-2xl font-bold text-foreground">
            {t("requirements.title")}
          </h2>
          <p className="text-sm text-muted-foreground">{t("requirements.subtitle")}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {requirements.map((req) => {
            const Icon = req.icon;
            return (
              <div key={req.text} className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/60 p-4">
                <Icon className="size-5 shrink-0 text-parch mt-0.5" aria-hidden="true" />
                <span className="text-sm font-medium text-foreground">{req.text}</span>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground">
          {isFa
            ? "نکته برای کارت‌های گرافیک NVIDIA: هنگام بوت از منوی زنده (Live USB)، در صورت نیاز گزینه درایور مناسب را انتخاب کنید و پس از نصب از ابزار Kernel Manager یا مخازن رسمی برای درایور اختصاصی استفاده کنید."
            : "NVIDIA & Wayland note: Secure Boot should be disabled before booting the Live USB unless you enroll custom keys. Proprietary NVIDIA drivers can be selected at boot or installed cleanly post-install."}
        </p>
      </section>

      {/* Quick Start + Link to Full Install Guide */}
      <section aria-labelledby="quickstart-heading" className="rounded-2xl border border-border/70 bg-card/60 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <h2 id="quickstart-heading" className="text-xl sm:text-2xl font-bold text-foreground">
              {t("quickStart.title")}
            </h2>
            <p className="text-sm text-muted-foreground">{t("quickStart.subtitle")}</p>
          </div>
          <Button asChild variant="outline" className="rounded-full shrink-0">
            <Link href={`/${locale}/install`} className="inline-flex items-center gap-2">
              <span>{isFa ? "راهنمای کامل نصب و ساخت فلش" : "Full Install & USB Guide"}</span>
              <ArrowIcon className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickSteps.map((item) => (
            <div key={item.step} className="rounded-xl border border-border/60 bg-background/60 p-4 space-y-2">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-parch">
                {item.step}
              </span>
              <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Community & Forum Callout */}
      <section className="rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-start">
          <div className="inline-flex items-center gap-2 text-parch font-semibold text-sm">
            <MessageSquare size={16} aria-hidden="true" />
            <span>{t("community.title")}</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xl">
            {t("community.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <Button asChild size="lg" className="rounded-xl shadow-xs">
            <a
              href="https://forum.parchlinux.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageSquare size={16} aria-hidden="true" />
              <span>{t("community.forumButton")}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </Button>

          <Button asChild variant="outline" size="lg" className="rounded-xl">
            <a
              href={`https://wiki.parchlinux.com/${locale}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <BookOpen size={16} aria-hidden="true" />
              <span>{t("community.wikiButton")}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
