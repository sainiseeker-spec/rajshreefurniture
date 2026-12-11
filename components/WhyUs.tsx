import Reveal from "./Reveal";

const items = [
  { title: "Built to last", text: "Solid frames, quality fabrics and careful finishing, so your furniture looks good for years.", d: "M12 3l2.5 5.5L20 9.3l-4 4 1 5.7-5-2.8-5 2.8 1-5.7-4-4 5.5-.8z" },
  { title: "Made to your size", text: "Need something that fits an awkward corner? We make furniture to your measurements and style.", d: "M4 17L17 4l3 3L7 20H4zM13 8l3 3" },
  { title: "Delivery & set-up", text: "We help get your furniture home and set up, so you can start enjoying it straight away.", d: "M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" },
  { title: "Care after purchase", text: "Questions about warranty or care? Reach us on WhatsApp or call, and we will help.", d: "M12 21s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.6-7 10-7 10z" },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 sm:py-28">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Why Rajshree Furniture</p>
          <h2 className="h2 mt-4">Good furniture, honestly made</h2>
        </Reveal>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-walnut/10 bg-walnut/10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <li key={it.title} className="bg-cream">
              <Reveal delay={i * 90} className="h-full p-8">
                <svg viewBox="0 0 24 24" className="h-9 w-9 text-oak" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={it.d} />
                </svg>
                <h3 className="mt-5 font-display text-2xl font-semibold">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-walnut-soft">{it.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
