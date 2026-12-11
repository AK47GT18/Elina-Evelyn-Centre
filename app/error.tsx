"use client";

export default function ErrorPage() {
  return (
    <div className="fixed inset-0 z-[100] bg-forest-dark text-white flex flex-col items-center justify-center px-6 text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-gold font-semibold mb-3">
        Error 500
      </p>
      <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-4">
        Something Went Wrong
      </h1>
      <p className="text-white/75 text-base sm:text-lg max-w-md leading-relaxed">
        An unexpected server error occurred. Please try again shortly.
      </p>
    </div>
  );
}
