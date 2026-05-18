import Image from "next/image";

const services = [
  {
    n: "I",
    title: "Laser Hair Removal",
    sub: "Face · Body · All Skin Tones",
    copy:
      "Precision laser treatments calibrated to your skin — long-lasting, comfortable hair reduction across every area, from upper lip to full body.",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=80",
  },
  {
    n: "II",
    title: "Signature Facials",
    sub: "Hydration · Clarity · Anti-Aging",
    copy:
      "Bespoke facial protocols designed in collaboration with your skin — restoring tone, texture and luminosity treatment by treatment.",
    img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1400&q=80",
  },
  {
    n: "III",
    title: "Microdermabrasion",
    sub: "Resurfacing · Renewal · Glow",
    copy:
      "Gentle, mechanical resurfacing that lifts dullness, refines texture, and reveals brighter, softer skin — with zero downtime.",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1400&q=80",
  },
];

export function Services() {
  return (
    <section id="treatments" className="relative bg-ivory-200 py-28 lg:py-40">
      <div className="mx-auto max-w-shell px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-champagne-dark" />
              <span className="eyebrow">The Treatment Menu</span>
            </div>
            <h2 className="mt-6 font-serif text-[40px] font-light leading-[1.05] tracking-[-0.01em] text-charcoal sm:text-[56px]">
              Three disciplines,
              <br />
              <span className="italic">quietly</span> considered.
            </h2>
          </div>
          <a href="#book" className="btn-ghost shrink-0">
            Book a Consultation
            <Arrow />
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-y-16 lg:mt-24 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-0">
          {services.map((s, i) => (
            <article
              key={s.title}
              className={`group ${i === 1 ? "lg:translate-y-16" : ""}`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-charcoal/55 via-charcoal/0 to-transparent" />
                <div className="absolute left-6 top-6 text-[11px] tracking-editorial text-ivory-50/85">
                  {s.n}
                </div>
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                  <div>
                    <div className="font-serif text-3xl font-light text-ivory-50">
                      {s.title}
                    </div>
                    <div className="mt-2 text-[11px] uppercase tracking-editorial text-ivory-50/80">
                      {s.sub}
                    </div>
                  </div>
                  <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-ivory-50/40 text-ivory-50 transition-all duration-500 group-hover:bg-ivory-50 group-hover:text-charcoal sm:flex">
                    <Arrow />
                  </div>
                </div>
              </div>
              <p className="mt-6 max-w-md text-[14px] leading-relaxed text-charcoal-soft">
                {s.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
      <path d="M1 5h12m0 0L9 1m4 4L9 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
