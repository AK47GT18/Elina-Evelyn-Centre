import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { servicesList } from "@/lib/venue-data";
import BookingCtaSection from "@/components/BookingCtaSection";

export const metadata: Metadata = {
  title: "Services | Elina & Evelyn Centre",
  description:
    "Explore catering, decoration, photography, videography, sound & lighting, event coordination, and security arrangements at Elina & Evelyn Centre.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Sub-Hero */}
      <section className="relative min-h-[50vh] flex items-end bg-forest-dark text-white overflow-hidden">
        <Image
          src="/images/venue/IMG_20260606_121913.jpg"
          alt="Services at Elina & Evelyn Centre"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B15]/90 via-[#132A21]/55 to-[#0B1B15]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold block">
              Services &amp; Arrangements
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Bringing the Details Together.
            </h1>
          </div>
          <div className="text-sm text-white/80 flex items-center gap-2 shrink-0">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gold font-medium">Services</span>
          </div>
        </div>
      </section>

      {/* Intro & Services Grid */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-sand pb-10">
            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-[0.2em] text-gold font-bold block mb-2">
                Event Support
              </span>
              <h2 className="text-3xl font-bold text-charcoal leading-tight">
                More Than a Venue—Complete Event Arrangements.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-muted leading-relaxed">
                A successful event is about more than the venue. It&apos;s about
                the details that make the experience complete. Depending on your
                event requirements, enquire about the arrangements below.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service) => (
              <div
                key={service.title}
                className="p-7 rounded-2xl bg-cream border border-sand space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0" />
                  <h3 className="text-xl font-bold text-forest">
                    {service.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm italic text-muted leading-relaxed max-w-3xl">
            *These services are subject to availability and confirmation. Please
            contact management to confirm which arrangements are provided
            in-house and which are coordinated through external partners.
          </p>
        </div>
      </section>

      {/* Full-Width CTA */}
      <BookingCtaSection />
    </div>
  );
}
