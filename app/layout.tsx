import type { Metadata, Viewport } from "next";
import { Saira } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const saira = Saira({
  variable: "--font-saira-sans",
  subsets: ["latin"],
  display: "swap",
});

const estedad = localFont({
  src: [
    { path: "../public/fonts/Estedad-Light.woff2", weight: "300" },
    { path: "../public/fonts/Estedad-Medium.woff2", weight: "400" },
    { path: "../public/fonts/Estedad-Bold.woff2", weight: "700" },
  ],
  variable: "--Estedad",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://parchlinux.com"),
  title: "Parch GNU/Linux",
  description: "Parch GNU/Linux",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className="h-full overflow-x-hidden" suppressHydrationWarning>
      <body className={`${saira.variable} ${saira.className} ${estedad.variable} antialiased relative min-h-screen overflow-x-hidden flex flex-col`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
