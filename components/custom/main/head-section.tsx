"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { BookOpen, Download, Handshake, Monitor, Rocket } from "lucide-react";
import { SiArchlinux } from "@icons-pack/react-simple-icons";

const HeadSection = () => {
  const t = useTranslations("HeadSection");
  const locale = useLocale();
  const isFa = locale === "fa";

  return (
    <div className="container max-w-7xl mx-auto">
      <div className="grid grid-cols-12 mb-8">
        <div className="xl:col-span-7 sm:col-span-8 col-span-12 flex items-center sm:order-first order-last">
          <div className="flex flex-col xl:gap-6 lg:gap-5 gap-3 sm:items-start items-center">
            <h1 className="xl:text-[3.1rem] lg:text-4xl sm:text-[1.8rem] text-[1.6rem] font-extrabold leading-tight xl:order-first">
              {t.rich("title", {
                ready: (chunks) => <span className="text-parch">{chunks}</span>,
              })}
            </h1>
            <p className="font-light sm:w-5/6 sm:text-[0.99rem] text-xs sm:text-start text-center">
              {t.rich("description", {
                arch: (chunks) => <span className="text-parch">{chunks}</span>,
                userFriendly: (chunks) => (
                  <span className="text-parch">{chunks}</span>
                ),
                performance: (chunks) => (
                  <span className="text-parch">{chunks}</span>
                ),
              })}
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 w-full">
              <Link
                href={`/${locale}/download`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--parch-solid)] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-primary dark:text-primary-foreground"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>{isFa ? "دانلود پارچ لینوکس" : "Download Parch Linux"}</span>
              </Link>
              <Link
                href={`/${locale}/install`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
              >
                <BookOpen className="size-4" aria-hidden="true" />
                <span>{isFa ? "راهنمای نصب" : "Install Guide"}</span>
              </Link>
              <span className="text-xs text-muted-foreground">
                {isFa ? "آخرین نسخه ISO: 2026.07" : "Latest ISO: 2026.07"}
              </span>
            </div>
            <div className="grid grid-cols-4 xl:gap-4 sm:gap-2 gap-3 mb-1.5 2xl:pe-30 xl:pe-32 sm:pe-16 w-full">
              <div className="flex sm:flex-col justify-center items-center sm:col-span-1 col-span-full w-full bg-secondary rounded-lg py-4 xl:px-0 px-4 gap-1.5">
                <Monitor size={32} aria-hidden="true" />
                <p className="lg:text-xs sm:text-[10px] text-xs font-medium">
                  {t("features.easyInstallation")}
                </p>
              </div>
              <div className="flex sm:flex-col justify-center items-center sm:col-span-1 col-span-full w-full bg-secondary rounded-lg py-4 xl:px-0 px-4 gap-1.5">
                <Rocket size={32} aria-hidden="true" />
                <p className="lg:text-xs sm:text-[10px] text-xs font-medium">
                  {t("features.highPerformance")}
                </p>
              </div>
              <div className="flex sm:flex-col justify-center items-center sm:col-span-1 col-span-full w-full bg-secondary rounded-lg py-4 xl:px-0 px-4 gap-1.5">
                <Handshake size={32} aria-hidden="true" />
                <p className="lg:text-xs sm:text-[10px] text-xs font-medium">
                  {t("features.userFriendly")}
                </p>
              </div>
              <div className="flex sm:flex-col justify-center items-center sm:col-span-1 col-span-full w-full bg-secondary rounded-lg py-4 xl:px-0 px-4 gap-1.5">
                <SiArchlinux size={32} aria-hidden="true" />
                <p className="lg:text-xs sm:text-[10px] text-xs font-medium">
                  {t("features.poweredByArch")}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="xl:col-span-5 sm:col-span-4 col-span-12">
          <div className="flex sm:justify-end justify-center">
            <Image
              className="hidden sm:block 2xl:hidden lg:px-0 px-1 h-auto w-full max-w-[540px]"
              src="/images/bg-md.png"
              width={540}
              height={617}
              quality={75}
              priority
              sizes="(max-width: 1024px) 36vw, 540px"
              alt={isFa ? "پیش‌نمایش میزکار پارچ گنو/لینوکس" : "Parch GNU/Linux KDE Plasma desktop preview"}
            />
            <Image
              className="block sm:hidden 2xl:block lg:px-0 px-1 mb-5 h-auto w-full max-w-[540px]"
              src="/images/bg-sm.png"
              width={540}
              height={617}
              quality={75}
              priority
              sizes="(max-width: 640px) 92vw, 540px"
              alt={isFa ? "پیش‌نمایش میزکار پارچ گنو/لینوکس" : "Parch GNU/Linux KDE Plasma desktop preview"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeadSection;
