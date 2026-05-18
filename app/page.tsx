import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { Services } from "@/components/Services";
import { TrustSection } from "@/components/Trust";
import { Booking } from "@/components/Booking";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Marquee />
      <Philosophy />
      <Services />
      <TrustSection />
      <Booking />
      <Footer />
    </main>
  );
}

function Marquee() {
  const items = [
    "Boutique Studio",
    "Licensed Clinicians",
    "FDA-Cleared Lasers",
    "Richardson, TX",
    "Open Mon — Sat",
    "All Skin Tones Welcome",
  ];
  return (
    <div className="overflow-hidden border-y border-charcoal/10 bg-ivory py-5">
      <div className="flex animate-shimmer items-center justify-around gap-12 whitespace-nowrap px-6">
        {items.concat(items).map((it, i) => (
          <span
            key={i}
            className="flex items-center gap-12 text-[11px] uppercase tracking-editorial text-charcoal-mute"
          >
            {it}
            <span className="h-1 w-1 rounded-full bg-champagne" />
          </span>
        ))}
      </div>
    </div>
  );
}
