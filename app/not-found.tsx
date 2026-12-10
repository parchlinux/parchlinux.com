import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="text-sm font-semibold tracking-[0.2em] text-muted-foreground">404</p>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="max-w-md text-sm text-muted-foreground">The page you are looking for does not exist or may have moved.</p>
      <Link href="/en" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85">Back to home</Link>
    </main>
  );
}
