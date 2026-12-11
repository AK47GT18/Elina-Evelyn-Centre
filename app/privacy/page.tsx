import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Elina & Evelyn Centre",
  description:
    "Privacy policy for Elina & Evelyn Centre regarding booking enquiries and contact information.",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-forest text-white pt-28 pb-16 lg:pt-32 lg:pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs uppercase tracking-[0.22em] text-gold font-semibold block">
            Legal
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold">Privacy Policy</h1>
          <p className="text-white/75 text-base">
            How Elina &amp; Evelyn Centre handles your enquiry and contact
            details.
          </p>
        </div>
      </section>

      <section className="py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-muted leading-relaxed">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-charcoal">
              1. Information We Collect
            </h2>
            <p>
              When you submit a booking enquiry or contact us, we collect the
              details you provide, such as your name, phone number, email
              address, event type, preferred date, and guest count.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-charcoal">
              2. How We Use Your Information
            </h2>
            <p>
              We use your information solely to respond to your enquiry,
              confirm space availability, prepare quotations, and coordinate
              your event at Elina &amp; Evelyn Centre.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-charcoal">
              3. Data Protection &amp; Sharing
            </h2>
            <p>
              We do not sell or rent your personal information to third
              parties. Your details are only shared with relevant event
              coordination partners when required to fulfil your request.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-bold text-charcoal">
              4. Contact Us
            </h2>
            <p>
              If you have any questions about this policy or wish to update your
              information, please call us on +265 991 060 157 or reach out via
              our contact page.
            </p>
          </div>

          <div className="pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 rounded-full bg-forest text-white text-sm font-semibold hover:bg-forest-dark transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
