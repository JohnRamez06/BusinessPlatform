import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Logo from "@/components/Logo";
import SocialIcon from "@/components/SocialIcon";
import { getBusinessByUsername } from "@/lib/business";

export const revalidate = 60;

interface PageProps {
  params: { username: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const business = await getBusinessByUsername(params.username);
  if (!business) return { title: "Profile not found — ProfileHub" };
  return {
    title: `${business.businessName} | ProfileHub`,
    description: business.description || `${business.businessName}'s business profile`,
  };
}

export default async function PublicProfilePage({ params }: PageProps) {
  const business = await getBusinessByUsername(params.username);

  if (!business) {
    notFound();
  }

  const { businessName, description, category, logoUrl, coverUrl, services, contact, social } =
    business;

  const socialLinks = [
    { key: "instagram" as const, url: social?.instagram },
    { key: "facebook" as const, url: social?.facebook },
    { key: "linkedin" as const, url: social?.linkedin },
    { key: "website" as const, url: social?.website },
  ].filter((s) => s.url);

  return (
    <main className="min-h-screen bg-brand-50 pb-16">
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-brand-400 to-teal-500 sm:h-64">
        {coverUrl && (
          <Image
            src={coverUrl}
            alt={`${businessName} cover`}
            fill
            priority
            className="object-cover"
          />
        )}
      </div>

      <div className="relative z-10 mx-auto -mt-14 max-w-2xl px-4 sm:-mt-16 sm:px-6">
        <div className="card p-6 sm:p-8">
          <div className="flex flex-col items-center text-center">
            <div className="-mt-16 h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-4 border-white bg-brand-100 shadow-softer sm:h-28 sm:w-28">
              {logoUrl ? (
                <Image
                  src={logoUrl}
                  alt={`${businessName} logo`}
                  width={112}
                  height={112}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-brand-900 text-2xl font-bold text-white">
                  {businessName?.[0]?.toUpperCase() ?? "?"}
                </div>
              )}
            </div>

            <h1 className="mt-4 text-2xl font-bold text-brand-950 sm:text-3xl">
              {businessName || "Unnamed Business"}
            </h1>
            {category && (
              <span className="mt-2 inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700">
                {category}
              </span>
            )}
            {description && (
              <p className="mt-4 max-w-lg text-sm text-brand-700 sm:text-base">
                {description}
              </p>
            )}

            <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
              {contact?.phone && (
                <a href={`tel:${contact.phone}`} className="btn-primary flex-1 sm:flex-none">
                  Call
                </a>
              )}
              {contact?.email && (
                <a href={`mailto:${contact.email}`} className="btn-secondary flex-1 sm:flex-none">
                  Email
                </a>
              )}
              {social?.website && (
                <a
                  href={social.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 sm:flex-none"
                >
                  Visit website
                </a>
              )}
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-5 flex items-center gap-4">
                {socialLinks.map((s) => (
                  <a
                    key={s.key}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-brand-600 transition hover:bg-brand-200"
                    aria-label={s.key}
                  >
                    <SocialIcon platform={s.key} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {services && services.length > 0 && (
          <section className="card mt-6 p-6 sm:p-8">
            <h2 className="section-title mb-4">Services</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <div key={s.id} className="rounded-xl border border-brand-100 bg-brand-50/60 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium text-brand-900">{s.name}</h3>
                    {s.price && (
                      <span className="shrink-0 text-sm font-semibold text-brand-600">
                        {s.price}
                      </span>
                    )}
                  </div>
                  {s.description && (
                    <p className="mt-1 text-sm text-brand-600">{s.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {contact?.address && (
          <section className="card mt-6 p-6 sm:p-8">
            <h2 className="section-title mb-2">Location</h2>
            <p className="text-sm text-brand-700">{contact.address}</p>
          </section>
        )}

        <div className="mt-8 flex justify-center">
          <Logo className="opacity-60" />
        </div>
      </div>
    </main>
  );
}
