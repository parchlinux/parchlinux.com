"use client";

import {
  BookOpen,
  Download,
  Folder,
  Globe,
  Layers,
  MessagesSquare,
  Newspaper,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useSidebar } from "@/components/ui/sidebar";

export function AppSidebar() {
  const locale = useLocale();
  const isFa = locale === "fa";
  const pathname = usePathname();
  const { isMobile, openMobile, setOpenMobile } = useSidebar();
  const t = useTranslations("AppSidebar");

  const nextLocale = isFa ? "en" : "fa";
  const cleanPath = pathname ? pathname.replace(/^\/(en|fa)/, "") : "";
  const switchHref = `/${nextLocale}${cleanPath}`;

  useEffect(() => {
    if (!openMobile) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMobile(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openMobile, setOpenMobile]);

  useEffect(() => {
    setOpenMobile(false);
  }, [pathname, setOpenMobile]);

  const items = [
    {
      title: t("download"),
      url: `/${locale}/download`,
      icon: Download,
      out: false,
    },
    {
      title: isFa ? "فهرست فایل‌ها" : "File directory",
      url: `/${locale}/directory`,
      icon: Folder,
      out: false,
    },
    {
      title: t("features"),
      url: `/${locale}/features`,
      icon: Layers,
      out: false,
    },
    {
      title: isFa ? "مستندات" : "Documentation",
      url: `/${locale}/install`,
      icon: BookOpen,
      out: false,
    },
    {
      title: isFa ? "انجمن" : "Community",
      url: "https://forum.parchlinux.com/",
      icon: MessagesSquare,
      out: true,
    },
    {
      title: t("blog"),
      url: `/${locale}/blog`,
      icon: Newspaper,
      out: false,
    },
    {
      title: isFa ? "تیم" : "Team",
      url: `/${locale}/team`,
      icon: Users,
      out: false,
    },
  ];

  if (!isMobile) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setOpenMobile(false)}
        className={`fixed inset-x-0 top-16 bottom-0 z-40 bg-black/50 backdrop-blur-[2px] transition-opacity duration-200 ${
          openMobile
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Dropdown panel anchored directly below header */}
      <div
        role="dialog"
        aria-modal="false"
        aria-label={isFa ? "منوی ناوبری" : "Navigation menu"}
        aria-hidden={!openMobile}
        className={`fixed inset-x-0 top-16 z-40 origin-top border-b border-border/80 bg-background/95 backdrop-blur-xl shadow-2xl transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          openMobile
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-2 opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-3 sm:px-6">
          <nav className="flex flex-col divide-y divide-border/50">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive =
                !item.out &&
                (pathname === item.url ||
                  (item.url !== `/${locale}` &&
                    pathname?.startsWith(`${item.url}/`)));

              return item.out ? (
                <a
                  key={item.title}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={openMobile ? 0 : -1}
                  onClick={() => setOpenMobile(false)}
                  className="flex items-center justify-between py-3 px-2 text-sm font-medium text-foreground/90 transition-colors hover:text-parch"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="size-4 text-parch shrink-0" aria-hidden="true" />
                    <span>{item.title}</span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  key={item.title}
                  href={item.url}
                  tabIndex={openMobile ? 0 : -1}
                  onClick={() => setOpenMobile(false)}
                  className={`flex items-center justify-between py-3 px-2 text-sm font-medium transition-colors hover:text-parch ${
                    isActive ? "text-parch" : "text-foreground/90"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="size-4 text-parch shrink-0" aria-hidden="true" />
                    <span>{item.title}</span>
                  </span>
                  {isActive && (
                    <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-2 pt-3 border-t border-border/60">
            <Link
              href={switchHref}
              tabIndex={openMobile ? 0 : -1}
              onClick={() => setOpenMobile(false)}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-muted/60 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Globe className="size-4 text-muted-foreground" aria-hidden="true" />
              <span>{isFa ? "English" : "فارسی"}</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
