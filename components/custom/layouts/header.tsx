"use client";

import { Button } from "@/components/ui/button";
import { Coffee, Globe, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSidebar } from "@/components/ui/sidebar";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const locale = useLocale();
  const pathname = usePathname();
  const { isMobile, toggleSidebar } = useSidebar();
  const t = useTranslations("Header");

  const nextLocale = locale === "fa" ? "en" : "fa";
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

  const scrolledClasses = "bg-background/95 lg:backdrop-blur shadow-sm";
  const defaultClasses = "bg-transparent xl:pt-4";

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-200 ${
        isScrolled ? scrolledClasses : defaultClasses
      }`}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 2xl:max-w-360 2xl:px-0 xl:h-16">
        <div className="flex items-center">
          <Link href={`/${locale}`} className="flex items-center gap-3">
            <Image
              src="/logo-white.svg"
              width={30}
              height={30}
              alt=""
              aria-hidden="true"
              className="hidden dark:block"
            />
            <Image
              src="/logo-dark.svg"
              width={30}
              height={30}
              alt=""
              aria-hidden="true"
              className="block dark:hidden"
            />
            <span className="text-xl font-semibold">{t("brandName")}</span>
          </Link>
        </div>

        <nav
          aria-label={locale === "fa" ? "منوی اصلی" : "Primary navigation"}
          className="hidden items-center gap-4 lg:flex xl:gap-7"
        >
          <Link
            href={`/${locale}/features`}
            className="text-sm font-medium transition-colors hover:text-foreground/70"
          >
            {t("features")}
          </Link>

          <Link
            href={`/${locale}/install`}
            className="text-sm font-medium transition-colors hover:text-foreground/70"
          >
            {locale === "fa" ? "راهنمای نصب" : "Install"}
          </Link>

          <Link
            href="https://forum.parchlinux.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-colors hover:text-foreground/70"
          >
            {t("forum")}
          </Link>

          <Link
            href={`https://wiki.parchlinux.com/${locale}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-colors hover:text-foreground/70"
          >
            {t("wiki")}
          </Link>

          <Link
            href={`/${locale}/contributors`}
            className="text-sm font-medium transition-colors hover:text-foreground/70"
          >
            {t("contributors")}
          </Link>

          <Link
            href={`/${locale}/blog`}
            className="text-sm font-medium transition-colors hover:text-foreground/70"
          >
            {t("blog")}
          </Link>

          <Link
            href={`/${locale}/team`}
            className="text-sm font-medium transition-colors hover:text-foreground/70"
          >
            {t("team")}
          </Link>

          <Link
            href={`/${locale}/repo`}
            className="text-sm font-medium transition-colors hover:text-foreground/70"
          >
            {t("repo")}
          </Link>
        </nav>

        {isMobile ? (
          <div className="flex items-center gap-2">
            <Link
              href={`/${locale}/download`}
              className="inline-flex h-10 items-center rounded-full bg-[var(--parch-solid)] px-3.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-primary dark:text-primary-foreground"
            >
              {t("download")}
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              aria-label={locale === "fa" ? "باز کردن منو" : "Open navigation menu"}
              className="size-11 rounded-xl transition-colors hover:bg-foreground/10"
            >
              <Menu className="size-6" aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <Link
              href={switchHref}
              aria-label={locale === "fa" ? "Switch to English" : "تغییر زبان به فارسی"}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
            >
              <Globe className="size-3.5" aria-hidden="true" />
              <span>{locale === "fa" ? "EN" : "فا"}</span>
            </Link>

            <Button
              variant="secondary"
              className="rounded-full bg-accent-foreground text-muted hover:bg-accent-foreground/80"
              asChild
            >
              <Link
                href="https://daramet.com/parchlinux"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                {t("donate")}
                <Coffee className="text-muted" aria-hidden="true" />
              </Link>
            </Button>

            <Button
              className="rounded-full bg-[var(--parch-solid)] font-semibold text-white hover:opacity-90 dark:bg-primary dark:text-primary-foreground"
              variant="default"
              asChild
            >
              <Link href={`/${locale}/download`}>
                {t("download")}
              </Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
