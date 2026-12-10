
"use client";

import { Button } from "@/components/ui/button";
import { Coffee, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSidebar } from "@/components/ui/sidebar";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const locale = useLocale();
  const { isMobile, toggleSidebar } = useSidebar();
  const t = useTranslations("Header");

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
              alt="Parch GNU/Linux"
              className="hidden dark:block"
            />
            <Image
              src="/logo-dark.svg"
              width={30}
              height={30}
              alt="Parch GNU/Linux"
              className="block dark:hidden"
            />
            <span className="text-xl">{t("brandName")}</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-4 lg:flex xl:gap-8">
          <Link
            href={`/${locale}/features`}
            className="text-sm font-medium transition-colors hover:text-foreground/50"
          >
            {t("features")}
          </Link>

          <Link
            href="https://forum.parchlinux.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-colors hover:text-foreground/50"
          >
            {t("forum")}
          </Link>

          <Link
            href="https://wiki.parchlinux.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium transition-colors hover:text-foreground/50"
          >
            {t("wiki")}
          </Link>

          <Link
            href={`/${locale}/contributors`}
            className="text-sm font-medium transition-colors hover:text-foreground/50"
          >
            {t("contributors")}
          </Link>

          <Link
            href={`/${locale}/blog`}
            className="text-sm font-medium transition-colors hover:text-foreground/50"
          >
            {t("blog")}
          </Link>

          <Link
            href={`/${locale}/team`}
            className="text-sm font-medium transition-colors hover:text-foreground/50"
          >
            {t("team")}
          </Link>

          <Link
            href={`/${locale}/repo`}
            className="text-sm font-medium transition-colors hover:text-foreground/50"
          >
            {t("repo")}
          </Link>
        </nav>

        {isMobile ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            aria-label="Open navigation menu"
            className="size-10 rounded-xl transition-colors hover:bg-foreground/10"
          >
            <Menu className="size-6" />
          </Button>
        ) : (
          <div className="flex items-center gap-3">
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

            <span className="mb-1 hidden text-gray-400 xl:block">
              &#8226;
            </span>

            <Button
              className="rounded-full bg-parch text-white hover:text-white/80"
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
