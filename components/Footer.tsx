import { site } from "@/data/site";

const quick = [
  ["#collection", "Collection"],
  ["#bestsellers", "Products"],
  ["#showroom", "Showroom"],
  ["#visit", "Visit us"],
  ["#contact", "Enquiry"],
];

export default function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="bg-walnut text-cream/80">
      <div className="wrap grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl font-semibold uppercase tracking-[0.12em] text-cream">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm">{site.tagline}.</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C9A0]">Quick links</p>
          <ul className="mt-4 space-y-2 text-sm">
            {quick.map(([href, label]) => (
              <li key={href}><a href={href} className="hover:text-white">{label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8C9A0]">Contact</p>
          <address className="mt-4 space-y-2 text-sm not-italic">
            <p>{site.address.line}</p>
            <p>{site.hours.label}</p>
            <p><a href={`tel:${site.phoneTel}`} className="hover:text-white">{site.phoneDisplay}</a></p>
          </address>
          {social.length > 0 && (
            <ul className="mt-4 flex gap-4 text-sm capitalize">
              {social.map(([name, url]) => (
                <li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">{name}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-cream/60">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
