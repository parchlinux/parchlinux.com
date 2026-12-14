import DownloadCard from "@/components/custom/download/download-card";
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
  Monitor,
  Layers,
  Feather,
  Terminal,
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
        { icon: Monitor, label: "تازه‌واردها و مهاجرت از ویندوز", edition: "KDE Plasma", detail: "چیدمان آشنا، بیشترین امکانات و شخصی‌سازی کامل" },
        { icon: Layers, label: "تجربه مینیمال و مدرن Wayland", edition: "GNOME", detail: "محیط متمرکز با میانبرهای کیبورد و تاچ‌پد" },
        { icon: Feather, label: "سخت‌افزارهای قدیمی یا رم کم", edition: "XFCE", detail: "سبک، سریع و پایدار روی سیستم‌های با ۲ تا ۴ گیگابایت رم" },
        { icon: Terminal, label: "کاربران حرفه‌ای و کاشی‌کار", edition: "Hyprland (RC)", detail: "کامپوزیتور سریع Wayland (کاندید انتشار)" },
      ]
    : [
        { icon: Monitor, label: "Windows switchers & power users", edition: "KDE Plasma", detail: "Familiar layout, rich settings, and full customization" },
        { icon: Layers, label: "Clean, distraction-free Wayland", edition: "GNOME", detail: "Focused workspace with smooth touchpad gestures" },
        { icon: Feather, label: "Older laptops or low-RAM PCs", edition: "XFCE", detail: "Lightweight desktop that stays snappy on 2-4 GB RAM" },
        { icon: Terminal, label: "Tiling Wayland enthusiasts", edition: "Hyprland (RC)", detail: "Keyboard-driven dynamic tiling compositor (Release Candidate)" },
      ];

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

      {/* Edition Chooser Helper */}
      <section aria-labelledby="edition-guide-heading" className="rounded-2xl border border-border bg-card/70 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 id="edition-guide-heading" className="text-base sm:text-lg font-bold text-foreground">
            {isFa ? "کدام نسخه برای شما مناسب‌تر است؟" : "Which edition should I pick?"}
          </h2>
          <Link
            href={`/${locale}/install`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-parch hover:underline"
          >
            <span>{isFa ? "مطالعه راهنمای نصب" : "Read the install guide"}</span>
            <ArrowIcon className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {editionGuide.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.edition} className="rounded-xl border border-border bg-background/70 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-parch">
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <p className="text-xs font-semibold">{item.edition}</p>
                </div>
                <p className="text-xs font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editions Grid */}
      <section aria-label={isFa ? "نسخه‌های قابل دانلود" : "Downloadable editions"}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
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
                  <code>{`# Compare output with the card checksum\nmd5sum Parchlinux-*.iso\n\n# Once .sha256 / .sig are published:\nsha256sum -c Parchlinux-*.iso.sha256\ngpg --verify Parchlinux-*.iso.sig Parchlinux-*.iso`}</code>
                </pre>
              </div>
              <div className="rounded-xl border border-border bg-background/70 p-4 space-y-2">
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
