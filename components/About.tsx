import { site } from "@/data/site";
import PhotoBox from "./PhotoBox";
import Reveal from "./Reveal";
import type { IconKind } from "@/data/categories";

// Add real showroom photos: set `src` to e.g. "/images/gallery/showroom-1.jpg"
const gallery: { alt: string; icon: IconKind; src?: string; span: string }[] = [
  { alt: "Showroom entrance", icon: "sofa", span: "col-span-2 row-span-2" },
  { alt: "Sofa display area", icon: "sofa", span: "" },
  { alt: "Bedroom display", icon: "bed", span: "" },
  { alt: "Dining display", icon: "dining", span: "" },
  { alt: "Wardrobe display", icon: "wardrobe", span: "" },
  { alt: "Office furniture display", icon: "office", span: "" },
];

export default function About() {
  return (
    <section id="showroom" className="bg-walnut py-20 text-cream sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="eyebrow !text-[#E8C9A0]">Our Showroom</p>
          <h2 className="h2 mt-4">See it, touch it, sit on it</h2>
          {site.about.map((p) => (
            <p key={p} className="mt-5 leading-relaxed text-cream/80">
              {p}
            </p>
          ))}
          <a href="#visit" className="btn btn-light mt-8">
            Plan your visit
          </a>
        </Reveal>

        <Reveal delay={120}>
          <div className="grid auto-rows-[110px] grid-cols-3 gap-3 sm:auto-rows-[150px]">
            {gallery.map((g, i) => (
              <div key={g.alt} className={`group overflow-hidden rounded-xl ${g.span}`}>
                <PhotoBox src={g.src} alt={g.alt} icon={g.icon} tone={i} sizes="(min-width: 1024px) 40vw, 90vw" className="h-full w-full" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
