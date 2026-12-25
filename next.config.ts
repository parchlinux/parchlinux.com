import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";

const withNextIntl = createNextIntlPlugin({
  experimental: {
    createMessagesDeclaration: "./messages/en.json",
  },
});

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "framagit.org",
        port: "",
        pathname: "/**",
      },
    ],
    qualities: [25, 50, 75],
  },
  turbopack: {
    root: path.join(__dirname),
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/:asset((?!(?:en/|fa/)?directory(?:/|$)).*\\.(?:svg|jpg|jpeg|png|webp|ico|woff2|woff))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:locale(en|fa)/:path((?!directory(?:/|$)).*)?",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/:directory((?:en|fa)/directory(?:/[^/]+)*/)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=300",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path((?!(?:en/|fa/)?directory(?:/|$)).+)/",
        destination: "/:path",
        permanent: true,
      },
      {
        source: "/:locale(en|fa)/community-guidelines",
        destination: "/:locale/guidelines",
        permanent: true,
      },
      {
        source: "/fa/blog/a-linux-distribution-that-leaves-no-one-behind",
        destination: "/fa/blog/parch-accessibility",
        permanent: true,
      },
      {
        source: "/en/blog/parch-accessibility",
        destination: "/en/blog/a-linux-distribution-that-leaves-no-one-behind",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
