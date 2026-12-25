"use client";

import { Button } from "@/components/ui/button";
import { Globe, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSidebar } from "@/components/ui/sidebar";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const locale = useLocale();
  const isFa = locale === "fa";
  const pathname = usePathname();
  const { isMobile, openMobile, toggleSidebar } = useSidebar();
  const t = useTranslations("Header");

  const nextLocale = isFa ? "en" : "fa";
  const cleanPath = pathname ? pathname.replace(/^\/(en|fa)/, "") : "";
  const switchHref = `/${nextLocale}${cleanPath}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: `/${locale}/download`, label: t("download"), external: false },
    { href: `/${locale}/directory`, label: isFa ? "فهرست فایل‌ها" : "File directory", external: false },
    { href: `/${locale}/features`, label: t("features"), external: false },
    { href: `/${locale}/install`, label: isFa ? "مستندات" : "Documentation", external: false },
    { href: "https://forum.parchlinux.com/", label: isFa ? "انجمن" : "Community", external: true },
    { href: `/${locale}/blog`, label: t("blog"), external: false },
    { href: `/${locale}/team`, label: isFa ? "تیم" : "Team", external: false },
  ];

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-200 ${
        isScrolled
          ? "border-b border-border/70 bg-background/90 backdrop-blur-md shadow-xs"
          : "border-b border-transparent bg-background/70 backdrop-blur-xs"
      }`}
    >
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href={`/${locale}`}
          aria-label={t("brandName")}
          className="flex items-center gap-2.5 shrink-0"
        >
          <Image
            src="/logo-white.svg"
            width={28}
            height={28}
            alt=""
            aria-hidden="true"
            className="hidden dark:block shrink-0"
          />
          <Image
            src="/logo-dark.svg"
            width={28}
            height={28}
            alt=""
            aria-hidden="true"
            className="block dark:hidden shrink-0"
          />
          <span
            className={`overflow-hidden whitespace-nowrap text-base font-semibold tracking-tight transition-all duration-200 md:max-lg:sr-only ${
              isScrolled ? "max-w-0 opacity-0" : "max-w-48 opacity-100"
            }`}
          >
            {t("brandName")}
          </span>
        </Link>

        <nav
          aria-label={isFa ? "منوی اصلی" : "Primary navigation"}
          className="hidden items-center gap-3 md:flex lg:gap-6"
        >
          {navLinks.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {isMobile ? (
          <div className="flex items-center gap-2">
            <Link
              href={`/${locale}/download`}
              className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t("download")}
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              aria-expanded={openMobile}
              aria-label={
                openMobile
                  ? isFa
                    ? "بستن منو"
                    : "Close navigation menu"
                  : isFa
                    ? "باز کردن منو"
                    : "Open navigation menu"
              }
              className="size-10 rounded-lg transition-colors hover:bg-muted"
            >
              {openMobile ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <Link
              href={switchHref}
              aria-label={isFa ? "Switch to English" : "تغییر زبان به فارسی"}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground hover:border-foreground/40"
            >
              <Globe className="size-3.5" aria-hidden="true" />
              <span>{isFa ? "EN" : "فا"}</span>
            </Link>

            <Link
              href={`/${locale}/download`}
              className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t("download")}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
