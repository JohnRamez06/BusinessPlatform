import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-50 to-white">
      <Navbar />

      <section className="mx-auto max-w-5xl px-4 pb-24 pt-16 text-center sm:px-6 sm:pt-24">
        <span className="mb-5 inline-block rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-700">
          Your business, online in minutes
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-brand-950 sm:text-6xl">
          A beautiful digital profile
          <br className="hidden sm:block" /> for your business
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-brand-700 sm:text-lg">
          Build a mini website, share it with a QR code, and let customers
          find your services, contact info, and socials — all in one link.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/signup" className="btn-primary px-6 py-3 text-base">
            Create your profile — free
          </Link>
          <Link
            href="/biz/demo"
            className="btn-secondary px-6 py-3 text-base"
          >
            View a live example
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            {
              title: "Editor that just works",
              body: "Add your logo, services, contact details, and socials in one clean form.",
            },
            {
              title: "Shareable public page",
              body: "Every business gets a clean URL like profilehub.app/biz/yourname.",
            },
            {
              title: "QR code included",
              body: "Generate a downloadable QR code customers can scan in-store.",
            },
          ].map((f) => (
            <div key={f.title} className="card p-6 text-left">
              <h3 className="section-title">{f.title}</h3>
              <p className="mt-2 text-sm text-brand-700">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
