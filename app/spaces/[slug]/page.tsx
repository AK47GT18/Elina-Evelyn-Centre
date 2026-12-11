import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, Check, Phone, Users } from "lucide-react";
import { venueSpaces } from "@/lib/venue-data";
import BookingCtaSection from "@/components/BookingCtaSection";

export function generateStaticParams() {
  return venueSpaces.map((space) => ({ slug: space.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const space = venueSpaces.find((s) => s.slug === slug);
  if (!space) return { title: "Space Not Found" };
  return {
    title: `${space.name} | Elina & Evelyn Centre`,
    description: space.description,
  };
}

async function SpaceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const space = venueSpaces.find((s) => s.slug === slug);

  if (!space) {
    notFound();
  }

  const otherSpaces = venueSpaces.filter((s) => s.slug !== space.slug);

  return (
    <div className="flex flex-col">
      {/* Photo-backed Sub-Hero */}
      <section className="relative min-h-[54vh] flex items-end bg-forest-dark text-white overflow-hidden">
        <Image
          src={space.image}
          alt={space.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B15]/90 via-[#132A21]/55 to-[#0B1B15]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <Link
              href="/spaces"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-light transition-colors font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Spaces</span>
            </Link>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              {space.name}
            </h1>
            <p className="text-white/85 text-base sm:text-lg">
              {space.headline}
            </p>
          </div>

          <div className="text-sm text-white/80 flex items-center gap-2 shrink-0">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/spaces" className="hover:text-gold transition-colors">
              Spaces
            </Link>
            <span>/</span>
            <span className="text-gold font-medium">{space.name}</span>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-sand shadow-lg">
                <Image
                  src={space.image}
                  alt={space.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.2em] text-gold font-bold block">
                  Space Overview
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
                  {space.shortTagline}
                </h2>
                <p className="text-muted leading-relaxed">
                  {space.extendedDescription}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-cream border border-sand space-y-5">
                <div>
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-charcoal/70 mb-2.5">
                    Suitable for
                  </h3>
                  <ul className="space-y-2 text-sm text-charcoal/90">
                    {space.idealFor.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <Check className="w-4 h-4 text-forest shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-sand">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-charcoal/70 mb-2 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-forest" />
                    <span>Capacity</span>
                  </h3>
                  <ul className="space-y-1 text-sm text-muted">
                    {space.capacity.map((cap) => (
                      <li key={cap}>{cap}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest text-white text-sm font-semibold hover:bg-forest-dark transition-colors shadow-sm"
                >
                  <span>Enquire About {space.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+265991060157"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-forest text-forest text-sm font-semibold hover:bg-forest/5 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Spaces */}
      <section className="py-16 bg-cream border-t border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
              Explore Other Spaces
            </h2>
            <Link
              href="/spaces"
              className="text-sm font-semibold text-forest hover:text-gold transition-colors inline-flex items-center gap-1.5"
            >
              <span>All Spaces</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {otherSpaces.map((other) => (
              <Link
                key={other.slug}
                href={`/spaces/${other.slug}`}
                className="group flex flex-col sm:flex-row bg-ivory rounded-2xl overflow-hidden border border-sand hover:border-gold transition-colors"
              >
                <div className="relative sm:w-52 aspect-[16/10] sm:aspect-auto shrink-0">
                  <Image
                    src={other.image}
                    alt={other.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 220px"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-xl font-bold text-charcoal">
                      {other.name}
                    </h3>
                    <p className="text-sm text-muted mt-1">
                      {other.shortTagline}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest group-hover:text-gold transition-colors">
                    <span>{other.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingCtaSection />
    </div>
  );
}

export default function SpaceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ivory flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-forest border-t-transparent animate-spin" />
        </div>
      }
    >
      <SpaceDetailContent params={params} />
    </Suspense>
  );
}
