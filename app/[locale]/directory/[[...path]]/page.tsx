import DirectoryBrowser, { directoryMetadata } from "@/components/custom/directory/directory-browser";

export const dynamic = "force-dynamic";

type Props = PageProps<"/[locale]/directory/[[...path]]">;

export async function generateMetadata({ params }: Props) {
  const { locale, path = [] } = await params;
  return directoryMetadata(locale, path);
}

export default async function DirectoryPage({ params, searchParams }: Props) {
  const { locale, path = [] } = await params;
  const { cursor } = await searchParams;
  return <DirectoryBrowser base={`/${locale}/directory/`} locale={locale} path={path} cursor={cursor} />;
}
