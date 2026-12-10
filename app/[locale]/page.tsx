import AnniversaryBanner from "@/components/custom/main/anniversary-banner";
import DownloadSection from "@/components/custom/main/download-section";
import HeadSection from "@/components/custom/main/head-section";
import HeroSection from "@/components/custom/main/hero-section";
import HomeHighlights from "@/components/custom/main/home-highlights";
import IconSection from "@/components/custom/main/icon-section";
import LinkSection from "@/components/custom/main/link-section";
import SponsorsCarousel from "@/components/custom/main/sponsor-carousel";
import { routing } from "@/i18n/routing";
import { getAllPosts } from "@/lib/blog";
import { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function IndexPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const t = await getTranslations("Index");
  const latestPosts = getAllPosts(locale).slice(0, 3);
  const isFa = locale === "fa";

  return (
    <div className="flex flex-col gap-12 h-full md:px-8 sm:px-6 px-4">
      <AnniversaryBanner />
      <HeadSection />
      <HomeHighlights locale={locale} posts={latestPosts} />
      <div className="flex flex-col gap-24">
        <HeroSection
          title={
            <h2 className="xl:text-[2.8rem] lg:text-[1.8rem] text-2xl font-extrabold xl:leading-14">
              {t.rich("workTitle", {
                work: (chunks) => (
                  <span className="text-parch">{chunks}</span>
                ),
              })}
            </h2>
          }
          description={
            <p className="md:text-sm text-xs font-light">
              {t("workDescription")}
            </p>
          }
          image="/images/sitep1.webp"
          imageAlt={isFa ? "میزکار روزمره پارچ لینوکس" : "Parch Linux desktop workspace for daily productivity"}
          reverse
        />
        <HeroSection
          title={
            <h2 className="xl:text-[2.8rem] lg:text-[1.8rem] text-2xl font-extrabold xl:leading-14">
              {t.rich("codingTitle", {
                coding: (chunks) => (
                  <span className="text-parch">{chunks}</span>
                ),
              })}
            </h2>
          }
          description={
            <p className="md:text-sm text-xs font-light">
              {t("codingDescription")}
            </p>
          }
          image="/images/sitep2.webp"
          imageAlt={isFa ? "ابزارهای برنامه‌نویسی در پارچ لینوکس" : "Developer tools and terminal workflow on Parch Linux"}
        />
        <HeroSection
          title={
            <h2 className="xl:text-[2.8rem] lg:text-[1.8rem] text-2xl font-extrabold xl:leading-14">
              {t("chooseTitle")}
            </h2>
          }
          description={
            <p className="md:text-sm text-xs font-light">
              {t("chooseDescription")}
            </p>
          }
          image="/images/sitep6.webp"
          imageAlt={isFa ? "محیط‌های میزکار پلاسما، گنوم، XFCE و هایپرلند" : "Parch Linux desktop environments: Plasma, GNOME, XFCE, and Hyprland"}
          reverse
        />
        <HeroSection
          title={
            <h2 className="xl:text-[2.8rem] lg:text-[1.8rem] text-2xl font-extrabold xl:leading-14">
              {t.rich("updateTitle", {
                update: (chunks) => (
                  <span className="text-parch">{chunks}</span>
                ),
              })}
            </h2>
          }
          description={
            <p className="md:text-sm text-xs font-light">
              {t("updateDescription")}
            </p>
          }
          image="/images/sitep4.webp"
          imageAlt={isFa ? "به‌روزرسانی غلتان بسته‌ها در پارچ لینوکس" : "Rolling-release package updates in Parch Linux"}
        />

        <HeroSection
          title={
            <h2 className="xl:text-[2.8rem] lg:text-[1.8rem] text-2xl font-extrabold xl:leading-14">
              {t.rich("aurTitle", {
                aur: (chunks) => <span className="text-parch">{chunks}</span>,
              })}
            </h2>
          }
          description={
            <p className="md:text-sm text-xs font-light">
              {t("aurDescription")}
            </p>
          }
          image="/images/sitep5.webp"
          imageAlt={isFa ? "دسترسی به مخزن AUR در پارچ لینوکس" : "Arch User Repository access in ParchStore and terminal"}
          reverse
        />
        <div className="container max-w-7xl mx-auto">
          <p className="font-bold text-zinc-400 lg:text-sm text-xs">
            {t("aurNote")}
          </p>
        </div>

        <HeroSection
          title={
            <h2 className="xl:text-[2.8rem] lg:text-[1.8rem] text-2xl font-extrabold xl:leading-14">
              {t.rich("pacmanTitle", {
                pacman: (chunks) => (
                  <span className="text-parch">{chunks}</span>
                ),
              })}
            </h2>
          }
          description={
            <p className="md:text-sm text-xs font-light">
              {t("pacmanDescription")}
            </p>
          }
          image="/images/sitep4.webp"
          imageAlt={isFa ? "مدیریت بسته pacman در پارچ لینوکس" : "Pacman package management in Parch Linux"}
        />
      </div>
      <IconSection />
      <LinkSection />
      <SponsorsCarousel />
      <DownloadSection />
    </div>
  );
}
