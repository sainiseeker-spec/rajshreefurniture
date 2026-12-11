import { testimonials } from "@/data/testimonials";
import Reveal from "./Reveal";

export default function Testimonials() {
  const isProd = process.env.NODE_ENV === "production";
  const real = testimonials.filter((t) => !t.placeholder);
  // Placeholder reviews are only shown while developing, never on the live site.
  const list = isProd ? real : testimonials;
  if (list.length === 0) return null;

  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="wrap">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Happy Customers</p>
          <h2 className="h2 mt-4">What our customers say</h2>
        </Reveal>
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {list.map((t, i) => (
            <li key={`${t.name}-${i}`}>
              <Reveal delay={i * 100} className="h-full">
                <figure className="relative h-full rounded-2xl bg-cream-deep p-8">
                  {t.placeholder && (
                    <span className="absolute right-4 top-4 rounded bg-clay px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                      Sample, dev only
                    </span>
                  )}
                  <span aria-hidden="true" className="font-display text-6xl leading-none text-oak">“</span>
                  <blockquote className="-mt-2 text-walnut-soft">{t.text}</blockquote>
                  <figcaption className="mt-6 text-sm font-semibold">
                    {t.name}
                    {t.place && <span className="font-normal text-walnut-soft"> · {t.place}</span>}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
