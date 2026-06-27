"use client";

import { TEAL, SAND } from "../icons";
import { galleryImages } from "@/lib/constants";
import { useInView } from "@/lib/utils";

export default function Gallery() {
  const { ref, inView } = useInView(0.1);
  const spans = ["col-span-1 row-span-2", "col-span-1 row-span-1", "col-span-1 row-span-1", "col-span-1 row-span-1", "col-span-1 row-span-1", "col-span-1 row-span-2"];
  return (
    <section className="py-24 px-6" style={{ backgroundColor: SAND }}>
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">From the Field</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "var(--font-display)" }}>
            Sri Lanka in <span style={{ color: TEAL }}>Every Frame</span>
          </h2>
        </div>
        <div className="grid grid-cols-3 grid-rows-2 gap-3 h-[420px] md:h-[560px]">
          {galleryImages.map((img, i) => (
            <div key={i} className={`${spans[i]} relative overflow-hidden rounded-xl group cursor-pointer transition-all duration-700 ${inView ? "opacity-100 scale-100" : "opacity-0 scale-95"}`} style={{ transitionDelay: `${i * 80}ms` }}>
              <img src={img.src} alt={img.caption} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-teal-950/0 group-hover:bg-teal-950/50 transition-colors duration-300 flex items-end">
                <p className="text-white font-semibold text-sm px-4 pb-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
