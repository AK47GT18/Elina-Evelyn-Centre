import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone, Users } from "lucide-react";
import { venueSpaces } from "@/lib/venue-data";

export const metadata: Metadata = {
  title: "Our Spaces | Elina & Evelyn Centre",
  description:
    "Explore The Main Hall, The Marquee Tent, and The Rose Garden at Elina & Evelyn Centre in Area 49, Lilongwe.",
};

export default function SpacesPage() {
  return (
    <div className="flex flex-col">
      {/* Sub-Hero */}
      <section className="relative min-h-[58vh] flex items-end bg-forest-dark text-white overflow-hidden">
        <Image
          src="/images/venue/IMG_20260606_121840.jpg"
          alt="Elina & Evelyn Centre event spaces"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081C14]/90 via-[#0E2A1F]/55 to-[#081C14]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-14 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold block">
              Our Spaces
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Find the Space That Fits Your Occasion.
            </h1>
          </div>
          <div className="text-sm text-white/80 flex items-center gap-2 shrink-0">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gold font-medium">Our Spaces</span>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-14 lg:py-16 bg-ivory border-b border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal leading-tight">
              Indoor Elegance, Covered Comfort &amp; Garden Charm.
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-muted leading-relaxed">
              Every event is different. That&apos;s why Elina &amp; Evelyn
              Centre offers three distinct event environments—each with its own
              atmosphere, flexible seating arrangements, and capacity to bring
              your celebration to life.
            </p>
          </div>
        </div>
      </section>

      {/* Spaces List */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {venueSpaces.map((space, idx) => (
            <div
              key={space.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-md">
                  <Image
                    src={space.image}
                    alt={space.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-6 space-y-5 ${
                  idx % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <span className="text-xs uppercase tracking-[0.2em] text-forest font-bold block">
                  {space.name}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
                  {space.headline}
                </h2>
                <p className="text-muted leading-relaxed">
                  {space.extendedDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-sand">
                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-charcoal/70 mb-2">
                      Suitable for
                    </h3>
                    <ul className="space-y-1.5 text-sm text-charcoal/85">
                      {space.idealFor.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-forest shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs uppercase tracking-wider font-semibold text-charcoal/70 mb-2 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-forest" />
                      <span>Capacity</span>
                    </h3>
                    <ul className="space-y-1.5 text-sm text-muted">
                      {space.capacity.map((cap) => (
                        <li key={cap}>{cap}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href={`/spaces/${space.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-white text-sm font-medium hover:bg-forest-dark transition-colors"
                  >
                    <span>{space.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-forest text-forest text-sm font-medium hover:bg-forest/5 transition-colors"
                  >
                    <span>Enquire Now</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Full-Width CTA Section */}
      <section className="py-16 lg:py-20 bg-forest text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold block">
              Book A Tour
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              Not Sure Which Space Fits Best?
            </h2>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              Contact our team to schedule a visit in Area 49, Lilongwe and
              explore each space in person.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-forest-dark font-semibold text-sm hover:bg-gold-light transition-colors"
            >
              <span>Plan Your Event</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="tel:+265991060157"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 text-white font-medium text-sm hover:bg-white/10 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+265 991 060 157</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
