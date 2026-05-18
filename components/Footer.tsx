import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer id="visit" className="bg-ivory pb-10 pt-20">
      <div className="mx-auto max-w-shell px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-12 border-b border-charcoal/10 pb-16 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-charcoal-soft">
              A boutique aesthetic studio in Richardson, Texas — built on
              clinician-led care, considered design, and quietly remarkable
              results.
            </p>
            <div className="mt-8 flex gap-4">
              <Social label="Instagram" />
              <Social label="TikTok" />
              <Social label="Google" />
            </div>
          </div>

          <Column
            title="Treatments"
            items={[
              "Laser Hair Removal",
              "Signature Facials",
              "Microdermabrasion",
              "Gift Cards",
            ]}
          />
          <Column
            title="Studio"
            items={["Philosophy", "Clinicians", "Results", "Reviews"]}
          />
          <Column
            title="Visit"
            items={[
              "777 S Central Expy",
              "Suite 1-Z, Richardson, TX",
              "(469) 857-3030",
              "hello@noorlasermedspa.com",
            ]}
          />
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[11px] uppercase tracking-editorial text-charcoal-mute sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Noor Laser Medspa · Richardson, TX</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-charcoal">Privacy</a>
            <a href="#" className="hover:text-charcoal">Accessibility</a>
            <a href="#" className="hover:text-charcoal">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Column({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="lg:col-span-2">
      <div className="text-[11px] uppercase tracking-editorial text-champagne-dark">
        {title}
      </div>
      <ul className="mt-5 space-y-3">
        {items.map((it) => (
          <li key={it}>
            <a
              href="#"
              className="text-[13px] text-charcoal-soft transition-colors hover:text-charcoal"
            >
              {it}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Social({ label }: { label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 text-[11px] uppercase tracking-editorial text-charcoal-mute transition-all duration-500 hover:border-charcoal hover:bg-charcoal hover:text-ivory-50"
    >
      {label[0]}
    </a>
  );
}
