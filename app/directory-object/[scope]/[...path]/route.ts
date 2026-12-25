import { encodeRepositoryKey, getRepositoryBucket, listRepositoryFolder } from "@/lib/repository-buckets";

export async function GET(request: Request, { params }: {
  params: Promise<{ scope: string; path: string[] }>;
}) {
  const { scope, path } = await params;
  const [bucketName, ...parts] = path;
  const bucket = getRepositoryBucket(bucketName);
  if ((scope !== "en" && scope !== "fa") || !bucket || !parts.length ||
      parts.some((part) => !part || part === "." || part === ".." || part.includes("/"))) {
    return new Response(null, { status: 404 });
  }

  const key = parts.join("/");
  const fileUrl = `${bucket}/${encodeRepositoryKey(key)}`;
  const redirect = (location: string, status: number) => new Response(null, {
    status,
    headers: { Location: location, "Cache-Control": "no-store" },
  });

  try {
    const object = await fetch(fileUrl, { method: "HEAD", cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (object.ok) return redirect(fileUrl, 307);
    if (object.status !== 404 && object.status !== 403) throw new Error(`S3 object returned HTTP ${object.status}`);

    const { folders, files, hasFolderMarker, nextCursor } = await listRepositoryFolder(bucket, `${key}/`, null);
    if (!folders.length && !files.length && !hasFolderMarker && !nextCursor) {
      return new Response(null, { status: 404 });
    }

    return redirect(`/${scope}/directory/${encodeRepositoryKey(path.join("/"))}/${new URL(request.url).search}`, 307);
  } catch (error) {
    console.error("Could not read the public repository bucket", error);
    return new Response(null, { status: 502 });
  }
}

export const HEAD = GET;
