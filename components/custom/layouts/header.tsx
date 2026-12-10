"use client";

import { Button } from "@/components/ui/button";
import { Globe, Menu } from "lucide-react";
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
  const { isMobile, toggleSidebar } = useSidebar();
  const t = useTranslations("Header");

  const nextLocale = isFa ? "en" : "fa";
  const cleanPath = pathname ? pathname.replace(/^\/(en|fa)/, "") : "";
  const switchHref = `/${nextLocale}${cleanPath}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: `/${locale}/download`, label: t("download"), external: false },
    { href: `/${locale}/features`, label: t("features"), external: false },
    { href: `/${locale}/install`, label: isFa ? "مستندات" : "Documentation", external: false },
    { href: "https://forum.parchlinux.com/", label: isFa ? "انجمن" : "Community", external: true },
    { href: `/${locale}/blog`, label: t("blog"), external: false },
  ];

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-200 ${
        isScrolled
          ? "border-b border-border/70 bg-background/95 backdrop-blur-sm"
          : "bg-background/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href={`/${locale}`} className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/logo-white.svg"
            width={26}
            height={26}
            alt=""
            aria-hidden="true"
            className="hidden dark:block"
          />
          <Image
            src="/logo-dark.svg"
            width={26}
            height={26}
            alt=""
            aria-hidden="true"
            className="block dark:hidden"
          />
          <span className="text-base font-semibold tracking-tight">{t("brandName")}</span>
        </Link>

        <nav
          aria-label={isFa ? "منوی اصلی" : "Primary navigation"}
          className="hidden items-center gap-7 md:flex"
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
              className="inline-flex h-10 items-center rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t("download")}
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              aria-label={isFa ? "باز کردن منو" : "Open navigation menu"}
              className="size-11 rounded-xl transition-colors hover:bg-muted"
            >
              <Menu className="size-5" aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <Link
              href={switchHref}
              aria-label={isFa ? "Switch to English" : "تغییر زبان به فارسی"}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground hover:border-foreground/40"
            >
              <Globe className="size-3.5" aria-hidden="true" />
              <span>{isFa ? "EN" : "فا"}</span>
            </Link>

            <Link
              href={`/${locale}/download`}
              className="inline-flex h-9 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t("download")}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
