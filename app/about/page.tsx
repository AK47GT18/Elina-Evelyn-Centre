import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { venueSpaces, experienceAmenities, eventTypes } from "@/lib/venue-data";
import FaqSection from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "About Us | Elina & Evelyn Centre",
  description:
    "Elina & Evelyn Centre is a multipurpose event destination located in Area 49, New Gulliver, Lilongwe, Malawi.",
};

const planningSteps = [
  {
    step: "01",
    title: "Share Your Vision",
    description:
      "Tell us your event type, preferred date, and expected guest count.",
  },
  {
    step: "02",
    title: "Tour Our Spaces",
    description:
      "Visit Area 49, New Gulliver to experience The Main Hall, Marquee Tent, and Rose Garden in person.",
  },
  {
    step: "03",
    title: "Tailor Your Setup",
    description:
      "Confirm your layout, seating style, catering, decor, sound, and lighting arrangements.",
  },
  {
    step: "04",
    title: "Celebrate Effortlessly",
    description:
      "Arrive and enjoy a memorable occasion surrounded by the people who matter most.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Longer Sub-Hero */}
      <section className="relative min-h-[58vh] flex items-end bg-forest-dark text-white overflow-hidden">
        <Image
          src="/images/venue/IMG_20260411_123359.jpg"
          alt="Elina & Evelyn Centre venue interior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081C14]/90 via-[#0E2A1F]/55 to-[#081C14]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-14 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold block">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              A Place for Celebrations. A Space for Memories.
            </h1>
          </div>
          <div className="text-sm text-white/80 flex items-center gap-2 shrink-0">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gold font-medium">About Us</span>
          </div>
        </div>
      </section>

      {/* Story & Destination Section */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs uppercase tracking-[0.2em] text-forest font-bold block">
                Our Destination
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
                A Welcoming Setting for Life&apos;s Most Important Milestones.
              </h2>
              <p className="text-muted leading-relaxed">
                Elina &amp; Evelyn Centre is a multipurpose event destination
                located in Area 49, New Gulliver, Lilongwe. We provide a
                welcoming setting for bringing people together—whether for
                life&apos;s most important milestones, beautiful celebrations, or
                professional gatherings.
              </p>
              <p className="text-muted leading-relaxed">
                With different event spaces to choose from, we offer flexibility
                for occasions of different sizes and styles, from intimate
                family gatherings to grand receptions.
              </p>

              <div className="pt-3 border-t border-sand grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-charcoal">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-forest shrink-0" />
                  <span>Area 49, New Gulliver, Lilongwe</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-forest shrink-0" />
                  <span>+265 991 060 157</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <Image
                  src="/images/venue/IMG_20260703_135715.jpg"
                  alt="Wedding reception setup"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mt-6">
                <Image
                  src="/images/venue/IMG_20260501_134608.jpg"
                  alt="The Rose Garden outdoor setting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach & Amenities */}
      <section className="py-16 lg:py-20 bg-forest text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold block">
                Our Approach
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Every Gathering Matters.
              </h2>
              <p className="text-white/80 leading-relaxed">
                We believe that the best celebrations are built around people,
                meaningful moments, and beautiful experiences. Our aim is to
                provide an environment where guests can come together,
                celebrate, and create lasting memories.
              </p>
              <p className="text-white/80 leading-relaxed">
                Whether you&apos;re organising an intimate gathering or a larger
                event, our team is ready to help you find a setting that suits
                your vision.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4 lg:border-l lg:border-white/15 lg:pl-10">
              <h3 className="text-lg font-bold text-gold">
                What We Bring Together
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/90">
                {experienceAmenities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs italic text-white/60 pt-2">
                *Specific service availability and arrangements should be
                confirmed with management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Occasions We Host */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] text-forest font-bold block">
              Occasions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Celebrations Built Around You
            </h2>
            <p className="text-muted text-base">
              Whatever you&apos;re celebrating, our spaces adapt to bring your
              people together.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 border-t border-sand pt-8">
            {eventTypes.map((event) => (
              <div key={event.title} className="space-y-1.5">
                <h3 className="text-lg font-bold text-forest">{event.title}</h3>
                <p className="text-sm text-muted leading-relaxed">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refined Our Spaces Section */}
      <section className="py-16 lg:py-20 bg-cream border-y border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs uppercase tracking-[0.2em] text-forest font-bold block">
                Our Spaces
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
                Three Distinct Event Environments
              </h2>
            </div>
            <Link
              href="/spaces"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold transition-colors"
            >
              <span>View All Spaces</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-sand border-t border-b border-sand">
            {venueSpaces.map((space) => (
              <div
                key={space.slug}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-4">
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
                    <Image
                      src={space.image}
                      alt={space.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                </div>
                <div className="md:col-span-5 space-y-2">
                  <p className="text-xs uppercase tracking-wider text-forest font-semibold">
                    {space.shortTagline}
                  </p>
                  <h3 className="text-2xl font-bold text-charcoal">
                    {space.name}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {space.description}
                  </p>
                  <p className="text-xs text-charcoal/70 pt-1">
                    Ideal for: {space.idealFor.slice(0, 3).join(" · ")}
                  </p>
                </div>
                <div className="md:col-span-3 md:text-right">
                  <Link
                    href={`/spaces/${space.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-forest text-sm font-semibold text-forest hover:bg-forest hover:text-white transition-colors"
                  >
                    <span>{space.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planning Made Simple */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] text-forest font-bold block">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
              Planning Your Event Made Simple
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-sand pt-8">
            {planningSteps.map((item) => (
              <div key={item.step} className="space-y-2">
                <span className="text-2xl font-bold text-gold block">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-charcoal">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />

      {/* Full-Width CTA Section */}
      <section className="py-16 lg:py-20 bg-forest text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold block">
              Your Next Celebration Starts Here
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              Ready to Visit or Book Your Event?
            </h2>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              Get in touch with our team to arrange a venue tour in Area 49,
              Lilongwe or discuss your preferred date and requirements.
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
