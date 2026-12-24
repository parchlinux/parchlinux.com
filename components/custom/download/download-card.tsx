"use client";

import { Card } from "@/components/ui/card";
import type { DownloadCardProps } from "@/types";
import { Check, Copy, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";

const DownloadCard = ({
  logo,
  title,
  description,
  image,
  isRC,
  hashs,
  links,
}: DownloadCardProps) => {
  const t = useTranslations("DownloadCard");
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const copyHash = async (hash: string, version: string) => {
    await navigator.clipboard.writeText(hash);
    setCopiedIndex(version);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <Card className="group flex flex-col justify-between h-full rounded-2xl border border-border bg-card/80 p-5 sm:p-6 transition-colors duration-200 hover:border-primary/50">
      <div className="flex-1 flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3.5">
            <div className="shrink-0 p-1.5 rounded-xl bg-background border border-border">
              <Image
                src={logo}
                width={44}
                height={44}
                alt=""
                aria-hidden="true"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg object-contain"
              />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                {title}
              </h3>
              <span
                className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-md border ${
                  isRC
                    ? "border-[var(--earth)]/40 text-[var(--earth)]"
                    : "border-primary/30 text-parch"
                }`}
              >
                {isRC ? t("releaseCandidate") : t("officialEdition")}
              </span>
            </div>
          </div>
        </div>

        {/* Description & Desktop Preview */}
        <div className="flex flex-col sm:flex-row rtl:sm:flex-row-reverse items-center sm:items-start gap-5 my-4 flex-1">
          <div className="flex-1 min-w-0 flex flex-col justify-between space-y-4 w-full h-full">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>

            {/* Checksums */}
            <div className="space-y-1.5 pt-1">
              <span className="text-xs font-medium text-muted-foreground">
                {hashs.some((h) => h.hash.length === 128) ? "SHA-512 Checksum" : t("checksum")}
              </span>
              <div className="space-y-2">
                {hashs.map((hashItem) => (
                  <button
                    type="button"
                    key={hashItem.version}
                    onClick={() => copyHash(hashItem.hash, hashItem.version)}
                    className="flex w-full items-center justify-between gap-2 bg-background/80 hover:bg-background border border-border hover:border-primary/40 rounded-lg px-3 py-2 cursor-pointer transition-colors group/hash text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    title={t("clickToCopy")}
                    aria-label={`${t("checksum")} ${hashItem.version}: ${hashItem.hash}. ${t("clickToCopy")}`}
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <span className="shrink-0 text-[11px] font-mono font-semibold px-1.5 py-0.5 rounded bg-primary/10 text-parch">
                        {hashItem.version}
                      </span>
                      <code dir="ltr" className="text-xs font-mono text-foreground/90 truncate text-left">
                        {hashItem.hash}
                      </code>
                    </div>
                    <div className="shrink-0 text-muted-foreground group-hover/hash:text-parch transition-colors flex items-center gap-1">
                      {copiedIndex === hashItem.version ? (
                        <>
                          <span className="text-[11px] text-parch font-medium">
                            {t("copied")}
                          </span>
                          <Check size={14} className="text-parch" aria-hidden="true" />
                        </>
                      ) : (
                        <Copy size={14} aria-hidden="true" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {image && (
            <div className="shrink-0 flex items-center justify-center p-2.5 rounded-xl bg-background/70 border border-border self-center sm:self-start">
              <Image
                src={image}
                width={125}
                height={188}
                alt={title}
                className="w-[100px] sm:w-[116px] h-auto object-contain"
                unoptimized
              />
            </div>
          )}
        </div>
      </div>

      {/* Download Action */}
      <div className="mt-auto pt-4 border-t border-border/60">
        {links.map((link) => (
          <Link
            key={link.version}
            download
            href={link.href}
            className="flex items-center justify-between gap-3 w-full bg-primary text-primary-foreground hover:opacity-90 font-medium rounded-lg px-4 py-3 transition-opacity"
          >
            <div className="flex items-center gap-3">
              <span className="bg-black/15 px-2 py-0.5 rounded font-mono font-semibold text-xs shrink-0">
                {link.version}
              </span>
              <div className="flex flex-col text-start">
                <span className="font-semibold text-sm leading-tight">
                  {link.title}{" "}
                </span>
                <span className="text-xs opacity-85 font-normal">
                  {t("size")}: {link.size} · {t("buildDate")}: {link.date}
                </span>
              </div>
            </div>

            <Download size={18} className="shrink-0" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </Card>
  );
};

export default DownloadCard;
