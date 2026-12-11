"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  eventType?: string;
  space?: string;
  guests?: string;
  eventDate?: string;
}

const VENUE_COORDS = "-13.9420,33.7430";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (formData: FormData): FormErrors => {
    const nextErrors: FormErrors = {};
    const fullName = String(formData.get("fullName") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const eventType = String(formData.get("eventType") ?? "").trim();
    const space = String(formData.get("space") ?? "").trim();
    const guestsRaw = String(formData.get("guests") ?? "").trim();
    const eventDate = String(formData.get("eventDate") ?? "").trim();

    if (fullName.length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!eventType) {
      nextErrors.eventType = "Please select an event type.";
    }

    if (!space) {
      nextErrors.space = "Please select a preferred space.";
    }

    const guests = Number(guestsRaw);
    if (!guestsRaw || Number.isNaN(guests) || guests < 1) {
      nextErrors.guests = "Please enter at least 1 expected guest.";
    }

    if (!eventDate) {
      nextErrors.eventDate = "Please choose your preferred event date.";
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(`${eventDate}T00:00:00`);
      if (chosen < today) {
        nextErrors.eventDate = "Event date cannot be in the past.";
      }
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Sub-Hero */}
      <section className="relative min-h-[48vh] flex items-center justify-center text-center bg-forest-dark text-white overflow-hidden">
        <Image
          src="/images/venue/IMG_20260703_135715.jpg"
          alt="Contact Elina & Evelyn Centre"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0B1B15]/78" />

        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 space-y-3">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Contact Us
          </h1>
          <p className="text-white/85 text-base sm:text-lg leading-relaxed">
            Whether you&apos;re planning a celebration, exploring our spaces, or
            simply have a question, our team is ready to assist.
          </p>
        </div>
      </section>

      {/* Overlapping Split Card */}
      <section className="bg-ivory pb-16 lg:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
          <div className="bg-white rounded-3xl shadow-xl border border-sand overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Panel: Get in Touch */}
            <div className="lg:col-span-5 bg-cream p-8 sm:p-10 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-charcoal">
                    Get in touch
                  </h2>
                  <p className="text-sm text-muted mt-1.5 leading-relaxed">
                    Reach out to discuss your event date, preferred space, or
                    arrange a venue tour in Area 49, Lilongwe.
                  </p>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-forest text-gold flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-charcoal">Our Venue</p>
                      <p className="text-muted mt-0.5 leading-relaxed">
                        Area 49, New Gulliver, Lilongwe, Malawi. Along Kaunda
                        Road, behind Best Oil.
                      </p>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${VENUE_COORDS}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold mt-1.5"
                      >
                        <span>Get Directions ({VENUE_COORDS})</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-forest text-gold flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-charcoal">Call Us</p>
                      <a
                        href="tel:+265991060157"
                        className="text-muted hover:text-forest transition-colors mt-0.5 block"
                      >
                        +265 991 060 157
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-forest text-gold flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-charcoal">WhatsApp</p>
                      <a
                        href="https://wa.me/265991060157"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-forest transition-colors mt-0.5 block"
                      >
                        Chat with our team on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-sand space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/70">
                  Follow our social media
                </p>
                <a
                  href="https://www.facebook.com/ElinaEvelyncenter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-forest text-gold hover:bg-forest-dark transition-colors"
                  aria-label="Facebook"
                >
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Right Panel: Booking / Message Form with Validation */}
            <div className="lg:col-span-7 p-8 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-forest mx-auto" />
                  <h2 className="text-2xl font-bold text-charcoal">
                    Enquiry Received
                  </h2>
                  <p className="text-muted max-w-md mx-auto text-sm leading-relaxed">
                    Thank you for considering Elina &amp; Evelyn Centre for your
                    special occasion. Our team will get in touch to discuss your
                    requirements and availability.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setErrors({});
                    }}
                    className="mt-2 inline-flex items-center px-6 py-2.5 rounded-full border border-forest text-forest text-sm font-medium hover:bg-forest hover:text-white transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h2 className="text-2xl font-bold text-charcoal">
                    Send us a message
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-charcoal mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-xl bg-cream/60 border border-sand text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/25 focus:border-forest"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-600 mt-1">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold text-charcoal mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+265 ..."
                        className="w-full px-4 py-2.5 rounded-xl bg-cream/60 border border-sand text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/25 focus:border-forest"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-charcoal mb-1.5"
                      >
                        Email (optional)
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-cream/60 border border-sand text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/25 focus:border-forest"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="eventType"
                        className="block text-xs font-semibold text-charcoal mb-1.5"
                      >
                        Event Type *
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        className="w-full px-4 py-2.5 rounded-xl bg-cream/60 border border-sand text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/25 focus:border-forest"
                      >
                        <option value="">Select event type</option>
                        <option value="Wedding / Reception">
                          Wedding / Reception
                        </option>
                        <option value="Kitchen Party">Kitchen Party</option>
                        <option value="Bridal Shower">Bridal Shower</option>
                        <option value="Birthday Celebration">
                          Birthday Celebration
                        </option>
                        <option value="Corporate Event">Corporate Event</option>
                        <option value="Graduation / Anniversary">
                          Graduation / Anniversary
                        </option>
                        <option value="Private Function">
                          Private Function
                        </option>
                      </select>
                      {errors.eventType && (
                        <p className="text-xs text-red-600 mt-1">
                          {errors.eventType}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="space"
                        className="block text-xs font-semibold text-charcoal mb-1.5"
                      >
                        Preferred Space *
                      </label>
                      <select
                        id="space"
                        name="space"
                        className="w-full px-4 py-2.5 rounded-xl bg-cream/60 border border-sand text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/25 focus:border-forest"
                      >
                        <option value="">Select space</option>
                        <option value="The Main Hall">The Main Hall</option>
                        <option value="The Marquee Tent">
                          The Marquee Tent
                        </option>
                        <option value="The Rose Garden">The Rose Garden</option>
                        <option value="Not sure yet">Not sure yet</option>
                      </select>
                      {errors.space && (
                        <p className="text-xs text-red-600 mt-1">
                          {errors.space}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-xs font-semibold text-charcoal mb-1.5"
                      >
                        Guests *
                      </label>
                      <input
                        id="guests"
                        name="guests"
                        type="number"
                        min={1}
                        placeholder="e.g. 150"
                        className="w-full px-4 py-2.5 rounded-xl bg-cream/60 border border-sand text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/25 focus:border-forest"
                      />
                      {errors.guests && (
                        <p className="text-xs text-red-600 mt-1">
                          {errors.guests}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="eventDate"
                        className="block text-xs font-semibold text-charcoal mb-1.5"
                      >
                        Event Date *
                      </label>
                      <input
                        id="eventDate"
                        name="eventDate"
                        type="date"
                        className="w-full px-4 py-2.5 rounded-xl bg-cream/60 border border-sand text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/25 focus:border-forest"
                      />
                      {errors.eventDate && (
                        <p className="text-xs text-red-600 mt-1">
                          {errors.eventDate}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="requirements"
                      className="block text-xs font-semibold text-charcoal mb-1.5"
                    >
                      Message / Additional Requirements
                    </label>
                    <textarea
                      id="requirements"
                      name="requirements"
                      rows={3}
                      placeholder="Tell us about catering, decoration, sound & lighting, or any questions..."
                      className="w-full px-4 py-2.5 rounded-xl bg-cream/60 border border-sand text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-forest/25 focus:border-forest"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-forest text-white font-semibold text-sm hover:bg-forest-dark transition-colors shadow-sm"
                  >
                    Send Booking Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Map with Exact Coordinates */}
      <section className="w-full h-[380px] lg:h-[440px] bg-cream">
        <iframe
          title="Elina & Evelyn Centre Location - Area 49, New Gulliver, Lilongwe"
          src={`https://www.google.com/maps?q=${VENUE_COORDS}&z=15&output=embed`}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  );
}
