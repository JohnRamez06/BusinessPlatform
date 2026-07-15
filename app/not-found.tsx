import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-brand-50 px-4 text-center">
      <h1 className="text-3xl font-bold text-brand-950">Page not found</h1>
      <p className="text-brand-600">
        We couldn&apos;t find what you were looking for.
      </p>
      <Link href="/" className="btn-primary">
        Go home
      </Link>
    </main>
  );
}
