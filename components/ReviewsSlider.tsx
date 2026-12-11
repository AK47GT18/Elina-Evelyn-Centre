"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    quote:
      "The Rose Garden gave our wedding reception the exact outdoor atmosphere we dreamed of. Our guests loved the setting and the team was very welcoming.",
    author: "Chisomo & Tiyamike",
    initials: "CT",
    event: "Wedding Reception",
  },
  {
    quote:
      "We hosted our sister's kitchen party in The Marquee Tent. Spacious, clean, and easy for our family and guests to find in Area 49.",
    author: "Thandiwe Banda",
    initials: "TB",
    event: "Kitchen Party",
  },
  {
    quote:
      "The Main Hall worked wonderfully for our corporate workshop. Great seating flexibility and a calm, professional environment.",
    author: "Kondwani Phiri",
    initials: "KP",
    event: "Corporate Event",
  },
];

export default function ReviewsSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () =>
    setIndex((current) => (current - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((current) => (current + 1) % reviews.length);

  const current = reviews[index];

  return (
    <section className="py-16 lg:py-24 bg-cream border-t border-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-gold font-bold block">
              Guest Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal leading-tight">
              Memorable Experiences, Shared by Our Guests
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">
              Real feedback from weddings, kitchen parties, and corporate
              gatherings in Lilongwe.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous review"
                className="w-10 h-10 rounded-full border border-forest/30 text-forest flex items-center justify-center hover:bg-forest hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="w-10 h-10 rounded-full border border-forest/30 text-forest flex items-center justify-center hover:bg-forest hover:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 ml-2">
                {reviews.map((r, i) => (
                  <button
                    key={r.author}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show review by ${r.author}`}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? "w-6 bg-forest" : "w-2 bg-sand"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div
            className="lg:col-span-7"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-ivory border border-sand shadow-sm min-h-[260px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.author}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-lg sm:text-xl text-charcoal leading-relaxed">
                    &ldquo;{current.quote}&rdquo;
                  </p>
                  <div className="pt-4 border-t border-sand flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-forest text-gold text-xs font-bold flex items-center justify-center shrink-0">
                      {current.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-charcoal">
                        {current.author}
                      </p>
                      <p className="text-xs text-muted">{current.event}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
