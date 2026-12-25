import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FileDown, Folder, HardDrive } from "lucide-react";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { repositoryBuckets } from "@/data/repository-buckets";
import { encodeRepositoryKey, getRepositoryBucket, listRepositoryFolder } from "@/lib/repository-buckets";

export function directoryMetadata(locale: string, path: string[]): Metadata {
  const suffix = path.length ? `${encodeRepositoryKey(path.join("/"))}/` : "";
  return {
    title: locale === "fa" ? "فهرست فایل‌ها | Parch GNU/Linux" : "File directory | Parch GNU/Linux",
    alternates: {
      canonical: `/${locale}/directory/${suffix}`,
      languages: { en: `/en/directory/${suffix}`, fa: `/fa/directory/${suffix}` },
    },
  };
}

function formatSize(bytes: number, locale: string) {
  const units = ["B", "KiB", "MiB", "GiB", "TiB"];
  let unitIndex = 0;
  while (bytes >= 1024 && unitIndex < units.length - 1) {
    bytes /= 1024;
    unitIndex++;
  }
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(bytes)} ${units[unitIndex]}`;
}

export default function DirectoryBrowser({ base, locale, path, cursor }: {
  base: string;
  locale: string;
  path: string[];
  cursor: string | string[] | undefined;
}) {
  const isFa = locale === "fa";
  const title = isFa ? "فهرست فایل‌ها" : "File directory";
  return (
    <section className="container mx-auto max-w-5xl px-4 pb-20 pt-4 sm:px-6 sm:pb-28 md:px-8">
      <h1 className="text-parch mb-6 text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      <nav aria-label={isFa ? "مسیر پوشه" : "Folder path"} dir="ltr" className="mb-4">
        <ol className="flex flex-wrap items-center gap-x-1 font-mono text-sm text-muted-foreground rtl:justify-end [&_a]:inline-flex [&_a]:min-h-11 [&_a]:cursor-pointer [&_a]:items-center [&_a]:hover:underline [&_a]:active:underline [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-ring">
          <li className="flex min-h-11 items-center">{path.length ? <a href={base}>directory/</a> : <span aria-current="page">directory/</span>}</li>
          {path.map((part, index) => {
            const href = `${base}${encodeRepositoryKey(path.slice(0, index + 1).join("/"))}/`;
            return (
              <li key={href} className="flex min-h-11 max-w-full items-center break-all">
                {index === path.length - 1 ? <span aria-current="page">{part}/</span> : <a href={href}>{part}/</a>}
              </li>
            );
          })}
        </ol>
      </nav>
      <Suspense fallback={
        <p role="status" className="min-h-28 rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground">
          {isFa ? "در حال بارگیری فهرست فایل‌ها…" : "Loading files…"}
        </p>
      }>
        <DirectoryEntries base={base} locale={locale} path={path} cursor={typeof cursor === "string" ? cursor : null} />
      </Suspense>
    </section>
  );
}

async function DirectoryEntries({ base, locale, path, cursor }: {
  base: string;
  locale: string;
  path: string[];
  cursor: string | null;
}) {
  const isFa = locale === "fa";
  const [bucketName, ...segments] = path;
  const prefix = segments.length ? `${segments.join("/")}/` : "";
  const bucketUrl = `${base}${encodeURIComponent(bucketName ?? "")}/`;

  let listing;
  let unavailable = false;
  if (bucketName) {
    const bucket = getRepositoryBucket(bucketName);
    if (!bucket || segments.some((segment) => !segment || segment.includes("/"))) notFound();
    try {
      listing = await listRepositoryFolder(bucket, prefix, cursor);
    } catch (error) {
      console.error("Could not list the public repository bucket", error);
      unavailable = true;
    }
    if (listing && prefix && !cursor && !listing.hasFolderMarker &&
        !listing.folders.length && !listing.files.length && !listing.nextCursor) notFound();
  }

  const entries: { name: string; href: string; icon: typeof Folder; size?: string }[] = bucketName ? [
    ...(listing?.folders ?? []).map((key) => ({ name: key.slice(prefix.length), href: bucketUrl + encodeRepositoryKey(key), icon: Folder })),
    ...(listing?.files ?? []).map(({ key, size }) => ({
      name: key.slice(prefix.length),
      href: bucketUrl + encodeRepositoryKey(key),
      icon: FileDown,
      size: formatSize(size, locale),
    })),
  ] : Object.keys(repositoryBuckets).map((name) => ({
    name: `${name}/`,
    href: `${base}${encodeURIComponent(name)}/`,
    icon: HardDrive,
  }));

  return (
    <>
      <div className="rounded-2xl border border-border bg-card">
        {entries.length ? (
          <table className="w-full table-fixed text-start text-sm">
            <thead className="border-b border-border text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-3 text-start font-medium">{isFa ? "نام" : "Name"}</th>
                {bucketName && <th scope="col" className="w-24 px-4 py-3 text-end font-medium sm:w-32">{isFa ? "حجم" : "Size"}</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {entries.map(({ name, href, icon: Icon, size }) => (
                <tr key={href} className="hover:bg-muted/60">
                  <td>
                    <a href={href} className="flex min-h-11 cursor-pointer items-start gap-3 px-4 py-3 font-mono hover:underline active:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2">
                      <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                      <bdi className="min-w-0 wrap-anywhere">{name}</bdi>
                    </a>
                  </td>
                  {bucketName && <td className="px-4 text-end text-xs text-muted-foreground"><bdi>{size}</bdi></td>}
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="p-5 text-sm text-muted-foreground">
            {unavailable
              ? (isFa ? "دسترسی به مخزن ممکن نیست. دوباره تلاش کنید." : "The bucket is unavailable. Try again shortly.")
              : (isFa ? "این پوشه خالی است." : "This folder is empty.")}
          </p>
        )}
      </div>
      {listing?.nextCursor && (
        <Button asChild variant="outline" className="mt-4 min-h-11 hover:underline active:underline">
          <a href={`?cursor=${encodeURIComponent(listing.nextCursor)}`}>{isFa ? "صفحهٔ بعد" : "Next page"}</a>
        </Button>
      )}
    </>
  );
}
