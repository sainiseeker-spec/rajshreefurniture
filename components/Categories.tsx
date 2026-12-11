import { categories } from "@/data/categories";
import { waLink } from "@/data/site";
import PhotoBox from "./PhotoBox";
import Reveal from "./Reveal";

export default function Categories() {
  return (
    <section id="collection" className="py-20 sm:py-28">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">The Collection</p>
          <h2 className="h2 mt-4">Find the right piece for every room</h2>
          <p className="mt-5 text-walnut-soft">
            Browse our main ranges, then visit the showroom to see, touch and try the furniture in person.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={(i % 3) * 90}>
                <a
                  href={waLink(`Hello Rajshree Furniture, I am interested in ${c.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden rounded-2xl"
                >
                  <PhotoBox src={c.image} alt={c.name} icon={c.icon} tone={i} className="aspect-[4/5] sm:aspect-[5/6]" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-walnut/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                    <div>
                      <h3 className="font-display text-3xl font-semibold">{c.name}</h3>
                      <p className="mt-1 text-sm text-white/80">{c.blurb}</p>
                    </div>
                    <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 transition group-hover:bg-white group-hover:text-walnut">
                      →
                    </span>
                  </div>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
