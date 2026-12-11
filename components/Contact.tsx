"use client";
import { useState } from "react";
import { categories } from "@/data/categories";
import { waLink } from "@/data/site";
import Reveal from "./Reveal";

const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const field =
  "w-full rounded-xl border border-walnut/20 bg-white px-4 py-3.5 text-base outline-none transition focus:border-oak focus:ring-2 focus:ring-oak/30";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const interest = String(data.get("interest") ?? "");
    const message = String(data.get("message") ?? "");
    const text = `Hello Rajshree Furniture,\nName: ${name}\nPhone: ${phone}\nInterested in: ${interest}\n${message}`;

    if (!formspreeId) {
      // No email service configured: send the enquiry via WhatsApp instead.
      window.open(waLink(text), "_blank", "noopener,noreferrer");
      setStatus("sent");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="eyebrow">Enquiry</p>
          <h2 className="h2 mt-4">Tell us what you are looking for</h2>
          <p className="mt-5 max-w-md text-walnut-soft">
            Share a few details and we will get back to you with designs, availability and prices. For a quicker reply, message us on WhatsApp.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-cream-deep p-6 sm:p-8">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Your name</label>
              <input id="name" name="name" required autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">Phone number</label>
              <input id="phone" name="phone" type="tel" required inputMode="tel" autoComplete="tel" className={field} />
            </div>
            <div>
              <label htmlFor="interest" className="mb-1.5 block text-sm font-medium">I am interested in</label>
              <select id="interest" name="interest" className={field} defaultValue={categories[0].name}>
                {categories.map((c) => (
                  <option key={c.name}>{c.name}</option>
                ))}
                <option>Something else</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
              <textarea id="message" name="message" rows={4} className={field} />
            </div>
            <button type="submit" disabled={status === "sending"} className="btn btn-dark w-full disabled:opacity-60">
              {status === "sending" ? "Sending…" : formspreeId ? "Send enquiry" : "Send enquiry on WhatsApp"}
            </button>
            <p role="status" aria-live="polite" className="min-h-[1.25rem] text-sm">
              {status === "sent" && (formspreeId ? "Thank you! We will contact you soon." : "WhatsApp opened with your enquiry. Press send there to reach us.")}
              {status === "error" && "Something went wrong. Please call or WhatsApp us instead."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
