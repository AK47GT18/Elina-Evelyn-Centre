"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export default function EventShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined" ? window.location.href : "";

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(
    `${title} — ${shareUrl}`
  )}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    shareUrl
  )}`;

  const handleCopy = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-sand">
      <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-charcoal/70 mr-1">
        <Share2 className="w-3.5 h-3.5 text-gold" />
        Share Event:
      </span>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/15 text-[#128C7E] text-xs font-semibold hover:bg-[#25D366]/25 transition-colors"
      >
        <span>WhatsApp</span>
      </a>

      <a
        href={facebookHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1877F2]/10 text-[#1877F2] text-xs font-semibold hover:bg-[#1877F2]/20 transition-colors"
      >
        <span>Facebook</span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cream border border-sand text-charcoal text-xs font-semibold hover:bg-sand/60 transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-forest" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
