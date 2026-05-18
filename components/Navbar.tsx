"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { label: "Treatments", href: "#treatments" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Results", href: "#results" },
  { label: "Visit", href: "#visit" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-ivory/85 backdrop-blur-xl border-b border-charcoal/5"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-shell items-center justify-between px-6 py-3 lg:px-10 lg:py-4">
        <Logo />

        <ul className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-[13px] font-medium tracking-wide text-charcoal-soft transition-colors hover:text-charcoal"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-champagne transition-all duration-500 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <a href="tel:+14698573030" className="text-[12px] tracking-wide text-charcoal-mute hover:text-charcoal">
            (469) 857-3030
          </a>
          <a href="#book" className="btn-primary">
            Book Consultation
            <Arrow />
          </a>
        </div>

        {/* Mobile trigger */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 items-center justify-center lg:hidden"
          aria-label="Menu"
        >
          <span
            className={`absolute h-px w-6 bg-charcoal transition-all duration-500 ${
              open ? "rotate-45" : "-translate-y-1.5"
            }`}
          />
          <span
            className={`absolute h-px w-6 bg-charcoal transition-all duration-500 ${
              open ? "-rotate-45" : "translate-y-1.5"
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-ivory transition-all duration-700 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col px-8 pt-28 pb-12">
          <ul className="flex flex-col gap-7">
            {links.map((l, i) => (
              <li
                key={l.href}
                style={{ transitionDelay: `${open ? i * 80 + 100 : 0}ms` }}
                className={`transition-all duration-700 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-4xl font-light text-charcoal"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-auto space-y-5">
            <div className="hairline" />
            <a
              href="#book"
              onClick={() => setOpen(false)}
              className="btn-primary w-full justify-center"
            >
              Book Consultation
              <Arrow />
            </a>
            <div className="flex items-center justify-between text-[11px] uppercase tracking-editorial text-charcoal-mute">
              <span>Richardson, TX</span>
              <a href="tel:+14698573030" className="text-charcoal">(469) 857-3030</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
      <path d="M1 5h12m0 0L9 1m4 4L9 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
