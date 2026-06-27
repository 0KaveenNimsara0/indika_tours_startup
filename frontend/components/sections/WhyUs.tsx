"use client";

import { Icons, TEAL } from "../icons";
import { useInView } from "@/lib/utils";

export default function WhyUs() {
  const { ref, inView } = useInView();
  const pillars = [
    { icon: <Icons.Globe />, title: "Born-Local Knowledge", desc: "Our guides are Sri Lankan through and through — they know which village bakery opens at 5am and which jungle road gets the best leopard light." },
    { icon: <Icons.Heart />, title: "Tailored Every Time", desc: "No two itineraries are the same. Your preferences, pace, and budget shape everything. We don't do off-the-shelf." },
    { icon: <Icons.Shield />, title: "Fully Insured & Licensed", desc: "Sri Lanka Tourism Authority licensed since 2006. Full travel insurance partnerships. You're covered." },
    { icon: <Icons.Clock />, title: "24/7 While You Travel", desc: "A real person — not a chatbot — reachable on WhatsApp for the entire duration of your trip. Something comes up, we handle it." },
  ];
  return (
    <section id="about" className="py-24 px-6" style={{ backgroundColor: TEAL }}>
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-300 text-xs font-bold tracking-widest uppercase">Why Indika Tours</span>
          <h2 className="font-bold text-4xl md:text-5xl text-white mt-2" style={{ fontFamily: "var(--font-display)" }}>
            Travel with <span className="text-teal-300">Confidence</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <div key={p.title}
              className={`bg-teal-800/40 backdrop-blur-sm rounded-2xl p-7 border border-teal-600/30 hover:bg-teal-700/40 hover:-translate-y-1 transition-all duration-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="text-teal-300 mb-5">{p.icon}</div>
              <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: "var(--font-display)" }}>{p.title}</h3>
              <p className="text-teal-200/70 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
