import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://parchlinux.com"),
  title: "Parch GNU/Linux | Arch-Based Linux with Btrfs Rollbacks & Persian Support",
  description:
    "Parch Linux is an Arch-based GNU/Linux distribution with automatic Btrfs snapshot rollbacks, ParchStore, Kernel Manager, and full Persian/RTL support.",
  icons: {
    icon: { url: "/logo.svg", type: "image/svg+xml", sizes: "any" },
    apple: "/presskit/png/Parch_normal.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020917" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
