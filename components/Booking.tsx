import Image from "next/image";

export function Booking() {
  return (
    <section id="book" className="relative overflow-hidden bg-charcoal text-ivory-50">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=2200&q=80"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/70 to-charcoal" />
      </div>

      <div className="relative mx-auto max-w-shell px-6 py-28 lg:px-10 lg:py-40">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-champagne" />
              <span className="eyebrow text-champagne-light">Begin Your Visit</span>
            </div>
            <h2 className="mt-8 font-serif text-[44px] font-light leading-[1.05] tracking-[-0.01em] sm:text-[64px] lg:text-[76px]">
              A consultation,
              <br />
              <span className="italic text-champagne-light">
                tailored to you
              </span>
              .
            </h2>
            <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-ivory-100/75">
              Reserve a complimentary 30-minute consultation. We&rsquo;ll review
              your goals, walk you through our studio, and design a path forward
              — no pressure, no scripts.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ivory-50 px-7 py-3.5 text-[13px] font-medium tracking-wide text-charcoal transition-all duration-500 hover:bg-champagne-light hover:text-charcoal active:scale-[0.98]"
              >
                Book Online
                <Arrow />
              </a>
              <a
                href="tel:+14698573030"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory-50/30 px-7 py-3.5 text-[13px] font-medium tracking-wide text-ivory-50 transition-all hover:bg-ivory-50/10"
              >
                Call (469) 857-3030
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-10">
            <div className="space-y-10 border-l border-ivory-50/15 pl-8">
              <Info
                label="Visit"
                value={
                  <>
                    777 S Central Expy · Suite 1-Z
                    <br />
                    Central Exchange Office Park
                    <br />
                    Richardson, TX 75080
                  </>
                }
              />
              <Info
                label="Hours"
                value={
                  <>
                    Mon – Thu · 9:00 – 19:00
                    <br />
                    Fri – Sat · 9:00 – 17:00
                    <br />
                    Sunday · Closed
                  </>
                }
              />
              <Info
                label="Contact"
                value={
                  <>
                    hello@noorlasermedspa.com
                    <br />
                    (469) 857-3030
                  </>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-editorial text-champagne-light">
        {label}
      </div>
      <div className="mt-3 font-serif text-xl font-light leading-relaxed text-ivory-50">
        {value}
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
      <path
        d="M1 5h12m0 0L9 1m4 4L9 9"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
