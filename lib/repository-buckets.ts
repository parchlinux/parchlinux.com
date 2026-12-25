import { repositoryBuckets } from "@/data/repository-buckets";

export function getRepositoryBucket(name: string) {
  return Object.hasOwn(repositoryBuckets, name)
    ? repositoryBuckets[name as keyof typeof repositoryBuckets]
    : undefined;
}

export function encodeRepositoryKey(key: string) {
  return key.split("/").map(encodeURIComponent).join("/");
}

function xmlText(xml: string, tag: string) {
  return xml.match(new RegExp(`<${tag}>([^<]*)</${tag}>`))?.[1].replace(
    /&(amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);/gi,
    (reference, entity: string) => {
      switch (entity) {
        case "amp": return "&";
        case "lt": return "<";
        case "gt": return ">";
        case "quot": return '"';
        case "apos": return "'";
        default: {
          const code = entity.startsWith("#x")
            ? Number.parseInt(entity.slice(2), 16)
            : Number(entity.slice(1));
          return code <= 0x10ffff ? String.fromCodePoint(code) : reference;
        }
      }
    },
  );
}

export async function listRepositoryFolder(bucket: string, prefix: string, cursor: string | null) {
  const url = new URL(bucket);
  url.search = new URLSearchParams({
    "list-type": "2",
    "encoding-type": "url",
    delimiter: "/",
    prefix,
    "max-keys": "250",
  }).toString();
  if (cursor) url.searchParams.set("continuation-token", cursor);

  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`S3 listing returned HTTP ${response.status}`);

  const xml = await response.text();
  if (!/<ListBucketResult(?:\s[^>]*)?>[\s\S]*<\/ListBucketResult>\s*$/.test(xml)) {
    throw new Error("S3 returned an invalid bucket listing");
  }
  const decode = xmlText(xml, "EncodingType") === "url" ? decodeURIComponent : (key: string) => key;
  const folders = Array.from(xml.matchAll(/<CommonPrefixes>([\s\S]*?)<\/CommonPrefixes>/g), ([, item]) =>
    decode(xmlText(item, "Prefix") ?? ""),
  ).filter((key) => key.startsWith(prefix) && key.length > prefix.length);
  const files = Array.from(xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g), ([, item]) => ({
    key: decode(xmlText(item, "Key") ?? ""),
    size: Number(xmlText(item, "Size") ?? 0),
  })).filter(({ key }) => key.startsWith(prefix) && key.length >= prefix.length);

  const nextCursor = xmlText(xml, "NextContinuationToken");
  const truncated = xmlText(xml, "IsTruncated") === "true";
  if (truncated && !nextCursor) throw new Error("S3 omitted the continuation token");

  return {
    folders,
    files: files.filter(({ key }) => key !== prefix),
    hasFolderMarker: files.some(({ key }) => key === prefix),
    nextCursor: truncated ? nextCursor : undefined,
  };
}
