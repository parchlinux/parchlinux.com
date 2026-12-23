import type { Metadata } from "next";
import { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { use } from "react";
import Link from "next/link";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isFa = locale === "fa";

  const title = isFa
    ? "سیاست حریم خصوصی | Parch GNU/Linux"
    : "Privacy Policy | Parch GNU/Linux";
  const description = isFa
    ? "سیاست حریم خصوصی سیستم‌عامل پارچ گنو/لینوکس و وب‌سایت رسمی parchlinux.com."
    : "Privacy Policy for the Parch GNU/Linux operating system and parchlinux.com website.";

  return {
    title,
    description,
    alternates: {
      canonical: `https://parchlinux.com/${locale}/privacy`,
      languages: {
        en: "https://parchlinux.com/en/privacy",
        fa: "https://parchlinux.com/fa/privacy",
        "x-default": "https://parchlinux.com/en/privacy",
      },
    },
    openGraph: {
      title,
      description,
      url: `https://parchlinux.com/${locale}/privacy`,
      siteName: "Parch GNU/Linux",
      locale: isFa ? "fa_IR" : "en_US",
      type: "website",
      images: [
        {
          url: "https://parchlinux.com/images/sitep1.webp",
          width: 2420,
          height: 1353,
          alt: isFa ? "پارچ گنو/لینوکس" : "Parch GNU/Linux",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://parchlinux.com/images/sitep1.webp"],
    },
  };
}

export default function PrivacyPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const isFa = locale === "fa";

  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 md:px-8 py-6 sm:py-10 space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
          {isFa ? "سیاست حریم خصوصی" : "Privacy Policy"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {isFa ? "آخرین به‌روزرسانی: ۱۰ دسامبر ۲۰۲۶" : "Last updated: 2026-12-10"}
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-foreground">
          {isFa ? "۱. سیستم‌عامل پارچ گنو/لینوکس" : "1. The Parch GNU/Linux Operating System"}
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {isFa
            ? "پارچ لینوکس هیچ‌گونه تله‌متری، ردیابی یا گزارش‌گیری خودکار از دستگاه شما ارسال نمی‌کند. هنگام استفاده از نصب‌کننده، ابزارهای سیستمی یا به‌روزرسانی بسته‌ها، تنها درخواست‌های استاندارد شبکه برای دریافت بسته‌ها از مخازن رسمی یا آینه‌های انتخابی شما انجام می‌شود."
            : "Parch GNU/Linux ships with zero telemetry. The operating system does not collect, profile, or transmit usage analytics, hardware identifiers, or crash reports. Network requests occur only when you explicitly update packages, use ParchStore, or browse online services."}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-foreground">
          {isFa ? "۲. وب‌سایت parchlinux.com" : "2. The parchlinux.com Website"}
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {isFa
            ? "این وب‌سایت از نسخه خودمیزبان Matomo روی زیرساخت خود پروژه (analytics.parchlinux.com) برای آمار بازدیدهای کلی و بهبود صفحات استفاده می‌کند. ما داده‌های کاربران را نمی‌فروشیم و با شبکه‌های تبلیغاتی به اشتراک نمی‌گذاریم. فعال بودن گزینه Do Not Track (DNT) در مرورگر شما محترم شمرده می‌شود."
            : "This website uses a self-hosted Matomo instance (analytics.parchlinux.com) to measure aggregate page traffic and search effectiveness. We do not sell user data, run third-party ad trackers, or share visitor profiles with external brokers. Browser Do Not Track (DNT) preferences are respected."}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-foreground">
          {isFa ? "۳. خدمات شخص ثالث و انجمن" : "3. Community Services & Donations"}
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {isFa
            ? "صفحات انجمن (forum.parchlinux.com)، ویکی (wiki.parchlinux.com) و درگاه حمایت مالی (daramet.com/parchlinux) تابع قوانین حریم خصوصی سرویس‌های مربوطه هستند."
            : "When you visit external links such as our forum (forum.parchlinux.com), wiki (wiki.parchlinux.com), or donation portal (daramet.com/parchlinux), those services operate under their own privacy policies."}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-foreground">
          {isFa ? "۴. تماس و گزارش امنیتی" : "4. Contact & Security Disclosures"}
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {isFa ? (
            <>
              برای پرسش‌های مرتبط با حریم خصوصی یا گزارش آسیب‌پذیری‌ها می‌توانید با{" "}
              <a href="mailto:contact@parchlinux.com" className="text-parch underline">
                contact@parchlinux.com
              </a>{" "}
              تماس بگیرید. همچنین{" "}
              <Link href="/.well-known/security.txt" className="text-parch underline">
                security.txt
              </Link>{" "}
              در دسترس است.
            </>
          ) : (
            <>
              For privacy questions or security reports, contact{" "}
              <a href="mailto:contact@parchlinux.com" className="text-parch underline">
                contact@parchlinux.com
              </a>{" "}
              or review our{" "}
              <Link href="/.well-known/security.txt" className="text-parch underline">
                security.txt
              </Link>
              .
            </>
          )}
        </p>
      </section>
    </div>
  );
}
