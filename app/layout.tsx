import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elina & Evelyn Centre | Event Venue in Lilongwe, Malawi",
  description:
    "Discover Elina & Evelyn Centre in Area 49, Lilongwe. Explore beautiful event spaces for weddings, kitchen parties, birthdays, corporate events and special celebrations.",
  keywords: [
    "Event venues in Lilongwe",
    "Wedding venues in Lilongwe",
    "Wedding reception venues Malawi",
    "Kitchen party venues Lilongwe",
    "Garden wedding venues Malawi",
    "Corporate event venues Lilongwe",
    "Birthday party venues Lilongwe",
    "Event halls in Malawi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal selection:bg-forest selection:text-ivory">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
