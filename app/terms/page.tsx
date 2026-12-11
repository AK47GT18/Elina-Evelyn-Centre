import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Elina & Evelyn Centre",
  description:
    "Terms and conditions for event bookings, venue hire, and services at Elina & Evelyn Centre in Lilongwe, Malawi.",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-forest text-white pt-28 pb-16 lg:pt-32 lg:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold block">
            Legal
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold">
            Terms &amp; Conditions
          </h1>
          <p className="text-white/75 text-base">
            Guidelines for venue hire, enquiries, and event arrangements at
            Elina &amp; Evelyn Centre.
          </p>
        </div>
      </section>

      <section className="py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-muted leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-charcoal">
              1. Bookings &amp; Availability
            </h2>
            <p>
              All event dates, space reservations (The Main Hall, The Marquee
              Tent, and The Rose Garden), and guest capacities are subject to
              availability and formal confirmation by Elina &amp; Evelyn Centre
              management.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-charcoal">
              2. Quotations, Deposits &amp; Cancellations
            </h2>
            <p>
              Rental rates depend on the selected space, event type, and
              requested arrangements. Booking deposits, payment schedules, and
              cancellation terms are confirmed directly with management upon
              booking.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-charcoal">
              3. Event Services &amp; External Vendors
            </h2>
            <p>
              Catering, decoration, photography, videography, sound &amp;
              lighting, event coordination, and security arrangements are
              subject to availability and prior agreement with management.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-charcoal">
              4. Venue Care &amp; Conduct
            </h2>
            <p>
              Clients and their guests are expected to respect the venue
              grounds, facilities, and neighbours in Area 49, New Gulliver,
              Lilongwe.
            </p>
          </div>

          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold hover:bg-forest-dark transition-colors"
            >
              Contact Management
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
