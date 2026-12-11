"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site, waLink } from "@/data/site";
import WhatsAppIcon from "./WhatsAppIcon";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [useVideo, setUseVideo] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);

  // Poster only for reduced-motion users and slow / data-saver connections.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    const slow = !!conn && (!!conn.saveData || /(^|-)(2g|3g)$/.test(conn.effectiveType ?? ""));
    setUseVideo(!reduce && !slow);
  }, []);

  useEffect(() => {
    if (useVideo) videoRef.current?.play().catch(() => setPlaying(false));
  }, [useVideo]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden bg-walnut text-white">
      {/* Poster is always present, so there is never a blank frame */}
      <Image
        src="/images/hero-poster.jpg"
        alt="A bright living room furnished with a cream sofa, oak coffee table and rattan accent chair"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {useVideo && (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster.jpg"
          aria-hidden="true"
          onPlaying={() => {
            setReady(true);
            setPlaying(true);
          }}
        >
          <source src="/videos/hero.webm" type="video/webm" />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      )}

      {/* Overlays keep text readable over the bright video */}
      <div className="absolute inset-0 bg-gradient-to-t from-walnut/80 via-walnut/15 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-walnut/50 via-walnut/5 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-walnut/45 to-transparent" />

      <div className="wrap relative z-10 pb-24 pt-40 [text-shadow:0_1px_20px_rgba(42,29,20,0.45)] sm:pb-28">
        <p className="eyebrow animate-rise !text-[#E8C9A0]" style={{ animationDelay: "0.1s" }}>
          Sirsi Road · Panchyawala · Jaipur
        </p>
        <h1
          className="mt-5 max-w-4xl animate-rise font-display text-[2.9rem] font-semibold leading-[1.02] sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "0.25s" }}
        >
          Furniture crafted
          <br />
          for the way <em className="font-medium italic text-[#F0D3AA]">you live.</em>
        </h1>
        <p className="mt-6 max-w-xl animate-rise text-base text-white/85 sm:text-lg" style={{ animationDelay: "0.45s" }}>
          Sofas, beds, dining sets, wardrobes and made-to-measure pieces, all on display at our Jaipur showroom.
        </p>
        <div className="mt-9 flex animate-rise flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.65s" }}>
          <a href="#collection" className="btn btn-light">
            Explore Collection
          </a>
          <a
            href={waLink("Hello Rajshree Furniture, I would like to visit your showroom.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <WhatsAppIcon /> Visit Showroom / WhatsApp Us
          </a>
        </div>
        <p className="mt-6 animate-rise text-xs text-white/70" style={{ animationDelay: "0.8s" }}>
          Open daily {site.hours.label}
        </p>
      </div>

      {/* Scroll indicator */}
      <a href="#collection" aria-label="Scroll to collection" className="absolute bottom-28 right-6 z-10 hidden flex-col items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/80 md:flex lg:right-10">
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/25">
          <span className="absolute inset-0 animate-scrollline bg-white" />
        </span>
      </a>

      {useVideo && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute bottom-6 left-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-black/20 text-white backdrop-blur transition hover:bg-white hover:text-walnut sm:left-8 lg:left-12"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
          )}
        </button>
      )}
    </section>
  );
}
