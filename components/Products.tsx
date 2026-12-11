"use client";
import { useState } from "react";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { waLink } from "@/data/site";
import PhotoBox from "./PhotoBox";
import Reveal from "./Reveal";

export default function Products() {
  const [filter, setFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const LIMIT = 8;
  const names = ["All", ...categories.map((c) => c.name)].filter(
    (n) => n === "All" || products.some((p) => p.category === n)
  );
  const filtered = filter === "All" ? products : products.filter((p) => p.category === filter);
  const collapsed = filter === "All" && !showAll && filtered.length > LIMIT;
  const shown = collapsed ? filtered.slice(0, LIMIT) : filtered;

  return (
    <section id="bestsellers" className="bg-cream-deep py-20 sm:py-28">
      <div className="wrap">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Products</p>
            <h2 className="h2 mt-4">Featured furniture</h2>
          </div>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0" role="group" aria-label="Filter products">
            {names.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setFilter(n)}
                aria-pressed={filter === n}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  filter === n ? "border-walnut bg-walnut text-cream" : "border-walnut/25 hover:border-walnut"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-4">
          {shown.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={(i % 4) * 80}>
                <article className="group">
                  <div className="relative overflow-hidden rounded-2xl">
                    <PhotoBox
                      src={p.image}
                      alt={p.name}
                      icon={p.icon}
                      tone={i + 1}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="aspect-[4/5]"
                    />
                    {p.tag && (
                      <span className="absolute left-3 top-3 rounded-full bg-cream px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-clay">
                        {p.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-clay">{p.category}</p>
                  <h3 className="mt-1 font-display text-xl font-semibold leading-tight sm:text-2xl">{p.name}</h3>
                  <p className="mt-1 text-sm text-walnut-soft">{p.description}</p>
                  <a
                    href={waLink(`Hello Rajshree Furniture, please share details and price of: ${p.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-sm font-semibold underline decoration-oak decoration-2 underline-offset-4 hover:text-clay"
                  >
                    Enquire for price →
                  </a>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        {collapsed && (
          <div className="mt-12 text-center">
            <button type="button" onClick={() => setShowAll(true)} className="btn btn-outline">
              View all {filtered.length} products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
