"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";

interface ShowcaseTab {
  id: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export default function DesktopShowcase({ locale }: { locale: string }) {
  const isFa = locale === "fa";
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const tabs: ShowcaseTab[] = isFa
    ? [
        {
          id: "plasma",
          label: "KDE Plasma",
          badge: "نسخه رسمی",
          title: "پلاسما ۶ با شخصی‌سازی کامل و ابزارهای پارچ",
          description:
            "محیطی آشنا و سریع برای کاربران حرفه‌ای و مهاجران از ویندوز؛ همراه با پارچ‌استور، مدیریت کرنل و اسنپ‌شات خودکار Btrfs.",
          image: "/images/sitep1.webp",
          alt: "نمای میزکار KDE Plasma در پارچ گنو/لینوکس",
        },
        {
          id: "gnome",
          label: "GNOME",
          badge: "نسخه رسمی",
          title: "گنوم متمرکز و مدرن روی Wayland",
          description:
            "تجربه‌ای یکپارچه با میانبرهای کیبورد، ژست‌های تاچ‌پد و فونت‌ها و چیدمان فارسی آماده از اولین بوت.",
          image: "/images/sitep6.webp",
          alt: "نمای میزکار GNOME در پارچ گنو/لینوکس",
        },
        {
          id: "xfce",
          label: "XFCE",
          badge: "نسخه رسمی",
          title: "سبک و چابک برای سخت‌افزارهای متنوع",
          description:
            "مصرف کم رم و پردازنده با دسترسی کامل به مخازن Arch و امنیت اسنپ‌شات Btrfs.",
          image: "/images/sitep5.webp",
          alt: "نمای میزکار XFCE و مدیریت بسته در پارچ گنو/لینوکس",
        },
        {
          id: "hyprland",
          label: "Hyprland",
          badge: "نسخه آزمایشی (RC)",
          title: "میزکار تایلینگ مدرن با تمرکز بر کیبورد",
          description:
            "سریع، روان و مبتنی بر Wayland برای کاربرانی که پنجره‌های کاشی‌کاری‌شده، میانبرهای کیبورد و شخصی‌سازی عمیق را ترجیح می‌دهند.",
          image: "/blog/fa/one-month-in-parch-september-2026/03-parch-hyprland.webp",
          alt: "نمای میزکار Hyprland در پارچ گنو/لینوکس",
        },
        {
          id: "lite",
          label: "Lite (labwc)",
          badge: "نسخه رسمی",
          title: "پارچ لایت با کامپوزیتور شناور labwc",
          description:
            "سبک، مینیمال و سریع روی Wayland؛ همراه با نصاب جدید پارچ، مصرف رم زیر ۱ گیگابایت و همان دسترسی کامل به مخازن Arch و ابزارهای پارچ.",
          image: "/images/download/lite-desktop.webp",
          alt: "نمای میزکار Parch Lite با labwc در پارچ گنو/لینوکس",
        },
      ]
    : [
        {
          id: "plasma",
          label: "KDE Plasma",
          badge: "Official",
          title: "Plasma 6 tuned with Parch utilities",
          description:
            "A familiar, deeply customizable desktop for power users and Windows switchers, paired with ParchStore, Kernel Manager, and automatic Btrfs rollbacks.",
          image: "/images/sitep1.webp",
          alt: "Parch GNU/Linux KDE Plasma desktop environment",
        },
        {
          id: "gnome",
          label: "GNOME",
          badge: "Official",
          title: "Focused, modern Wayland workflow",
          description:
            "Clean spatial navigation with touchpad gestures, tuned Persian/RTL typography, and distraction-free defaults from the first boot.",
          image: "/images/sitep6.webp",
          alt: "Parch GNU/Linux GNOME desktop environment",
        },
        {
          id: "xfce",
          label: "XFCE",
          badge: "Official",
          title: "Lightweight and fast on older hardware",
          description:
            "Low memory footprint without sacrificing Arch repository access, ParchStore, or Btrfs snapshot safety.",
          image: "/images/sitep5.webp",
          alt: "Parch GNU/Linux XFCE and package workflow",
        },
        {
          id: "hyprland",
          label: "Hyprland",
          badge: "Release Candidate",
          title: "Keyboard-first Wayland tiling workflow",
          description:
            "Fast, fluid, and modern tiling desktop built on Wayland for users who love shortcuts, clean workspaces, and deep customization.",
          image: "/blog/en/one-month-in-parch-september-2026/03-parch-hyprland.webp",
          alt: "Parch GNU/Linux Hyprland desktop environment",
        },
        {
          id: "lite",
          label: "Lite (labwc)",
          badge: "Official",
          title: "Minimal Wayland desktop with labwc",
          description:
            "Fast, clean, and uses under 1 GB of RAM—built on the labwc stacking compositor with the new installer, full Arch repository access, and Parch tooling.",
          image: "/images/download/lite-desktop.webp",
          alt: "Parch GNU/Linux Lite edition running labwc",
        },
      ];

  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const current = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <section
      aria-labelledby="showcase-heading"
      className="relative overflow-hidden rounded-2xl border border-border bg-card/80 p-5 sm:p-8 lg:p-10"
    >
      <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
        <div className="space-y-1.5 max-w-xl">
          <h2 id="showcase-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            {isFa ? "تجربه واقعی میزکار پارچ" : "See Parch in action"}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            {isFa
              ? "بین محیط‌های رسمی میزکار پارچ جابه‌جا شوید."
              : "Switch between official Parch desktop environments."}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={isFa ? "انتخاب محیط میزکار" : "Select desktop preview"}
          className="flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const isActive = tab.id === current.id;
            return (
              <button
                key={tab.id}
                id={`showcase-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`showcase-panel-${tab.id}`}
                onClick={() => setActiveId(tab.id)}
                className={`min-h-10 rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-300 ease-out cursor-pointer ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "border border-border bg-background/70 text-muted-foreground hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`showcase-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`showcase-tab-${current.id}`}
        className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
      >
        <div className="relative lg:col-span-8 aspect-video overflow-hidden rounded-xl border border-border bg-background shadow-xl">
          {tabs.map((tab) => {
            const isActive = tab.id === current.id;
            return (
              <Image
                key={tab.id}
                src={tab.image}
                alt={tab.alt}
                width={1280}
                height={720}
                quality={75}
                sizes="(max-width: 1024px) 100vw, 760px"
                aria-hidden={!isActive}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "opacity-100 scale-100"
                    : "pointer-events-none opacity-0 scale-[1.03]"
                }`}
              />
            );
          })}
        </div>

        <div key={current.id} className="lg:col-span-4 space-y-5 showcase-content-in">
          <span className="inline-block rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-parch">
            {current.badge}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">
            {current.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {current.description}
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <Link
              href={`/${locale}/download`}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>{isFa ? "دریافت ISO" : "Get this edition"}</span>
            </Link>
            <Link
              href={`/${locale}/features`}
              className="inline-flex h-10 items-center gap-1.5 text-sm font-medium text-foreground hover:text-parch transition-colors"
            >
              <span>{isFa ? "مشخصات فنی" : "Technical specs"}</span>
              <ArrowIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
