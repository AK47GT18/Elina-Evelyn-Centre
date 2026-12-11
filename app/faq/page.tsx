import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import BookingCtaSection from "@/components/BookingCtaSection";

export const metadata: Metadata = {
  title: "FAQ | Elina & Evelyn Centre",
  description:
    "Frequently asked questions about Elina & Evelyn Centre in Area 49, New Gulliver, Lilongwe.",
};

export default function FaqPage() {
  return (
    <div className="flex flex-col">
      <section className="relative min-h-[50vh] flex items-end bg-forest-dark text-white overflow-hidden">
        <Image
          src="/images/venue/IMG_20260411_123350.jpg"
          alt="Frequently Asked Questions"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B15]/90 via-[#132A21]/55 to-[#0B1B15]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold block">
              Frequently Asked Questions
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Questions &amp; Answers.
            </h1>
          </div>
          <div className="text-sm text-white/80 flex items-center gap-2 shrink-0">
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gold font-medium">FAQ</span>
          </div>
        </div>
      </section>

      <FaqSection />

      <BookingCtaSection />
    </div>
  );
}
