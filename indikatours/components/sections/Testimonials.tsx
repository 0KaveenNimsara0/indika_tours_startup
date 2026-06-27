"use client";

import { Icons, TEAL } from "../icons";
import { testimonials } from "@/lib/constants";
import { useInView } from "@/lib/utils";

const TestimonialCard = ({ t }: { t: any }) => (
  <div className="w-80 flex-shrink-0 rounded-2xl p-7 border-2 border-teal-100 hover:border-teal-300 hover:shadow-xl transition-all duration-300 bg-white">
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
);

export default function Testimonials() {
  const { ref, inView } = useInView();
  
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Guest Stories</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "var(--font-display)" }}>
            Journeys <span style={{ color: TEAL }}>Remembered</span>
          </h2>
        </div>
        
        <div className="relative w-full flex overflow-hidden group">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex w-max animate-marquee pause-on-hover">
            <div className="flex gap-6 pr-6">
              {testimonials.map((t, i) => <TestimonialCard key={t.name + i} t={t} />)}
            </div>
            <div className="flex gap-6 pr-6" aria-hidden="true">
              {testimonials.map((t, i) => <TestimonialCard key={t.name + i + '-dup'} t={t} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
