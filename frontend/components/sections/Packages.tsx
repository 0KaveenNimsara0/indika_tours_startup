"use client";

import { useState } from "react";
import { Icons, TEAL, CORAL, CORAL_DARK } from "../icons";
import { packages } from "@/lib/constants";
import { useInView } from "@/lib/utils";
import Link from "next/link";

export default function Packages() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const { ref, inView } = useInView();
  return (
    <section id="packages" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Ready-to-Go Packages</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "var(--font-display)" }}>
            Choose Your <span style={{ color: TEAL }}>Adventure</span>
          </h2>
          <p className="text-teal-700/60 mt-3">Every package is fully customisable. These are starting points, not ceilings.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <div key={pkg.name}
              className={`rounded-2xl overflow-hidden border-2 transition-all duration-500 cursor-pointer group ${expanded === i ? "border-teal-500 shadow-2xl" : "border-transparent shadow-md hover:shadow-xl hover:-translate-y-1"} ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
              onClick={() => setExpanded(expanded === i ? null : i)}>
              <div className="relative h-52 overflow-hidden">
                <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/60 to-transparent" />
                <span className="absolute top-4 right-4 text-white text-xs font-bold px-3 py-1.5 rounded-full" style={{ backgroundColor: pkg.badgeColor }}>{pkg.badge}</span>
                <div className="absolute bottom-4 left-4">
                  <div className="text-white font-bold text-2xl" style={{ fontFamily: "var(--font-display)" }}>${pkg.price.toLocaleString()}</div>
                  <div className="text-teal-200 text-xs">per person</div>
                </div>
              </div>
              <div className="p-6 bg-white">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-teal-950 text-lg leading-tight" style={{ fontFamily: "var(--font-display)" }}>{pkg.name}</h3>
                  <span className="text-teal-600 text-xs font-semibold bg-teal-50 px-2.5 py-1 rounded-full ml-2 flex-shrink-0">{pkg.days}D</span>
                </div>
                <p className="text-teal-700/70 text-sm leading-relaxed mb-4">{pkg.desc}</p>
                <div style={{ overflow: "hidden", maxHeight: expanded === i ? "300px" : "0px", opacity: expanded === i ? 1 : 0, transition: "max-height 0.4s ease, opacity 0.3s ease" }}>
                  <div className="border-t border-teal-100 pt-4 mb-4">
                    <p className="text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">What&apos;s Included</p>
                    <ul className="space-y-2">
                      {pkg.includes.map(item => (
                        <li key={item} className="flex items-center gap-2 text-sm text-teal-700">
                          <span className="text-teal-500 flex-shrink-0"><Icons.Check /></span>{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <button className="text-teal-600 text-sm font-semibold hover:text-teal-800 transition-colors">
                    {expanded === i ? "▲ Less details" : "▼ See what's included"}
                  </button>
                  <Link href="/contact" className="text-white font-semibold px-4 py-2 rounded-full text-xs transition-all hover:scale-105" style={{ backgroundColor: CORAL }} onClick={e => e.stopPropagation()} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
                    Book Now →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
