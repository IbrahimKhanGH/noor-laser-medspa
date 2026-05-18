import Image from "next/image";

export function Philosophy() {
  return (
    <section id="philosophy" className="relative bg-ivory py-28 lg:py-40">
      <div className="mx-auto max-w-shell px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Left — Editorial mark */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-champagne-dark" />
              <span className="eyebrow">Our Philosophy</span>
            </div>

            <h2 className="mt-8 font-serif text-[40px] font-light leading-[1.05] tracking-[-0.01em] text-charcoal sm:text-[52px]">
              A quieter approach
              <br />
              to <span className="italic text-champagne-dark">visible</span> results.
            </h2>

            <p className="mt-8 max-w-md text-[15px] leading-relaxed text-charcoal-soft">
              We believe aesthetic care should feel as considered as the results it
              delivers. Every visit at Noor begins with a conversation — never a
              checklist — and ends with a treatment plan built around your skin,
              your pace, and your goals.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <Pillar
                num="01"
                title="Clinician-led"
                copy="Every protocol is overseen by licensed medical professionals."
              />
              <Pillar
                num="02"
                title="Boutique scale"
                copy="Limited appointments, full attention, no rushed rooms."
              />
              <Pillar
                num="03"
                title="Modern technology"
                copy="Industry-leading, FDA-cleared devices — only."
              />
              <Pillar
                num="04"
                title="Honest care"
                copy="Treatments we'd recommend to family. Nothing more."
              />
            </div>
          </div>

          {/* Right — Image */}
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
              <Image
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1600&q=80"
                alt="A calm treatment room at Noor Laser Medspa"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-6 hidden w-72 bg-ivory-50 p-8 shadow-[0_30px_80px_-40px_rgba(34,30,24,0.25)] lg:block">
              <div className="eyebrow text-champagne-dark">A note from Noor</div>
              <p className="mt-4 font-serif text-[22px] font-light leading-snug text-charcoal">
                &ldquo;Beauty, unhurried.&rdquo;
              </p>
              <div className="mt-5 text-[11px] uppercase tracking-editorial text-charcoal-mute">
                Founder & Lead Aesthetician
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillar({ num, title, copy }: { num: string; title: string; copy: string }) {
  return (
    <div>
      <div className="text-[11px] tracking-editorial text-champagne-dark">{num}</div>
      <div className="mt-3 font-serif text-xl font-light text-charcoal">{title}</div>
      <p className="mt-2 text-[13px] leading-relaxed text-charcoal-mute">{copy}</p>
    </div>
  );
}
