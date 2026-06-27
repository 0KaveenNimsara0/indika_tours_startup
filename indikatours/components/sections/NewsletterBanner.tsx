"use client";

import { CORAL, CORAL_DARK } from "../icons";
import { useInView } from "@/lib/utils";

export default function NewsletterBanner() {
  const { ref, inView } = useInView();
  return (
    <section className="relative py-20 px-6 overflow-hidden" style={{ backgroundColor: "#0A4F4F" }}>
      <svg className="absolute top-0 left-0 w-full opacity-10" viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
        <path d="M0 60C240 100 480 20 720 60C960 100 1200 20 1440 60V120H0V60Z" fill="#A8DADC"/>
      </svg>
      <svg className="absolute bottom-0 left-0 w-full opacity-10" style={{ transform: "scaleY(-1)" }} viewBox="0 0 1440 120" fill="none" preserveAspectRatio="none">
        <path d="M0 60C240 100 480 20 720 60C960 100 1200 20 1440 60V120H0V60Z" fill="#A8DADC"/>
      </svg>
      <div ref={ref} className={`relative z-10 max-w-2xl mx-auto text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <span className="text-teal-300 text-xs font-bold tracking-widest uppercase">Travel Inspiration</span>
        <h2 className="font-bold text-3xl md:text-4xl text-white mt-2 mb-4" style={{ fontFamily: "var(--font-display)" }}>
          Sri Lanka Stories, Straight to Your Inbox
        </h2>
        <p className="text-teal-200/70 mb-8">Monthly trip ideas, insider tips, and early-bird offers. No spam — only the good stuff.</p>
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input type="email" placeholder="your@email.com" className="flex-1 px-5 py-3.5 rounded-full text-sm text-teal-900 outline-none bg-white" />
          <button className="text-white font-semibold px-7 py-3.5 rounded-full text-sm whitespace-nowrap transition-all hover:scale-105" style={{ backgroundColor: CORAL }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>Subscribe Free</button>
        </div>
        <p className="text-teal-400/50 text-xs mt-4">Join 3,800+ travellers. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
