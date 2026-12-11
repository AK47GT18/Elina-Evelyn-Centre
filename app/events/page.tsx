"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import {
  eventCategories,
  eventPosts,
  type EventCategory,
} from "@/lib/events-data";
import BookingCtaSection from "@/components/BookingCtaSection";

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<EventCategory>("All");

  const filteredPosts =
    selectedCategory === "All"
      ? eventPosts
      : eventPosts.filter((post) => post.category === selectedCategory);

  return (
    <div className="flex flex-col">
      {/* Sub-Hero */}
      <section className="relative min-h-[54vh] flex items-end bg-forest-dark text-white overflow-hidden">
        <Image
          src="/images/venue/IMG_20260704_124927.jpg"
          alt="Events at Elina & Evelyn Centre"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B15]/90 via-[#132A21]/55 to-[#0B1B15]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-14 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold block">
              Events Journal
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Celebrate Every Chapter of Life.
            </h1>
          </div>
          <div className="text-sm text-white/80 flex items-center gap-2 shrink-0">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gold font-medium">Events</span>
          </div>
        </div>
      </section>

      {/* Filter & Blog Grid */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-sand pb-6">
            <p className="text-muted max-w-xl">
              Explore recent celebrations, corporate gatherings, and private
              functions hosted at Elina &amp; Evelyn Centre.
            </p>
            <div className="flex flex-wrap gap-2">
              {eventCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-forest text-white"
                      : "bg-cream text-charcoal hover:bg-sand/70"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <Link
                    href={`/events/${post.slug}`}
                    className="block relative aspect-[16/10] rounded-2xl overflow-hidden bg-cream"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </Link>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                    <span className="font-semibold text-forest uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {post.space}
                    </span>
                  </div>
                  <Link href={`/events/${post.slug}`} className="block">
                    <h2 className="text-xl font-bold text-charcoal group-hover:text-forest transition-colors">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-sm text-muted leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-1">
                  <Link
                    href={`/events/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-gold transition-colors"
                  >
                    <span>Read Event Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width CTA */}
      <BookingCtaSection />
    </div>
  );
}
