import BlogExplorer from "@/components/custom/blog/blog-explorer";
import { getBlogCopy } from "@/components/custom/blog/blog-copy";
import { getAllPosts } from "@/lib/blog";
import { routing } from "@/i18n/routing";
import { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Metadata } from "next";

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const fa = locale === "fa";
  const title = fa ? "بلاگ پارچ گنو/لینوکس" : "Parch GNU/Linux Blog";
  const description = fa
    ? "خبرها، راهنماهای فنی و نوشته‌های جامعه پارچ گنو/لینوکس."
    : "Release stories, technical guides and community writing from Parch GNU/Linux.";
  return {
    title,
    description,
    alternates: {
      canonical: `https://parchlinux.com/${locale}/blog`,
      languages: {
        en: "https://parchlinux.com/en/blog",
        fa: "https://parchlinux.com/fa/blog",
        "x-default": "https://parchlinux.com/en/blog",
      },
    },
    openGraph: {
      type: "website",
      url: `https://parchlinux.com/${locale}/blog`,
      title,
      description,
      siteName: "Parch GNU/Linux",
      locale: fa ? "fa_IR" : "en_US",
      images: [
        {
          url: "https://parchlinux.com/images/sitep1.webp",
          width: 2420,
          height: 1353,
          alt: title,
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

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const posts = getAllPosts(locale);
  const copy = getBlogCopy(locale);

  return (
    <div className="blog-page pb-12 sm:pb-20">
      <section className="container mx-auto max-w-7xl px-4 pb-10 pt-4 sm:px-6 sm:pb-14 md:px-8 lg:pt-8">
        <div className="relative mx-auto max-w-5xl text-center">
          <h1 className="text-balance text-[2.5rem] font-extrabold leading-[1.16] tracking-tight sm:text-5xl lg:leading-[1.05]">
            {copy.titleStart}{" "}
            <span className="text-parch">{copy.titleAccent}</span>{" "}
            {copy.titleEnd}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            {copy.intro}
          </p>
        </div>
      </section>

      <BlogExplorer posts={posts} locale={locale} />
    </div>
  );
}
