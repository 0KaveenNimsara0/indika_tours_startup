"use client";

import { Icons, CORAL, CORAL_DARK, TEAL } from "../icons";

export default function BookingBar() {
  return (
    <section className="relative z-20 -mt-10 mx-auto max-w-5xl px-6">
      <div className="rounded-2xl shadow-2xl p-6 md:p-8" style={{ backgroundColor: TEAL }}>
        <p className="text-teal-200 text-xs font-bold tracking-widest uppercase mb-5">Start Planning Your Journey</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          {[
            { icon: <Icons.MapPin />, label: "Destination", type: "select" as const, options: ["Island-Wide Grand Tour", "Cultural Triangle", "Southern Coast", "Hill Country", "Custom Itinerary"] },
            { icon: <Icons.Calendar />, label: "Travel Date", type: "date" as const },
            { icon: <Icons.Users />, label: "Travellers", type: "select" as const, options: ["Solo Traveller", "2 People", "Small Group (3–6)", "Family (with kids)", "Large Group (7+)"] },
          ].map(field => (
            <div key={field.label} className="flex items-center gap-3 bg-teal-800/50 rounded-xl px-4 py-3.5 border border-teal-600/40 hover:border-teal-400/60 transition-colors">
              <span className="text-teal-300 flex-shrink-0">{field.icon}</span>
              <div className="flex-1 min-w-0">
                <label className="text-teal-300 text-xs font-semibold block mb-0.5">{field.label}</label>
                {field.type === "select"
                  ? <select className="bg-transparent text-white text-sm font-medium outline-none w-full cursor-pointer">{field.options?.map(o => <option key={o} className="text-teal-900">{o}</option>)}</select>
                  : <input type="date" className="bg-transparent text-white text-sm font-medium outline-none w-full cursor-pointer" />}
              </div>
            </div>
          ))}
        </div>
        <button className="w-full md:w-auto font-bold text-white px-10 py-3.5 rounded-xl text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg" style={{ backgroundColor: CORAL }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
          Check Availability →
        </button>
      </div>
    </section>
  );
}
