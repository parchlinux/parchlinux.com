
"use client";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  FooterColumn,
  FooterContent,
  FooterSect,
} from "@/components/ui/footer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { ArrowUpRight, LaptopMinimal, Linkedin, Moon, Sun } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "@/components/theme-provider";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";

import {
  SiBluesky,
  SiDiscord,
  SiInstagram,
  SiMastodon,
  SiPeertube,
  SiTelegram,
  SiThreads,
  SiX,
  SiYoutube,
} from "@icons-pack/react-simple-icons";

export default function Footer() {
  const { setTheme, theme } = useTheme();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("Footer");
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const changeLanguage = (lang: "en" | "fa") => {
    if (!pathname) return;
    const cleanPath = pathname.replace(/^\/(en|fa)/, "");
    router.push(`/${lang}${cleanPath}`);
  };

  const socials = [
    {
      href: "https://youtube.com/@ParchLinux",
      label: "YouTube",
      icon: (
        <SiYoutube
          size={19}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-hidden="true"
        />
      ),
    },
    {
      href: "https://tubedu.org/c/parch",
      label: "Tubedu",
      icon: (
        <SiPeertube
          size={19}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-hidden="true"
        />
      ),
    },
    {
      href: "https://ieji.de/@parchlinux",
      label: "Mastodon",
      icon: (
        <SiMastodon
          size={19}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-hidden="true"
        />
      ),
    },
    {
      href: "https://threads.net/@parchlinux",
      label: "Threads",
      icon: (
        <SiThreads
          size={19}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-hidden="true"
        />
      ),
    },
    {
      href: "https://x.com/parchgnulinux",
      label: "X",
      icon: (
        <SiX
          size={19}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-hidden="true"
        />
      ),
    },
    {
      href: "https://www.linkedin.com/company/parch-linux",
      label: "LinkedIn",
      icon: (
        <Linkedin
          size={19}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-hidden="true"
        />
      ),
    },
    {
      href: "https://instagram.com/parchlinux",
      label: "Instagram",
      icon: (
        <SiInstagram
          size={19}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-hidden="true"
        />
      ),
    },
    {
      href: "https://t.me/parchlinux_en",
      label: "Telegram",
      icon: (
        <SiTelegram
          size={19}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-hidden="true"
        />
      ),
    },
    {
      href: "https://discord.gg/9RW5cRByAM",
      label: "Discord",
      icon: (
        <SiDiscord
          size={19}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-hidden="true"
        />
      ),
    },
    {
      href: "https://bsky.app/profile/parchlinux.com",
      label: "Bluesky",
      icon: (
        <SiBluesky
          size={19}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-hidden="true"
        />
      ),
    },
  ];

  const footerColumns = [
    {
      titleKey: "product",
      items: [
        { labelKey: "features", href: "/features", internal: true },
        { labelKey: "download", href: "/download", internal: true },
        { labelKey: "install", href: "/install", internal: true },
        { labelKey: "privacy", href: "/privacy", internal: true },
      ],
    },
    {
      titleKey: "resources",
      items: [
        {
          labelKey: "forum",
          href: "https://forum.parchlinux.com",
          internal: false,
        },
        { labelKey: "contributors", href: "/contributors", internal: true },
        {
          labelKey: "blog",
          href: "/blog",
          internal: true,
        },
        {
          labelKey: "guidelines",
          href: "/guidelines",
          internal: true,
        },
        {
          labelKey: "presskit",
          href: "/presskit",
          internal: true,
        },
        {
          labelKey: "repo",
          href: "/repo",
          internal: true,
        },
      ],
    },
    {
      titleKey: "team",
      items: [
        { labelKey: "technical", href: "/team", internal: true },
        { labelKey: "design", href: "/team", internal: true },
        { labelKey: "web", href: "/team", internal: true },
      ],
    },
  ] as const;

  return (
    <footer className="w-full mt-auto border-t border-border/70 bg-card/40 pt-12 md:pb-10 pb-6">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 flex flex-col md:flex-row justify-between gap-8">
        <FooterSect className="w-full">
          <FooterContent className="lg:flex flex-wrap justify-between gap-8 w-full">
            <FooterColumn className="lg:order-first order-last flex flex-col sm:items-start items-center gap-3 sm:m-0 mx-auto col-span-2">
              <Link href={`/${locale}`} className="inline-flex items-center gap-2.5">
                <Image
                  src="/logo-white.svg"
                  width={22}
                  height={22}
                  alt=""
                  aria-hidden="true"
                  className="hidden dark:block"
                />
                <Image
                  src="/logo-dark.svg"
                  width={22}
                  height={22}
                  alt=""
                  aria-hidden="true"
                  className="block dark:hidden"
                />
                <span className="text-sm font-semibold tracking-tight text-foreground">
                  Parch GNU/Linux
                </span>
              </Link>
              <div className="flex items-center gap-1">
                <h3 className="text-xs">
                  <Link
                    href="mailto:contact@parchlinux.com"
                    className="text-muted-foreground hover:text-parch underline underline-offset-4"
                  >
                    contact@parchlinux.com
                  </Link>
                </h3>
                <ArrowUpRight size={14} className="text-muted-foreground" aria-hidden="true" />
              </div>
              <div className="flex flex-wrap justify-center sm:justify-start md:gap-4 gap-3 mt-2">
                {socials.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </Link>
                ))}
              </div>
            </FooterColumn>
            {footerColumns.map((col) => (
              <FooterColumn key={col.titleKey}>
                <h3 className="text-sm pt-1 font-semibold">
                  {t(`columns.${col.titleKey}.title`)}
                </h3>
                {col.items.map((item) =>
                  item.internal ? (
                    <Link
                      key={item.labelKey}
                      href={`/${locale}${item.href}`}
                      className="text-muted-foreground text-sm block hover:underline"
                    >
                      {t(`columns.${col.titleKey}.items.${item.labelKey}` as Parameters<typeof t>[0])}
                    </Link>
                  ) : (
                    <Link
                      key={item.labelKey}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground text-sm block hover:underline"
                    >
                      {t(`columns.${col.titleKey}.items.${item.labelKey}` as Parameters<typeof t>[0])}
                    </Link>
                  )
                )}
              </FooterColumn>
            ))}
            <FooterColumn className="sm:order-last order-first flex flex-col items-center sm:items-start gap-2 lg:w-fit w-full max-w-74 mx-auto sm:mx-0 sm:col-span-1 col-span-2">
              <Select onValueChange={changeLanguage} defaultValue={locale}>
                <SelectTrigger
                  className="w-full rounded-lg"
                  dir="auto"
                  aria-label={t("languageSelect.placeholder")}
                >
                  <SelectValue placeholder={t("languageSelect.placeholder")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">
                    {t("languageSelect.english")}
                  </SelectItem>
                  <SelectItem value="fa">
                    {t("languageSelect.persian")}
                  </SelectItem>
                </SelectContent>
              </Select>

              <ButtonGroup className="mx-auto mt-2 justify-center" dir="ltr">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={locale === "fa" ? "تم سیستم" : "System theme"}
                  aria-pressed={mounted && theme === "system"}
                  className={cn(
                    "rounded-s-lg border-e-0",
                    mounted && theme === "system" && "bg-primary! text-primary-foreground! border-primary!"
                  )}
                  onClick={() => setTheme("system")}
                >
                  <LaptopMinimal aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={locale === "fa" ? "تم روشن" : "Light theme"}
                  aria-pressed={mounted && theme === "light"}
                  className={cn(
                    "border-x-0",
                    mounted && theme === "light" && "bg-primary! text-primary-foreground! border-primary!"
                  )}
                  onClick={() => setTheme("light")}
                >
                  <Sun aria-hidden="true" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={locale === "fa" ? "تم تیره" : "Dark theme"}
                  aria-pressed={mounted && theme === "dark"}
                  className={cn(
                    "rounded-e-lg",
                    mounted && theme === "dark" && "bg-primary! text-primary-foreground! border-primary!"
                  )}
                  onClick={() => setTheme("dark")}
                >
                  <Moon aria-hidden="true" />
                </Button>
              </ButtonGroup>

              <div className="mt-2 w-full text-center">
                <p className="text-xs">{t("problemMessage.line1")}</p>
                <p className="flex justify-center gap-1 text-xs">
                  {t("problemMessage.line2.part1")}
                  <span className="flex text-parch">
                    <Link
                      href="https://forum.parchlinux.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("problemMessage.line2.forum")}
                    </Link>
                    <ArrowUpRight
                      size={16}
                      className="mt-0.5 text-foreground rtl:hidden"
                      aria-hidden="true"
                    />
                  </span>
                  {t("problemMessage.line2.part2") &&
                    `${t("problemMessage.line2.part2")}`}
                </p>
              </div>
            </FooterColumn>
          </FooterContent>
        </FooterSect>
      </div>
    </footer>
  );
}
