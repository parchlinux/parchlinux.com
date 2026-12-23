"use client";

import downloads from "@/data/download";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  RotateCcw,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type DesktopFeel = "familiar" | "clean" | "keyboard";
type MachineType = "modern" | "lightweight";
type EditionKey = "kde" | "gnome" | "xfce" | "hyprland";

interface EditionResultCopy {
  headline: string;
  body: string;
  cta: string;
  secondaryPrefix: string;
  secondaryTargetLabel: string;
  defaultRunnerUp: EditionKey;
  screenshot: string;
  screenshotAlt: string;
  isPortrait?: boolean;
}

const VALID_PICKS: EditionKey[] = ["kde", "gnome", "xfce", "hyprland"];

export default function EditionPicker({
  locale,
  onDownloadPage = false,
}: {
  locale: string;
  onDownloadPage?: boolean;
}) {
  const isFa = locale === "fa";
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;
  const BackIcon = isFa ? ArrowRight : ArrowLeft;

  const [step, setStep] = useState<1 | 2 | "result">(1);
  const [feel, setFeel] = useState<DesktopFeel | null>(null);
  const [picked, setPicked] = useState<EditionKey>("kde");
  const [runnerUp, setRunnerUp] = useState<EditionKey>("xfce");
  const [lightweightNote, setLightweightNote] = useState(false);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const param = new URLSearchParams(window.location.search).get("pick");
    if (param && VALID_PICKS.includes(param as EditionKey)) {
      const key = param as EditionKey;
      const frame = window.requestAnimationFrame(() => {
        setPicked(key);
        setRunnerUp(
          key === "kde" ? "xfce" : key === "gnome" ? "kde" : key === "xfce" ? "kde" : "gnome"
        );
        setStep("result");
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, []);

  const syncQueryParam = (key: EditionKey | null) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (key) {
      url.searchParams.set("pick", key);
    } else {
      url.searchParams.delete("pick");
    }
    window.history.replaceState(null, "", url.toString());
  };

  const handleFeelSelect = (choice: DesktopFeel) => {
    setFeel(choice);
    setStep(2);
  };

  const handleMachineSelect = (choice: MachineType) => {
    const chosenFeel = feel ?? "familiar";

    let primary: EditionKey = "kde";
    let secondary: EditionKey = "xfce";
    let perfNote = false;

    if (choice === "lightweight") {
      primary = "xfce";
      secondary =
        chosenFeel === "familiar"
          ? "kde"
          : chosenFeel === "clean"
            ? "gnome"
            : "hyprland";
      perfNote = true;
    } else {
      if (chosenFeel === "familiar") {
        primary = "kde";
        secondary = "xfce";
      } else if (chosenFeel === "clean") {
        primary = "gnome";
        secondary = "kde";
      } else {
        primary = "hyprland";
        secondary = "xfce";
      }
    }

    setPicked(primary);
    setRunnerUp(secondary);
    setLightweightNote(perfNote);
    setStep("result");
    syncQueryParam(primary);
  };

  const switchToEdition = (key: EditionKey) => {
    setPicked(key);
    setRunnerUp(key === "kde" ? "xfce" : key === "gnome" ? "kde" : key === "xfce" ? "kde" : "gnome");
    setLightweightNote(false);
    setStep("result");
    syncQueryParam(key);
  };

  const startOver = () => {
    setFeel(null);
    setLightweightNote(false);
    setStep(1);
    syncQueryParam(null);
  };

  const copyChecksum = async (value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedHash(value);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const feelOptions: Array<{
    key: DesktopFeel;
    title: string;
    desc: string;
  }> = isFa
    ? [
        {
          key: "familiar",
          title: "آشنا و قابل شخصی‌سازی",
          desc: "نوار وظیفه کلاسیک، سینی سیستم و تنظیمات کامل برای همه بخش‌ها، بدون شلوغی اضافی.",
        },
        {
          key: "clean",
          title: "ساده و بدون حواس‌پرتی",
          desc: "رابط مینیمال، ژست‌های روان تاچ‌پد و یک روش شفاف برای انجام کارها.",
        },
        {
          key: "keyboard",
          title: "کیبورد-محور و سریع",
          desc: "پنجره‌های کاشی‌کار، میانبرهای صفحه‌کلید به‌جای ماوس و لذت تنظیم کانفیگ‌ها.",
        },
      ]
    : [
        {
          key: "familiar",
          title: "Familiar & customizable",
          desc: "A classic taskbar, system tray, and settings for everything, without the bloat.",
        },
        {
          key: "clean",
          title: "Clean & distraction-free",
          desc: "Minimal interface, smooth touchpad gestures, and one clear way to work.",
        },
        {
          key: "keyboard",
          title: "Keyboard-first & fast",
          desc: "Tiling windows, shortcuts over mouse clicks, and I enjoy tweaking configs.",
        },
      ];

  const machineOptions: Array<{
    key: MachineType;
    title: string;
    desc: string;
  }> = isFa
    ? [
        {
          key: "modern",
          title: "لپ‌تاپ یا دسکتاپ امروزی",
          desc: "۸ گیگابایت رم یا بیشتر، سخت‌افزار چند سال اخیر.",
        },
        {
          key: "lightweight",
          title: "سیستم قدیمی‌تر یا سبک",
          desc: "۴ گیگابایت رم، سخت‌افزار قدیمی‌تر یا اولویت با بیشترین سرعت و شارژ باتری.",
        },
      ]
    : [
        {
          key: "modern",
          title: "Modern laptop or desktop",
          desc: "8 GB RAM or more, built in the last several years.",
        },
        {
          key: "lightweight",
          title: "Older or lightweight machine",
          desc: "4 GB RAM, older hardware, or I just want maximum speed and battery life.",
        },
      ];

  const editionCopy: Record<EditionKey, EditionResultCopy> = isFa
    ? {
        kde: {
          headline: "شروع با پارچ پلاسما",
          body: "اگر از ویندوز می‌آیید یا کنترل کامل روی میزکار را دوست دارید، پلاسما از روز اول برایتان آشناست. همه‌چیز از پنل‌ها تا فونت‌های فارسی بدون دست زدن به فایل کانفیگ قابل تنظیم است.",
          cta: "دانلود پارچ پلاسما",
          secondaryPrefix: "نسخه سبک‌تر می‌خواهید؟",
          secondaryTargetLabel: "مشاهده پارچ XFCE",
          defaultRunnerUp: "xfce",
          screenshot: "/images/sitep1.webp",
          screenshotAlt: "پیش‌نمایش میزکار پارچ پلاسما",
        },
        gnome: {
          headline: "شروع با پارچ GNOME",
          body: "طراحی شده تا از سر راه کنار برود و روی کارتان تمرکز کنید. ژست‌های تاچ‌پد، فضاهای کاری و تنظیمات فارسی و راست‌به‌چپ پارچ از ابتدا آماده هستند.",
          cta: "دانلود پارچ GNOME",
          secondaryPrefix: "نوار وظیفه کلاسیک را ترجیح می‌دهید؟",
          secondaryTargetLabel: "مشاهده پارچ پلاسما",
          defaultRunnerUp: "kde",
          screenshot: "/images/sitep6.webp",
          screenshotAlt: "پیش‌نمایش میزکار پارچ GNOME",
        },
        xfce: {
          headline: "شروع با پارچ XFCE",
          body: "سریع، پایدار و کم‌مصرف در رم، بدون ظاهر قدیمی. جان تازه‌ای به لپ‌تاپ‌های قدیمی‌تر می‌دهد و همچنان پارچ‌استور، اسنپ‌شات Btrfs و مخازن کامل آرچ را دارد.",
          cta: "دانلود پارچ XFCE",
          secondaryPrefix: "رم بیشتری در اختیار دارید؟",
          secondaryTargetLabel: "مشاهده پارچ پلاسما",
          defaultRunnerUp: "kde",
          screenshot: "/images/sitep5.webp",
          screenshotAlt: "پیش‌نمایش میزکار پارچ XFCE",
        },
        hyprland: {
          headline: "شروع با پارچ Hyprland (بتا)",
          body: "انیمیشن‌های روان Wayland و پنجره‌چینی کاشی‌کار از پیش تنظیم‌شده تا آخر هفته را صرف نوشتن dotfile نکنید. این نسخه کاندید انتشار است و ممکن است لبه‌های ناتمام داشته باشد؛ بازخوردتان را در انجمن پارچ به اشتراک بگذارید.",
          cta: "دانلود Hyprland RC",
          secondaryPrefix: "به‌جای آن نسخه روزمره پایدار می‌خواهید؟",
          secondaryTargetLabel: "مشاهده پارچ GNOME",
          defaultRunnerUp: "gnome",
          screenshot: "/images/download/hyprland-desktop.png",
          screenshotAlt: "پیش‌نمایش میزکار پارچ Hyprland",
          isPortrait: true,
        },
      }
    : {
        kde: {
          headline: "Start with Parch Plasma",
          body: "If you are coming from Windows or just like having full control over your desktop, Plasma feels natural on day one. Everything is tweakable, from panels to Persian fonts, without touching a config file.",
          cta: "Download Parch Plasma",
          secondaryPrefix: "Want something even lighter?",
          secondaryTargetLabel: "See Parch XFCE",
          defaultRunnerUp: "xfce",
          screenshot: "/images/sitep1.webp",
          screenshotAlt: "Parch Plasma desktop preview",
        },
        gnome: {
          headline: "Start with Parch GNOME",
          body: "Built to stay out of your way so you can focus on your work. Touchpad gestures, workspaces, and Parch's Persian/RTL defaults come tuned out of the box with no extension hunting required.",
          cta: "Download Parch GNOME",
          secondaryPrefix: "Prefer a traditional taskbar?",
          secondaryTargetLabel: "See Parch Plasma",
          defaultRunnerUp: "kde",
          screenshot: "/images/sitep6.webp",
          screenshotAlt: "Parch GNOME desktop preview",
        },
        xfce: {
          headline: "Start with Parch XFCE",
          body: "Fast, rock-solid, and gentle on memory, without looking dated. It breathes new life into older laptops while still giving you ParchStore, Btrfs rollback snapshots, and full Arch repos.",
          cta: "Download Parch XFCE",
          secondaryPrefix: "Have extra RAM to spare?",
          secondaryTargetLabel: "See Parch Plasma",
          defaultRunnerUp: "kde",
          screenshot: "/images/sitep5.webp",
          screenshotAlt: "Parch XFCE desktop preview",
        },
        hyprland: {
          headline: "Start with Parch Hyprland (Beta)",
          body: "Fluid Wayland animations and keyboard-driven tiling, pre-configured so you do not spend a weekend writing dotfiles from scratch. Since this edition is currently a Release Candidate, expect rough edges and share feedback with us on the Parch Forum.",
          cta: "Download Hyprland RC",
          secondaryPrefix: "Want a stable daily driver instead?",
          secondaryTargetLabel: "See Parch GNOME",
          defaultRunnerUp: "gnome",
          screenshot: "/images/download/hyprland-desktop.png",
          screenshotAlt: "Parch Hyprland desktop preview",
          isPortrait: true,
        },
      };

  const editionNames: Record<EditionKey, string> = {
    kde: "Parch Plasma",
    gnome: "Parch GNOME",
    xfce: "Parch XFCE",
    hyprland: "Hyprland RC",
  };

  const selectedDownload =
    downloads.find((d) => d.title === picked) ?? downloads[0];
  const link = selectedDownload.links[0];
  const hash = selectedDownload.hashs[0];
  const currentCopy = editionCopy[picked];

  return (
    <section
      aria-labelledby="edition-picker-heading"
      className="rounded-2xl border border-border bg-card/70 p-5 sm:p-7 space-y-6"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4">
        <div className="flex items-center gap-3">
          <h2
            id="edition-picker-heading"
            className="text-base sm:text-lg font-bold text-foreground"
          >
            {isFa
              ? "مطمئن نیستید کدام نسخه پارچ را دانلود کنید؟"
              : "Not sure which Parch to download?"}
          </h2>
          {step !== "result" && (
            <span className="text-xs font-mono text-muted-foreground rounded-md border border-border bg-background/70 px-2 py-0.5">
              {step} / 2
            </span>
          )}
        </div>

        {onDownloadPage ? (
          <a
            href="#all-editions"
            className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-parch transition-colors"
          >
            {isFa ? "رد کردن و مشاهده هر ۴ ISO" : "Skip, show all 4 ISOs"}
          </a>
        ) : (
          <Link
            href={`/${locale}/download#all-editions`}
            className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-parch transition-colors"
          >
            {isFa ? "رد کردن و مشاهده هر ۴ ISO" : "Skip, show all 4 ISOs"}
          </Link>
        )}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className="space-y-4">
          <p className="text-lg sm:text-xl font-semibold text-foreground">
            {isFa
              ? "دوست دارید میزکار شما چه حسی داشته باشد؟"
              : "How do you like your desktop to feel?"}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {feelOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleFeelSelect(opt.key)}
                className="group flex flex-col justify-between gap-2.5 rounded-xl border border-border bg-background/80 p-5 text-start transition-colors hover:border-primary/60 hover:bg-background cursor-pointer"
              >
                <span className="text-base font-semibold text-foreground group-hover:text-parch transition-colors">
                  {opt.title}
                </span>
                <span className="text-sm text-muted-foreground leading-relaxed">
                  {opt.desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-lg sm:text-xl font-semibold text-foreground">
              {isFa
                ? "روی چه نوع دستگاهی نصب می‌کنید؟"
                : "What kind of machine are you installing on?"}
            </p>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <BackIcon className="size-3.5" aria-hidden="true" />
              <span>{isFa ? "بازگشت" : "Back"}</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {machineOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleMachineSelect(opt.key)}
                className="group flex flex-col justify-between gap-2.5 rounded-xl border border-border bg-background/80 p-5 text-start transition-colors hover:border-primary/60 hover:bg-background cursor-pointer"
              >
                <span className="text-base font-semibold text-foreground group-hover:text-parch transition-colors">
                  {opt.title}
                </span>
                <span className="text-sm text-muted-foreground leading-relaxed">
                  {opt.desc}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Result View */}
      {step === "result" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-6 overflow-hidden rounded-xl border border-border bg-background flex items-center justify-center">
            <Image
              src={currentCopy.screenshot}
              alt={currentCopy.screenshotAlt}
              width={960}
              height={540}
              quality={75}
              unoptimized={currentCopy.isPortrait}
              className={
                currentCopy.isPortrait
                  ? "h-64 sm:h-72 w-auto object-contain py-3"
                  : "w-full h-auto object-cover"
              }
            />
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {currentCopy.headline}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {currentCopy.body}
              </p>
            </div>

            {link && hash && (
              <div className="rounded-xl border border-border bg-background/70 p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>
                    {isFa ? "حجم:" : "Size:"}{" "}
                    <strong className="text-foreground">{link.size}</strong>
                  </span>
                  <span>
                    {isFa ? "تاریخ ساخت:" : "Build date:"}{" "}
                    <strong className="font-mono text-foreground">{link.date}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyChecksum(hash.hash)}
                  className="flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-card/70 px-3 py-2 text-start hover:border-primary/50 transition-colors cursor-pointer"
                  aria-label={isFa ? "کپی چکسام MD5" : "Copy MD5 checksum"}
                >
                  <code className="text-xs font-mono text-foreground truncate" dir="ltr">
                    MD5: {hash.hash}
                  </code>
                  {copiedHash === hash.hash ? (
                    <Check className="size-3.5 text-parch shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="size-3.5 text-muted-foreground shrink-0" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}

            <div className="space-y-2.5">
              {link && (
                <a
                  href={link.href}
                  download
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  <Download className="size-4" aria-hidden="true" />
                  <span>{currentCopy.cta}</span>
                </a>
              )}
              <p className="text-xs text-muted-foreground">
                {isFa ? (
                  <>
                    آماده پاک کردن درایو نیستید؟ ابتدا{" "}
                    <Link href={`/${locale}/install`} className="text-parch hover:underline font-medium">
                      پارچ را به‌صورت Live روی فلش امتحان کنید
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    Not ready to wipe your drive? Try{" "}
                    <Link href={`/${locale}/install`} className="text-parch hover:underline font-medium">
                      a Live USB session first
                    </Link>
                    .
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3 text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => switchToEdition(runnerUp)}
                className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-parch transition-colors cursor-pointer text-start"
              >
                <span>
                  {lightweightNote
                    ? isFa
                      ? `یا ${editionNames[runnerUp]} را ببینید (سنگین‌تر برای سخت‌افزارهای قدیمی)`
                      : `Or see ${editionNames[runnerUp]} (heavier on older hardware)`
                    : `${currentCopy.secondaryPrefix} ${currentCopy.secondaryTargetLabel}`}
                </span>
                <ArrowIcon className="size-3.5 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={startOver}
                className="inline-flex items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>{isFa ? "شروع دوباره" : "Start over"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
