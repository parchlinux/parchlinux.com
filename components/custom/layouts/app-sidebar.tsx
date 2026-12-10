
"use client";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  BookOpen,
  Coffee,
  Github,
  Menu,
  MessagesSquare,
  Newspaper,
  Sparkles,
  Users,
  UsersRound,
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

export function AppSidebar() {
  const locale = useLocale();
  const { toggleSidebar, isMobile, openMobile, setOpenMobile } = useSidebar();
  const t = useTranslations("AppSidebar");

  const items = [
    {
      title: t("features"),
      url: `/${locale}/features`,
      icon: Sparkles,
    },
    {
      title: t("forum"),
      url: "https://forum.parchlinux.com/",
      out: true,
      icon: MessagesSquare,
    },
    {
      title: t("wiki"),
      url: `https://wiki.parchlinux.com/${locale}`,
      out: true,
      icon: BookOpen,
    },
    {
      title: t("contributors"),
      url: `/${locale}/contributors`,
      icon: Users,
    },
    {
      title: t("blog"),
      url: `/${locale}/blog`,
      icon: Newspaper,
    },
    {
      title: t("team"),
      url: `/${locale}/team`,
      icon: UsersRound,
    },
    {
      title: t("repo"),
      url: `/${locale}/repo`,
      icon: Github,
    },
  ];

  const closeMenu = () => {
    if (isMobile) {
      setOpenMobile(false);
    } else {
      toggleSidebar();
    }
  };

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          side="top"
          className="!fixed !left-1/2 !right-auto !top-0 !h-auto !w-[min(100vw,28rem)] !max-w-[100vw] !-translate-x-1/2 !transform !max-h-[min(78dvh,38rem)] !overflow-y-auto !overscroll-contain !rounded-b-[1.75rem] !border !border-t-0 !border-white/10 !bg-[#101d25]/[0.98] !p-0 !text-white !shadow-[0_24px_70px_rgba(0,0,0,0.42)] !backdrop-blur-2xl !duration-200 data-[state=open]:!animate-in data-[state=open]:!slide-in-from-top-3 data-[state=open]:!fade-in-0 data-[state=closed]:!animate-out data-[state=closed]:!slide-out-to-top-2 data-[state=closed]:!fade-out-0 [&>button]:hidden"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Parch GNU/Linux</SheetTitle>
            <SheetDescription>Navigation menu</SheetDescription>
          </SheetHeader>

          <div className="mx-auto w-full max-w-md px-4 pb-4 pt-3">
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-white/10">
                  <Menu className="size-5 text-emerald-400" />
                </div>
                <span className="text-lg font-semibold tracking-tight">
                  Parch GNU/Linux
                </span>
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={closeMenu}
                className="size-10 rounded-xl text-white hover:bg-white/10 hover:text-white"
                aria-label="Close menu"
              >
                <X className="size-5" />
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
                    onClick={closeMenu}
                    className="group flex min-h-11 items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.035] px-3 py-2 text-sm text-white transition-colors duration-150 hover:border-emerald-400/30 hover:bg-white/[0.08] active:bg-white/[0.12]"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-emerald-400 transition-colors duration-150 group-hover:bg-emerald-400/15">
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="min-w-0 truncate font-medium">
                      {item.title}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button
                className="h-12 rounded-xl bg-[var(--parch-solid)] font-semibold text-white hover:opacity-90 dark:bg-primary dark:text-primary-foreground"
                onClick={closeMenu}
                asChild
              >
                <Link href={`/${locale}/download`}>
                  {t("download")}
                </Link>
              </Button>

              <Button
                className="h-12 rounded-xl border border-white/10 bg-white/[0.07] font-semibold text-white hover:bg-white/[0.12]"
                onClick={closeMenu}
                asChild
              >
                <Link
                  href="https://daramet.com/parchlinux"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  {t("donate")}
                  <Coffee className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Sidebar side="right">
      <SidebarContent className="bg-[#1B3033] dark:bg-[#122022]">
        <Button
          variant="ghost"
          onClick={toggleSidebar}
          size="icon"
          className="absolute end-5 top-5 z-50 text-white hover:bg-gray-300 hover:text-black"
        >
          <X className="size-6" />
        </Button>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="mt-28 flex gap-12">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    className="hover:text-muted-foreground"
                    onClick={toggleSidebar}
                    asChild
                  >
                    <Link
                      href={item.url}
                      className="justify-center text-white hover:bg-transparent focus:bg-transparent"
                      target={item.out ? "_blank" : "_self"}
                      rel={item.out ? "noopener noreferrer" : undefined}
                    >
                      <span className="text-xl">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>

            <div className="mt-12 flex flex-col items-center gap-4">
              <Button
                className="w-full max-w-80 rounded-full bg-parch py-6 text-base font-medium text-white hover:text-white/80"
                variant="default"
                onClick={toggleSidebar}
                size="lg"
                asChild
              >
                <Link href={`/${locale}/download`}>
                  {t("download")}
                </Link>
              </Button>

              <Button
                className="w-full max-w-80 rounded-full bg-accent-foreground py-6 text-base font-medium hover:bg-accent-foreground/80"
                size="lg"
                onClick={toggleSidebar}
                asChild
              >
                <Link
                  href="https://daramet.com/parchlinux"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  {t("donate")}
                  <Coffee className="size-5 text-muted" />
                </Link>
              </Button>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
