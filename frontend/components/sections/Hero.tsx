"use client";

import { useState, useEffect, useCallback } from "react";
import { Icons, CORAL, CORAL_DARK } from "../icons";
import { heroSlides } from "@/lib/constants";
import Link from "next/link";

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const goTo = useCallback((idx: number) => {
    if (transitioning) return;
    setTransitioning(true);
    setCurrent(idx);
    setTimeout(() => setTransitioning(false), 900);
  }, [transitioning]);

  useEffect(() => {
    const id = setInterval(() => goTo((current + 1) % heroSlides.length), 5500);
    return () => clearInterval(id);
  }, [current, goTo]);

  const slide = heroSlides[current];

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {heroSlides.map((s, i) => (
        <div key={i} className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{ backgroundImage: `url('${s.image}')`, opacity: i === current ? 1 : 0, animation: i === current ? "kenBurns 6s ease-out forwards" : "none", zIndex: i === current ? 2 : 0 }} />
      ))}
      <div className="absolute inset-0 z-10" style={{ background: "linear-gradient(to right, rgba(10,25,25,0.88) 0%, rgba(13,60,60,0.55) 60%, rgba(10,25,25,0.3) 100%)" }} />

      <div className="relative z-20 h-full flex flex-col justify-center max-w-7xl mx-auto px-6 pt-20">
        <div className="max-w-2xl">
          <div key={current} style={{ animation: "slideUp 0.7s ease forwards" }}>
            <span className="inline-block text-teal-300 text-xs font-bold tracking-[0.2em] uppercase mb-5 border border-teal-400/30 px-4 py-1.5 rounded-full bg-teal-900/30 backdrop-blur-sm">
              {slide.region} — {slide.location}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.05] mb-6" style={{ fontFamily: "var(--font-display)" }}>
              {slide.tagline}
            </h1>
            <p className="text-teal-100/75 text-lg mb-10 leading-relaxed max-w-lg">
              Experience Sri Lanka beyond the brochure. Handcrafted journeys, local expertise, memories that outlast the tan.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="#destinations" className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-full text-sm transition-all duration-200 hover:gap-4 hover:scale-105" style={{ backgroundColor: CORAL }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
              Explore Destinations <Icons.Arrow />
            </Link>
            <Link href="#packages" className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-full text-sm border border-white/30 hover:bg-white/10 transition-all duration-200 backdrop-blur-sm">
              <Icons.Play /> View Packages
            </Link>
          </div>
        </div>

        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 z-30">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} className="rounded-full transition-all duration-300" style={{ width: "8px", height: i === current ? "32px" : "8px", backgroundColor: i === current ? "#A8DADC" : "rgba(255,255,255,0.3)" }} />
          ))}
        </div>
        <button onClick={() => goTo((current - 1 + heroSlides.length) % heroSlides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 text-white/60 hover:text-white bg-black/20 hover:bg-black/40 rounded-full p-2 transition-all"><Icons.ChevronLeft /></button>
        <button onClick={() => goTo((current + 1) % heroSlides.length)} className="absolute right-16 md:right-20 top-1/2 -translate-y-1/2 z-30 text-white/60 hover:text-white bg-black/20 hover:bg-black/40 rounded-full p-2 transition-all"><Icons.ChevronRight /></button>

        <div className="absolute bottom-20 left-6 right-6 flex gap-3 z-20">
          {heroSlides.map((s, i) => (
            <button key={i} onClick={() => goTo(i)} className={`flex-1 text-left border-t-2 pt-2 transition-all duration-300 ${i === current ? "border-teal-300" : "border-white/20 hover:border-white/50"}`}>
              <span className={`text-xs font-semibold transition-colors ${i === current ? "text-teal-200" : "text-white/40 hover:text-white/70"}`}>{s.location}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-50">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-teal-300" style={{ animation: "pulse 2s infinite" }} />
        <span className="text-teal-200 text-[10px] tracking-widest uppercase">Scroll</span>
      </div>
    </section>
  );
}
