import Image from "next/image";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden bg-ivory">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Warm cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/55 via-ivory/25 to-ivory/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory/75 via-ivory/20 to-transparent" />
        <div className="absolute inset-0 grain opacity-30" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-shell flex-col px-6 pt-32 pb-14 lg:px-10 lg:pt-40 lg:pb-20">
        <div className="flex flex-1 flex-col justify-center">
          <div className="max-w-3xl animate-fade-up">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-champagne-dark" />
              <span className="eyebrow text-charcoal-soft">
                Est. Richardson, Texas
              </span>
            </div>

            <h1 className="mt-8 font-serif text-[44px] font-light leading-[1.02] tracking-[-0.01em] text-charcoal sm:text-[64px] lg:text-[88px]">
              Advanced aesthetics,
              <br />
              <span className="italic text-champagne-deep">a quietly</span> luxurious
              <br className="hidden sm:block" /> experience.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-charcoal-soft sm:text-[17px]">
              Boutique laser, skin and body treatments — delivered with precision,
              warmth, and an unhurried attention to detail in the heart of
              Richardson.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a href="#book" className="btn-primary">
                Book a Consultation
                <Arrow />
              </a>
              <a href="#treatments" className="btn-ghost">
                Explore Treatments
              </a>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div className="animate-fade-up-slow">
          <div className="hairline mb-6 bg-charcoal/15" />
          <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:gap-x-10">
            <Trust label="Studio" value="Boutique" sub="Private appointments" />
            <Trust label="Care" value="Clinician-Led" sub="Licensed estheticians" />
            <Trust label="Devices" value="FDA-Cleared" sub="Industry-leading" />
            <Trust label="Location" value="Richardson" sub="Central Expressway" />
          </div>
        </div>
      </div>

      {/* Decorative side label */}
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 lg:block">
        <span className="eyebrow text-charcoal/40">N · 001 — Light, refined</span>
      </div>
    </section>
  );
}

function Trust({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div>
      <div className="eyebrow">{label}</div>
      <div className="mt-2 font-serif text-2xl font-light text-charcoal">{value}</div>
      <div className="mt-1 text-[12px] text-charcoal-mute">{sub}</div>
    </div>
  );
}

function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
      <path d="M1 5h12m0 0L9 1m4 4L9 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
