"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HomeHero() {
  return (
    <section className="relative min-h-screen flex items-end bg-forest-dark text-white overflow-hidden">
      <Image
        src="/images/venue/IMG_20260703_135715.jpg"
        alt="Elina & Evelyn Centre celebration setting"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#081C14]/88 via-[#0E2A1F]/55 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pb-24 lg:pb-28 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-2xl space-y-6"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-white">
            Where Beautiful Moments Become Lasting Memories.
          </h1>

          <p className="text-base sm:text-lg text-white/85 leading-relaxed">
            From intimate celebrations to grand occasions, Elina &amp; Evelyn
            Centre provides beautiful spaces for bringing people together.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/spaces"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-forest-dark font-semibold text-sm hover:bg-gold-light transition-colors shadow-lg"
            >
              <span>Explore Our Spaces</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/35 text-white font-medium text-sm hover:bg-white/20 transition-colors"
            >
              <span>Plan Your Event</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
