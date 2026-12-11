import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import FaqSection from "@/components/FaqSection";
import ReviewsSlider from "@/components/ReviewsSlider";
import MotionReveal from "@/components/MotionReveal";
import BookingCtaSection from "@/components/BookingCtaSection";
import {
  venueSpaces,
  eventTypes,
  experienceAmenities,
  galleryPhotos,
} from "@/lib/venue-data";

export default function HomePage() {
  const previewPhotos = galleryPhotos.slice(0, 4);

  return (
    <div className="flex flex-col">
      <HomeHero />

      {/* Introduction Section */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <MotionReveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-sand">
                <Image
                  src="/images/venue/IMG_20260501_134608.jpg"
                  alt="Elina & Evelyn Centre outdoor celebration setting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </MotionReveal>

            <MotionReveal delay={0.12} className="lg:col-span-6 space-y-5">
              <span className="text-xs uppercase tracking-[0.2em] text-gold font-bold block">
                About Our Venue
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
                More Than Just a Venue. A Place for Memories.
              </h2>
              <p className="text-muted leading-relaxed">
                At Elina &amp; Evelyn Centre, we bring together beautiful event
                spaces and a welcoming atmosphere for weddings, birthdays,
                kitchen parties, corporate gatherings, and private functions.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-forest-dark font-semibold text-sm hover:bg-gold-light transition-colors shadow-sm"
                >
                  <span>Discover Our Venue</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Refined Venue Spaces Section */}
      <section className="py-16 lg:py-24 bg-cream border-y border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs uppercase tracking-[0.2em] text-gold font-bold block">
                Our Spaces
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
                Discover Your Perfect Space
              </h2>
              <p className="text-muted text-base">
                Three distinct settings tailored to your occasion and guest
                count.
              </p>
            </div>
            <Link
              href="/spaces"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold transition-colors self-start md:self-auto"
            >
              <span>Compare All Spaces</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {venueSpaces.map((space, index) => (
              <MotionReveal key={space.slug} delay={index * 0.08}>
                <Link
                  href={`/spaces/${space.slug}`}
                  className="group bg-ivory rounded-2xl overflow-hidden border border-sand hover:border-gold transition-all flex flex-col justify-between shadow-sm h-full"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={space.image}
                        alt={space.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-6 space-y-2">
                      <span className="text-[11px] uppercase tracking-[0.2em] text-gold font-bold block">
                        0{index + 1} · Venue Space
                      </span>
                      <h3 className="text-xl font-bold text-charcoal group-hover:text-forest transition-colors">
                        {space.name}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {space.shortTagline}
                      </p>
                    </div>
                  </div>

                  <div className="pb-6 pt-3 flex items-center justify-between border-t border-sand/60 mx-6">
                    <span className="text-sm font-semibold text-forest group-hover:text-gold transition-colors">
                      {space.ctaLabel}
                    </span>
                    <ArrowRight className="w-4 h-4 text-forest group-hover:text-gold group-hover:translate-x-0.5 transition-all" />
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Refined Celebrations & Gatherings Section */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs uppercase tracking-[0.2em] text-gold font-bold block">
                Celebrations &amp; Gatherings
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
                Every Occasion Deserves a Special Setting.
              </h2>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-gold transition-colors self-start md:self-auto"
            >
              <span>Explore Event Stories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 border-t border-sand pt-10">
            {eventTypes.map((event) => (
              <div key={event.title} className="space-y-2">
                <div className="w-8 h-0.5 bg-gold rounded-full" />
                <h3 className="text-lg font-bold text-charcoal">
                  {event.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {event.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 lg:py-24 bg-forest text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-gold text-xs uppercase tracking-[0.2em] font-semibold">
                <CalendarCheck className="w-4 h-4" />
                <span>The Experience</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Everything Comes Together Here.
              </h2>
              <p className="text-white/80 leading-relaxed">
                From choosing your event space to arranging the details, we aim
                to make your planning experience straightforward.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {experienceAmenities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs italic text-white/60 pt-1">
                *Specific service availability and arrangements should be
                confirmed with management.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                <Image
                  src="/images/venue/IMG_20260606_121913.jpg"
                  alt="Event lighting and decor at Elina & Evelyn Centre"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Introduction */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs uppercase tracking-[0.2em] text-gold font-bold block">
                Gallery
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-charcoal">
                Moments Worth Remembering.
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-forest-dark text-sm font-semibold hover:bg-gold-light transition-colors self-start md:self-auto"
            >
              <span>Explore Our Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {previewPhotos.map((photo) => (
              <Link
                key={photo.src}
                href="/gallery"
                className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-sand group"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Reviews Slider */}
      <ReviewsSlider />

      {/* FAQ Section */}
      <FaqSection />

      {/* Booking CTA */}
      <BookingCtaSection />
    </div>
  );
}
