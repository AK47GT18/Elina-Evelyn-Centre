import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function BookingCtaSection() {
  return (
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
  );
}
