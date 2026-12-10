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
          id: "dev",
          label: "محیط توسعه",
          badge: "Arch Base",
          title: "آماده برای برنامه‌نویسی و ابزارهای خط فرمان",
          description:
            "تمام ابزارهای توسعه، کامپایلرها و مخازن به‌روز آرچ با pacman و AUR بدون تاخیر در دسترس‌اند.",
          image: "/images/sitep2.webp",
          alt: "محیط توسعه و ترمینال در پارچ گنو/لینوکس",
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
          id: "dev",
          label: "Developer",
          badge: "Arch Base",
          title: "Built for coding and terminal speed",
          description:
            "Up-to-date toolchains, containers, and full AUR access ready with pacman and MirrorMan out of the box.",
          image: "/images/sitep2.webp",
          alt: "Developer terminal and tooling on Parch GNU/Linux",
        },
      ];

  const [activeId, setActiveId] = useState<string>(tabs[0].id);
  const current = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <section
      aria-labelledby="showcase-heading"
      className="relative overflow-hidden rounded-2xl border border-border bg-card/80 p-5 sm:p-8 lg:p-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 end-1/4 h-72 w-72 rounded-full bg-[#40E0D0]/10 blur-3xl"
      />

      <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
        <div className="space-y-1.5 max-w-xl">
          <h2 id="showcase-heading" className="text-2xl sm:text-3xl font-bold tracking-tight">
            {isFa ? "تجربه واقعی میزکار پارچ" : "See Parch in action"}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            {isFa
              ? "بین محیط‌های رسمی و گردش کارهای پارچ جابه‌جا شوید."
              : "Switch between official desktop environments and workflows."}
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
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className={`min-h-10 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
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

      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-8 overflow-hidden rounded-xl border border-border bg-background shadow-xl">
          <Image
            key={current.image}
            src={current.image}
            alt={current.alt}
            width={1280}
            height={720}
            quality={75}
            sizes="(max-width: 1024px) 100vw, 760px"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="lg:col-span-4 space-y-5">
          <span className="inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-parch">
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
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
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
