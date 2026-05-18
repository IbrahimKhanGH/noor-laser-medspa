const testimonials = [
  {
    quote:
      "I have been to nearly every medspa in DFW. Noor is the first that felt like a private studio rather than a clinic. The results speak for themselves.",
    author: "Aliya R.",
    meta: "Laser & Skin · 2 years",
  },
  {
    quote:
      "Honest consultations, immaculate space, and the most natural-looking work I've ever received. I drive 40 minutes for them and would drive further.",
    author: "Maya S.",
    meta: "Facial & Injectables",
  },
  {
    quote:
      "They told me what I didn't need — and that's why I trust them with what I do. Rare in this industry.",
    author: "Priya K.",
    meta: "Body Contouring",
  },
];

export function TrustSection() {
  return (
    <section id="results" className="relative bg-ivory py-28 lg:py-40">
      <div className="mx-auto max-w-shell px-6 lg:px-10">
        {/* Stats strip */}
        <div className="grid grid-cols-2 gap-y-12 border-y border-charcoal/10 py-12 sm:grid-cols-4 sm:gap-x-10 lg:py-16">
          <Stat n="100%" label="Licensed clinicians" />
          <Stat n="All" label="Skin tones welcome" />
          <Stat n="6" label="Days a week, by reservation" />
          <Stat n="5★" label="Loved on Google" />
        </div>

        {/* Testimonials */}
        <div className="mt-24">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-champagne-dark" />
            <span className="eyebrow">In Their Words</span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-10">
            {testimonials.map((t, i) => (
              <figure key={i} className="flex flex-col">
                <svg
                  className="h-8 w-8 text-champagne"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1a2 2 0 0 1-2 2H4v2h1a4 4 0 0 0 4-4V7zm12 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1a2 2 0 0 1-2 2h-1v2h1a4 4 0 0 0 4-4V7z" />
                </svg>
                <blockquote className="mt-6 font-serif text-[22px] font-light leading-snug text-charcoal">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 border-t border-charcoal/10 pt-5">
                  <div className="text-[13px] font-medium tracking-wide text-charcoal">
                    {t.author}
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-editorial text-charcoal-mute">
                    {t.meta}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-5xl font-light text-charcoal sm:text-6xl">
        {n}
      </div>
      <div className="mt-3 max-w-[180px] text-[12px] uppercase tracking-editorial text-charcoal-mute">
        {label}
      </div>
    </div>
  );
}
