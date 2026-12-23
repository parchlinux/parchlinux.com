import Link from "next/link";
import { IBM_Plex_Sans } from "next/font/google";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className="h-full" suppressHydrationWarning>
      <body
        className={`${ibmPlexSans.variable} ${ibmPlexSans.className} antialiased min-h-screen flex flex-col bg-background text-foreground`}
      >
        <main className="flex min-h-[75vh] flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground">404</p>
          <h1 className="text-3xl font-bold">Page not found</h1>
          <p className="max-w-md text-sm text-muted-foreground">
            The page you are looking for does not exist or may have moved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/en"
              className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85"
            >
              Back to home
            </Link>
            <Link
              href="/en/download"
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary/50"
            >
              Download Parch Linux
            </Link>
            <Link
              href="/en/install"
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-primary/50"
            >
              Install guide
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
