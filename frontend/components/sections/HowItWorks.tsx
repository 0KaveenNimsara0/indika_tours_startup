"use client";

import { Icons, TEAL } from "../icons";
import { howItWorks } from "@/lib/constants";
import { useInView } from "@/lib/utils";
import Link from "next/link";

export default function HowItWorks() {
  const { ref, inView } = useInView(0.1);
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Simple Process</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "var(--font-display)" }}>
            From Dream to <span style={{ color: TEAL }}>Departure</span>
          </h2>
          <p className="text-teal-700/60 mt-3 max-w-md mx-auto">Four steps. Zero stress. Your perfect Sri Lanka trip, built around you.</p>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-teal-200 z-0" />
          {howItWorks.map((step, i) => (
            <div key={step.num} className={`relative z-10 text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${i * 150}ms` }}>
              <div className="w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center font-bold text-2xl text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${TEAL}, #0A4F4F)`, fontFamily: "var(--font-display)" }}>
                {step.num}
              </div>
              <h3 className="font-bold text-teal-950 text-base mb-2 leading-snug">{step.title}</h3>
              <p className="text-teal-700/60 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-14">
          <Link href="/contact" className="inline-flex items-center gap-2 text-white font-bold px-10 py-4 rounded-full text-sm transition-all hover:scale-105 hover:shadow-xl" style={{ backgroundColor: TEAL }}>
            Start Planning Now <Icons.Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
