"use client";

import { useState, useEffect } from "react";
import { Icons, TEAL, SAND, CORAL, CORAL_DARK } from "../icons";
import { experienceTabs } from "@/lib/constants";
import { useInView } from "@/lib/utils";
import Link from "next/link";

export default function ExperienceTabs() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % experienceTabs.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const { ref, inView } = useInView();
  const exp = experienceTabs[active];
  const iconMap: Record<string, React.ReactNode> = { Temple: <Icons.Temple />, Mountain: <Icons.Mountain />, Waves: <Icons.Waves />, Compass: <Icons.Compass /> };

  return (
    <section id="experiences" className="py-24 px-6" style={{ backgroundColor: SAND }}>
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Curated Experiences</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "var(--font-display)" }}>
            How Do You Like to <span style={{ color: TEAL }}>Travel?</span>
          </h2>
        </div>
        <div className="flex gap-2 md:gap-4 mb-10 overflow-x-auto pb-2 justify-center">
          {experienceTabs.map((tab, i) => (
            <button key={tab.id} onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 ${i === active ? "text-white shadow-lg scale-105" : "text-teal-700 bg-white hover:bg-teal-50 border border-teal-200"}`}
              style={i === active ? { backgroundColor: TEAL } : {}}>
              {iconMap[tab.icon]} {tab.label}
            </button>
          ))}
        </div>
        <div key={active} className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center" style={{ animation: "slideLeft 0.5s ease-out forwards" }}>
          <div>
            <h3 className="font-bold text-3xl text-teal-950 mb-4 leading-tight" style={{ fontFamily: "var(--font-display)" }}>{exp.headline}</h3>
            <p className="text-teal-800/70 leading-relaxed mb-7">{exp.desc}</p>
            <ul className="space-y-3 mb-8">
              {exp.highlights.map(h => (
                <li key={h} className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-teal-600" style={{ backgroundColor: "#CDEDF0" }}><Icons.Check /></span>
                  <span className="text-teal-800 text-sm">{h}</span>
                </li>
              ))}
            </ul>
            <div className="flex gap-6 text-sm text-teal-700 bg-white rounded-xl p-4 border border-teal-100 mb-6">
              <div><span className="font-semibold text-teal-950 block">{exp.duration}</span><span className="text-teal-600/70">Duration</span></div>
              <div className="w-px bg-teal-100" />
              <div><span className="font-semibold text-teal-950 block">{exp.groupSize}</span><span className="text-teal-600/70">Group Size</span></div>
            </div>
            <Link href="/contact" className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-full text-sm hover:scale-105 transition-transform" style={{ backgroundColor: CORAL }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
              Plan This Experience <Icons.Arrow />
            </Link>
          </div>
          <div className="relative">
            <img src={exp.image} alt={exp.headline} className="rounded-2xl object-cover w-full h-80 md:h-[460px] shadow-xl" />
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-lg border border-teal-100">
              <div className="flex gap-0.5 text-yellow-400 mb-1.5">{[1,2,3,4,5].map(i => <Icons.Star key={i} />)}</div>
              <p className="text-teal-900 font-semibold text-sm">4.9 / 5.0</p>
              <p className="text-teal-600/60 text-xs">across 1,200+ trips</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
