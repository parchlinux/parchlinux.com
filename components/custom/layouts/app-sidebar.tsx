"use client";

import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Download,
  Globe,
  MessagesSquare,
  Newspaper,
  Sparkles,
  X,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

  const items = [
    {
      title: t("download"),
      url: `/${locale}/download`,
      icon: Download,
      out: false,
    },
    {
      title: t("features"),
      url: `/${locale}/features`,
      icon: Sparkles,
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
  ];

  if (!isMobile) return null;

  return (
    <Sheet open={openMobile} onOpenChange={setOpenMobile}>
      <SheetContent
        side="top"
        className="!fixed !left-1/2 !right-auto !top-0 !h-auto !w-[min(100vw,28rem)] !max-w-[100vw] !-translate-x-1/2 !transform !max-h-[min(80dvh,38rem)] !overflow-y-auto !overscroll-contain !rounded-b-2xl !border !border-t-0 !border-border !bg-background !p-0 !text-foreground !shadow-lg [&>button]:hidden"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Parch GNU/Linux</SheetTitle>
          <SheetDescription>Navigation menu</SheetDescription>
        </SheetHeader>

        <div className="mx-auto w-full max-w-md px-4 pb-5 pt-4">
          <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
            <span className="text-base font-semibold tracking-tight">
              Parch GNU/Linux
            </span>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpenMobile(false)}
              className="size-10 rounded-lg"
              aria-label={isFa ? "بستن منو" : "Close menu"}
            >
              <X className="size-5" aria-hidden="true" />
            </Button>
          </div>

          <nav className="grid grid-cols-1 gap-1.5">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.url}
                  target={item.out ? "_blank" : undefined}
                  rel={item.out ? "noopener noreferrer" : undefined}
                  onClick={() => setOpenMobile(false)}
                  className="flex min-h-11 items-center gap-3 rounded-lg border border-border/60 px-3 py-2 text-sm font-medium transition-colors hover:bg-muted"
                >
                  <Icon className="size-4 text-parch shrink-0" aria-hidden="true" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center gap-2">
            <Link
              href={switchHref}
              onClick={() => setOpenMobile(false)}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-border text-sm font-medium hover:bg-muted"
            >
              <Globe className="size-4" aria-hidden="true" />
              <span>{isFa ? "English" : "فارسی"}</span>
            </Link>
            <Link
              href={`/${locale}/download`}
              onClick={() => setOpenMobile(false)}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              {t("download")}
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
