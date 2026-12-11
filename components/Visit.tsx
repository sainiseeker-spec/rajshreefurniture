import { directionsLink, mapEmbedSrc, site, waLink } from "@/data/site";
import WhatsAppIcon from "./WhatsAppIcon";
import Reveal from "./Reveal";

export default function Visit() {
  return (
    <section id="visit" className="bg-cream-deep py-20 sm:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Reveal>
          <p className="eyebrow">Visit Us</p>
          <h2 className="h2 mt-4">Come to the showroom</h2>

          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">Address</dt>
              <dd className="mt-1 text-lg">
                {site.name}
                <br />
                {site.address.line}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">Opening hours</dt>
              <dd className="mt-1 text-lg">{site.hours.label}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-clay">Phone / WhatsApp</dt>
              <dd className="mt-1 text-lg">
                <a href={`tel:${site.phoneTel}`} className="underline decoration-oak underline-offset-4">
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={`tel:${site.phoneTel}`} className="btn btn-dark">
              Call now
            </a>
            <a href={waLink("Hello Rajshree Furniture, I would like to visit your showroom.")} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <WhatsAppIcon /> WhatsApp
            </a>
            <a href={directionsLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              Get directions
            </a>
            <a href={site.mapShareLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              View on Google Maps
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="overflow-hidden rounded-2xl border border-walnut/10 shadow-sm">
            <iframe
              title={`Map showing ${site.name}, ${site.address.line}`}
              src={mapEmbedSrc}
              className="h-[360px] w-full sm:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
