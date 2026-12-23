import Footer from "@/components/custom/layouts/footer";
import Header from "@/components/custom/layouts/header";
import ResponsiveMotion from "@/components/custom/layouts/responsive-motion";
import { AppSidebar } from "@/components/custom/layouts/app-sidebar";
import { MatomoTagManager } from "@/components/custom/layouts/matomo-tag-manager";
import { ThemeProvider } from "@/components/theme-provider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { routing } from "@/i18n/routing";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import Script from "next/script";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const estedad = localFont({
  src: [
    { path: "../../public/fonts/Estedad-Light.woff2", weight: "300" },
    { path: "../../public/fonts/Estedad-Medium.woff2", weight: "400" },
    { path: "../../public/fonts/Estedad-Bold.woff2", weight: "700" },
  ],
  variable: "--Estedad",
  display: "swap",
});

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const isFa = locale === "fa";
  const title = isFa
    ? "پارچ گنو/لینوکس | توزیع مبتنی بر آرچ با اسنپ‌شات Btrfs و پشتیبانی فارسی"
    : "Parch GNU/Linux | Arch-Based Linux with Btrfs Rollbacks & Persian Support";
  const description = isFa
    ? "پارچ لینوکس، یک توزیع کارآمد، سبک و کاربرپسند بر پایه آرچ لینوکس با ابزارهای اختصاصی، اسنپ‌شات خودکار Btrfs و پشتیبانی کامل از زبان فارسی."
    : "Parch Linux is an Arch-based GNU/Linux distribution featuring automatic Btrfs snapshot rollbacks, ParchStore, Kernel Manager, and full Persian/RTL support.";
  const ogDescription = isFa
    ? "توزیع آزاد و جامعه‌محور مبتنی بر آرچ لینوکس با نصب‌کننده گرافیکی، اسنپ‌شات Btrfs، پارچ‌استور و پشتیبانی کامل از زبان فارسی."
    : "Arch-based GNU/Linux with graphical installer, pre/post-update Btrfs snapshots, ParchStore, and full Persian/RTL support.";

  return {
    title,
    description,
    alternates: {
      canonical: `https://parchlinux.com/${locale}`,
      languages: {
        en: "https://parchlinux.com/en",
        fa: "https://parchlinux.com/fa",
        "x-default": "https://parchlinux.com/en",
      },
      types: {
        "application/rss+xml": `https://parchlinux.com/${locale}/blog/rss.xml`,
      },
    },
    openGraph: {
      title,
      description: ogDescription,
      url: `https://parchlinux.com/${locale}`,
      siteName: "Parch GNU/Linux",
      locale: isFa ? "fa_IR" : "en_US",
      type: "website",
      images: [
        {
          url: "https://parchlinux.com/images/sitep1.webp",
          width: 2420,
          height: 1353,
          alt: isFa ? "میزکار پارچ گنو/لینوکس" : "Parch GNU/Linux Desktop",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: ogDescription,
      images: ["https://parchlinux.com/images/sitep1.webp"],
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const isFa = locale === "fa";
  const fontClasses = isFa
    ? `${estedad.variable} ${estedad.className} ${ibmPlexMono.variable}`
    : `${ibmPlexSans.variable} ${ibmPlexSans.className} ${ibmPlexMono.variable}`;

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Parch GNU/Linux",
    operatingSystem: "Linux",
    applicationCategory: "OperatingSystem",
    softwareVersion: "2026.07",
    description: isFa
      ? "پارچ لینوکس یک توزیع کارآمد و کاربرپسند مبتنی بر آرچ لینوکس با ابزارهای اختصاصی و پشتیبانی کامل است."
      : "Parch Linux is an Arch-based operating system with automatic Btrfs snapshot rollbacks, ParchStore, Kernel Manager, and full Persian/RTL support.",
    url: `https://parchlinux.com/${locale}`,
    downloadUrl: `https://parchlinux.com/${locale}/download`,
    releaseNotes: `https://parchlinux.com/${locale}/blog`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    license: "https://www.gnu.org/licenses/gpl-3.0.html",
  };

  return (
    <html
      lang={locale}
      dir={isFa ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"&&t!=="system")t="system";var r=t==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):t;var d=document.documentElement;d.classList.remove("light","dark");d.classList.add(r);d.style.colorScheme=r;}catch(e){}})();`,
          }}
        />
      </head>
      <body
        style={{
          fontFamily: isFa ? "var(--Estedad)" : "var(--font-ibm-plex-sans)",
        }}
        className={`${fontClasses} antialiased relative min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-2 focus:outline-offset-2 focus:outline-primary"
        >
          {isFa ? "پرش به محتوای اصلی" : "Skip to main content"}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareAppSchema).replace(/</g, "\\u003c"),
          }}
        />
        <Script id="matomo-tag-manager" strategy="afterInteractive">
          {`
            var _mtm = window._mtm = window._mtm || [];
            _mtm.push({'mtm.startTime': (new Date().getTime()), 'event': 'mtm.Start', 'locale': '${locale}'});
            (function() {
              var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
              g.async=true; g.src='https://analytics.parchlinux.com/js/container_WRR1KCGu.js'; s.parentNode.insertBefore(g,s);
            })();
          `}
        </Script>
        <NextIntlClientProvider>
          <MatomoTagManager locale={locale} />
          <ThemeProvider defaultTheme="system">
            <SidebarProvider defaultOpen={false}>
              <div className="relative min-h-screen flex flex-col overflow-clip w-full">
                <AppSidebar />
                <Header />
                <main id="main-content" className="md:mt-28 mt-24 flex-1">
                  {children}
                </main>
                <Footer />
                <ResponsiveMotion />
              </div>
            </SidebarProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
