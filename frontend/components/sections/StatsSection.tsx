"use client";

import { TEAL, SAND } from "../icons";
import { useInView, useCountUp } from "@/lib/utils";

function StatsCounter({ target, suffix, label, sublabel, active }: { target: number; suffix: string; label: string; sublabel: string; active: boolean }) {
  const count = useCountUp(target, 1800, active);
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold mb-1 tabular-nums" style={{ fontFamily: "var(--font-display)", color: TEAL }}>
        {count}{suffix}
      </div>
      <div className="text-teal-900 font-semibold text-sm">{label}</div>
      <div className="text-teal-700/50 text-xs mt-0.5">{sublabel}</div>
    </div>
  );
}

export default function StatsSection() {
  const { ref, inView } = useInView(0.3);
  return (
    <div ref={ref} className="py-16 px-6" style={{ backgroundColor: SAND }}>
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        <StatsCounter target={1200} suffix="+" label="Journeys Crafted" sublabel="since 2006" active={inView} />
        <StatsCounter target={98} suffix="%" label="Happy Travellers" sublabel="repeat & referral" active={inView} />
        <StatsCounter target={18} suffix=" yrs" label="On the Ground" sublabel="local expertise" active={inView} />
        <StatsCounter target={47} suffix="" label="Destinations" sublabel="across Sri Lanka" active={inView} />
      </div>
    </div>
  );
}
