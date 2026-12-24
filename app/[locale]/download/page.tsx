import DownloadCard from "@/components/custom/download/download-card";
import EditionPicker from "@/components/custom/main/edition-picker";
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
    ? "دانلود مستقیم آخرین ایمیج‌های نصب پارچ لینوکس برای میزکارهای پلاسما ۶، گنوم، XFCE، هایپرلند و پارچ لایت (labwc) با راهنمای بررسی اصالت و پیش‌نیازها."
    : "Download official Parch Linux ISOs for Plasma 6, GNOME, XFCE, Hyprland, and Parch Lite (labwc). Includes system requirements, verification steps, and USB creation guide.";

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
          width: 2420,
          height: 1353,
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
    const key = download.title as "kde" | "gnome" | "xfce" | "hyprland" | "lite";

    return {
      ...download,
      title: t(`titles.${key}`),
      description: t(`descriptions.${key}`),
      links: download.links.map((link) => ({
        ...link,
        title: t(`downloadTitles.${link.version.toLowerCase() as "x64"}`),
      })),
    };
  });

  const requirements = [
    { icon: Cpu, text: t("requirements.cpu") },
    { icon: MemoryStick, text: t("requirements.ram") },
    { icon: HardDrive, text: t("requirements.storage") },
    { icon: Usb, text: t("requirements.usb") },
  ];

  const quickSteps = [
    { step: "01", title: t("quickStart.step1Title"), desc: t("quickStart.step1Desc") },
    { step: "02", title: t("quickStart.step2Title"), desc: t("quickStart.step2Desc") },
    { step: "03", title: t("quickStart.step3Title"), desc: t("quickStart.step3Desc") },
  ];

  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-10 space-y-12 sm:space-y-14">
      {/* Header */}
      <section className="max-w-3xl space-y-3">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
          {t("heroTitle")}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {t("heroSubtitle")}
        </p>
        <p className="text-xs text-muted-foreground">
          {isFa
            ? "پارچ یک توزیع غلتان (Rolling Release) است: تاریخ ساخت (YYYY-MM-DD) زمان ایجاد ISO را نشان می‌دهد و پس از نصب با یک دستور به‌روز می‌شود."
            : "Parch is a rolling release: build dates (YYYY-MM-DD) show when the ISO snapshot was generated. Once installed, your system updates continuously via pacman."}
        </p>
      </section>

      {/* 10-Second Interactive Edition Picker */}
      <EditionPicker locale={locale} onDownloadPage />

      {/* Editions Grid */}
      <section id="all-editions" className="scroll-mt-24" aria-label={isFa ? "نسخه‌های قابل دانلود" : "Downloadable editions"}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {translatedDownloads.map((download, index) => {
            const isOrphanLast =
              translatedDownloads.length % 2 === 1 &&
              index === translatedDownloads.length - 1;
            return (
              <div
                key={download.logo}
                className={isOrphanLast ? "lg:col-span-2" : undefined}
              >
                <DownloadCard
                  logo={download.logo}
                  title={download.title}
                  description={download.description}
                  image={download.image}
                  isRC={download.isRC}
                  hashs={download.hashs}
                  links={download.links}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Verify Your Download */}
      <section aria-labelledby="verify-heading">
        <details className="group rounded-2xl border border-border bg-card/70 p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
            <span className="inline-flex items-center gap-2.5 text-base sm:text-lg" id="verify-heading">
              <ShieldCheck className="size-5 text-parch" aria-hidden="true" />
              {isFa ? "بررسی اصالت فایل ISO پس از دانلود" : "Verify your download"}
            </span>
            <ChevronDown className="size-5 text-muted-foreground transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <div className="mt-4 space-y-4 border-t border-border/60 pt-4 text-sm text-muted-foreground">
            <p>
              {isFa
                ? "پیش از رایت ایمیج روی فلش، چکسام فایل دانلودشده را با مقدار درج‌شده در کارت نسخه مطابقت دهید."
                : "Before flashing the ISO to USB, compare the downloaded file hash against the checksum listed on its card above."}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" dir="ltr">
              <div className="rounded-xl border border-border bg-background/70 p-4 space-y-2">
                <p className="text-xs font-semibold text-foreground">Linux / macOS Terminal</p>
                <pre className="overflow-x-auto text-xs font-mono text-foreground/90">
                  <code>{`# Compare output with the card checksum\nmd5sum Parchlinux-*.iso\n\n# For Parch Lite (SHA-512):\nsha512sum Parchlinux-lite-*.iso`}</code>
                </pre>
              </div>
              <div className="rounded-xl border border-border bg-background/70 p-4 space-y-2">
                <p className="text-xs font-semibold text-foreground">Windows PowerShell</p>
                <pre className="overflow-x-auto text-xs font-mono text-foreground/90">
                  <code>{`# Compare Hash output with the card checksum\nGet-FileHash .\\Parchlinux-*.iso -Algorithm MD5\n\n# For Parch Lite (SHA-512):\nGet-FileHash .\\Parchlinux-lite-*.iso -Algorithm SHA512`}</code>
                </pre>
              </div>
            </div>
          </div>
        </details>
      </section>

      {/* System Requirements */}
      <section aria-labelledby="requirements-heading" className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8 space-y-5">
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
              <div key={req.text} className="flex items-start gap-3 rounded-xl border border-border bg-background/70 p-4">
                <Icon className="size-5 shrink-0 text-parch mt-0.5" aria-hidden="true" />
                <span className="text-sm font-medium text-foreground">{req.text}</span>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-muted-foreground">
          {isFa
            ? "نکته برای UEFI و NVIDIA: پیش از بوت از فلش، Secure Boot را غیرفعال کنید. برای کارت‌های گرافیک NVIDIA پس از نصب می‌توانید از راهنمای جامع انویدیا در ویکی استفاده کنید."
            : "UEFI & NVIDIA note: Disable Secure Boot before booting the Live USB. NVIDIA desktop and hybrid Optimus setups are covered in the Wiki NVIDIA guide."}
        </p>
      </section>

      {/* Quick Start + Link to Full Install Guide */}
      <section aria-labelledby="quickstart-heading" className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <h2 id="quickstart-heading" className="text-xl sm:text-2xl font-bold text-foreground">
              {t("quickStart.title")}
            </h2>
            <p className="text-sm text-muted-foreground">{t("quickStart.subtitle")}</p>
          </div>
          <Link
            href={`/${locale}/install`}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 shrink-0"
          >
            <span>{isFa ? "راهنمای کامل نصب (بر اساس ویکی)" : "Full Installation Guide"}</span>
            <ArrowIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickSteps.map((item) => (
            <div key={item.step} className="rounded-xl border border-border bg-background/70 p-4 space-y-2">
              <span className="inline-block text-xs font-mono font-semibold text-parch">
                {item.step}
              </span>
              <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Community & Forum Callout */}
      <section className="rounded-2xl border border-border bg-card/70 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-parch font-semibold text-sm">
            <MessageSquare size={16} aria-hidden="true" />
            <span>{t("community.title")}</span>
          </div>
          <p className="text-sm text-muted-foreground max-w-xl">
            {t("community.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="https://forum.parchlinux.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <MessageSquare size={15} aria-hidden="true" />
            <span>{t("community.forumButton")}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>

          <a
            href={`https://wikinext.parchlinux.com/${locale}/installation`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-background px-4 text-sm font-medium transition-colors hover:border-primary/50"
          >
            <BookOpen size={15} aria-hidden="true" />
            <span>{t("community.wikiButton")}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
