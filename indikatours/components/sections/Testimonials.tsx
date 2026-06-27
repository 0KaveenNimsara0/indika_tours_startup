"use client";

import { useState } from "react";
import { Icons, TEAL } from "../icons";
import { testimonials } from "@/lib/constants";
import { useInView } from "@/lib/utils";

export default function Testimonials() {
  const { ref, inView } = useInView();
  const [active, setActive] = useState(0);
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Guest Stories</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "var(--font-display)" }}>
            Journeys <span style={{ color: TEAL }}>Remembered</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <div key={t.name}
              className={`rounded-2xl p-7 border-2 transition-all duration-500 cursor-pointer ${i === active ? "border-teal-500 shadow-xl" : "border-teal-100 hover:border-teal-200"} ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 80}ms` }}
              onClick={() => setActive(i)}>
              <div className="flex gap-0.5 text-yellow-400 mb-4">{[1,2,3,4,5].map(s => <Icons.Star key={s} />)}</div>
              <p className="text-teal-800 text-sm leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3 border-t border-teal-100 pt-4">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: TEAL }}>{t.avatar}</div>
                <div>
                  <p className="text-teal-950 font-semibold text-sm">{t.name}</p>
                  <p className="text-teal-600/60 text-xs">{t.origin}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
