"use client";

import { Icons, TEAL } from "../icons";
import { destinationCards } from "@/lib/constants";
import { useInView } from "@/lib/utils";
import Link from "next/link";

export default function Destinations() {
  const { ref, inView } = useInView();
  return (
    <section id="destinations" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Where to go</span>
            <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Popular <span style={{ color: TEAL }}>Destinations</span>
            </h2>
            <p className="text-teal-700/60 mt-3 max-w-md">Each destination personally scouted by our team. We only offer places we know intimately.</p>
          </div>
          <Link href="/destinations" className="text-teal-600 hover:text-teal-800 font-semibold text-sm flex items-center gap-1.5 transition-colors group">
            View all <span className="group-hover:translate-x-1 transition-transform inline-block"><Icons.Arrow /></span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinationCards.map((dest, i) => (
            <div key={dest.name}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="h-72 overflow-hidden relative">
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-950/20 to-transparent" />
              </div>
              <div className="absolute top-4 left-4">
                <span className="text-xs font-semibold text-white bg-teal-600/80 backdrop-blur-sm px-3 py-1 rounded-full">{dest.tag}</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-teal-300 text-xs font-medium mb-1">{dest.region}</p>
                <h3 className="text-white font-bold text-lg leading-tight mb-3" style={{ fontFamily: "var(--font-display)" }}>{dest.name}</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-teal-200/70 text-xs">{dest.days}</span>
                    <div className="text-white font-semibold text-sm mt-0.5">{dest.price}<span className="text-teal-300/60 text-xs font-normal">/person</span></div>
                  </div>
                  <span className="text-teal-300 bg-teal-800/50 rounded-full p-2 group-hover:bg-teal-600 group-hover:translate-x-0.5 transition-all duration-200"><Icons.Arrow /></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
