"use client";

export default function GlobalError() {
  return (
    <html lang="en">
      <body className="m-0 bg-[#0B1B15] text-white min-h-screen flex flex-col items-center justify-center px-6 text-center font-sans">
        <p className="text-xs uppercase tracking-[0.25em] text-[#C69C53] font-semibold mb-3">
          Error 500
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-4">
          Application Error
        </h1>
        <p className="text-white/75 text-base sm:text-lg max-w-md leading-relaxed">
          A critical error occurred. Please refresh the page or try again later.
        </p>
      </body>
    </html>
  );
}
