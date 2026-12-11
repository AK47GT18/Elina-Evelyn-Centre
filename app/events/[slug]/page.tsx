import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight, Calendar, Check, MapPin } from "lucide-react";
import { eventPosts } from "@/lib/events-data";
import EventShareButtons from "@/components/EventShareButtons";
import BookingCtaSection from "@/components/BookingCtaSection";

export function generateStaticParams() {
  return eventPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = eventPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Event Not Found" };
  return {
    title: `${post.title} | Elina & Evelyn Centre`,
    description: post.excerpt,
  };
}

async function EventDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = eventPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = eventPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="flex flex-col">
      {/* Sub-Hero */}
      <section className="relative min-h-[52vh] flex items-end bg-forest-dark text-white overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B15]/95 via-[#132A21]/65 to-[#0B1B15]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-12 w-full">
          <div className="max-w-3xl space-y-4">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-light transition-colors font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Events</span>
            </Link>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-5 text-sm text-white/80">
              <span className="text-gold font-semibold uppercase tracking-wider text-xs">
                {post.category}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gold" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-gold" />
                {post.space}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Body - Left Aligned, Blended Highlights */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-8">
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-md">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 768px"
              />
            </div>

            <div className="space-y-5 text-base sm:text-lg text-muted leading-relaxed">
              {post.story.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-sand space-y-4">
              <h2 className="text-lg font-bold text-charcoal">
                Event Highlights
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-charcoal/90">
                {post.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-forest shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <EventShareButtons title={post.title} />
          </div>
        </div>
      </section>

      {/* More Events */}
      <section className="py-16 bg-cream border-t border-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl sm:text-3xl font-bold text-charcoal">
              More Events at Our Venue
            </h2>
            <Link
              href="/events"
              className="text-sm font-semibold text-forest hover:text-gold transition-colors inline-flex items-center gap-1.5"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`/events/${related.slug}`}
                className="group flex flex-col sm:flex-row bg-ivory rounded-2xl overflow-hidden border border-sand hover:border-gold transition-colors"
              >
                <div className="relative sm:w-48 aspect-[16/10] sm:aspect-auto shrink-0">
                  <Image
                    src={related.image}
                    alt={related.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 200px"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between space-y-2">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-gold font-semibold">
                      {related.category}
                    </span>
                    <h3 className="text-lg font-bold text-charcoal mt-1 group-hover:text-forest transition-colors">
                      {related.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                    <span>Read Story</span>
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

export default function EventDetailPage({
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
      <EventDetailContent params={params} />
    </Suspense>
  );
}
