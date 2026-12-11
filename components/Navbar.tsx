"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "#collection", label: "Collection" },
  { href: "#bestsellers", label: "Bestsellers" },
  { href: "#why-us", label: "Why Us" },
  { href: "#showroom", label: "Showroom" },
  { href: "#visit", label: "Visit" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        solid ? "bg-cream/85 text-walnut shadow-sm backdrop-blur-md" : "bg-transparent text-white"
      }`}
    >
      <nav className="wrap flex h-[68px] items-center justify-between" aria-label="Main">
        <a href="#top" className="flex items-center gap-3" aria-label={`${site.name} home`}>
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full border font-display text-sm font-bold tracking-wide transition ${
              solid ? "border-walnut bg-walnut text-cream" : "border-white/80 text-white"
            }`}
          >
            {site.short}
          </span>
          <span className="font-display text-xl font-semibold uppercase leading-none tracking-[0.12em] sm:text-2xl">
            Rajshree
            <span className="block text-[10px] font-medium tracking-[0.42em] opacity-80">Furniture</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition hover:after:scale-x-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phoneTel}`}
            className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition sm:inline-flex ${
              solid ? "bg-walnut text-cream hover:bg-clay" : "bg-cream text-walnut hover:bg-white"
            }`}
          >
            Call {site.phoneDisplay}
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-6">
              <span className={`absolute left-0 h-0.5 w-6 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-6 bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-6 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden bg-cream text-walnut transition-[grid-template-rows] duration-300 lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <ul className="min-h-0 overflow-hidden">
          {links.map((l) => (
            <li key={l.href} className="border-t border-walnut/10">
              <a href={l.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="block px-6 py-4 font-display text-2xl">
                {l.label}
              </a>
            </li>
          ))}
          <li className="border-t border-walnut/10 p-5">
            <a href={`tel:${site.phoneTel}`} tabIndex={open ? 0 : -1} className="btn btn-dark w-full">
              Call {site.phoneDisplay}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
