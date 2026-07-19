"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { CORAL, CORAL_DARK, TEAL, SAND } from "@/components/icons";

// ─── Utility: useInView ───────────────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Utility: useCountUp ─────────────────────────────────────────────────────
function useCountUp(target: number, duration = 1800, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, active]);
  return count;
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const ArrowIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);
const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);
const QuoteIcon = () => (
  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
  </svg>
);
const StarIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────
const timeline = [
  {
    year: "2006",
    title: "Where It All Started",
    desc: "Indika Perera, a former hotel manager from Kandy, left his job to show travellers the Sri Lanka that never makes it into guidebooks. He started with one vehicle, one driver (himself), and a deep knowledge of every road on the island.",
  },
  {
    year: "2009",
    title: "First International Clients",
    desc: "Word of mouth reached the UK and Australia. Our first international bookings arrived — a family from London who wanted to see elephants at dawn and eat rice-and-curry with a local family. We delivered both.",
  },
  {
    year: "2012",
    title: "Building the Team",
    desc: "We hired our first two full-time guides, both with backgrounds in archaeology and hospitality. Our rule from day one: every guide must be born or raised in the region they cover.",
  },
  {
    year: "2016",
    title: "500 Journeys Milestone",
    desc: "We celebrated our 500th completed journey with a week-long trip for five long-term clients who had travelled with us multiple times. The itinerary? Places we had never taken anyone before.",
  },
  {
    year: "2019",
    title: "Sustainability Pledge",
    desc: "We formalised our commitment to responsible travel — partnering with village homestays, local restaurants, and community-run workshops exclusively. No chain hotels unless the client specifically requests it.",
  },
  {
    year: "2024",
    title: "1,200+ Journeys & Growing",
    desc: "Today our team of 12 guides covers every corner of Sri Lanka. We still answer every enquiry personally, still plan every itinerary by hand, and still pick up clients from the airport ourselves.",
  },
];

const values = [
  {
    emoji: "🌿",
    title: "Local First",
    desc: "Every restaurant, guesthouse, and workshop we recommend is locally owned. Your travel spend stays in the communities you visit.",
  },
  {
    emoji: "🎯",
    title: "Radical Honesty",
    desc: "If a destination isn't right for the time of year, we'll say so. If a cheaper option exists, we'll offer it. We'd rather lose a booking than give bad advice.",
  },
  {
    emoji: "🤝",
    title: "Personal Service",
    desc: "No call centres, no automated replies. Every enquiry is read by a human who knows the island well. You'll talk to the same person from first email to final farewell.",
  },
  {
    emoji: "♻️",
    title: "Responsible Travel",
    desc: "We avoid single-use plastics, support wildlife sanctuaries over entertainment parks, and contribute 2% of every booking to local conservation funds.",
  },
  {
    emoji: "📍",
    title: "Depth Over Breadth",
    desc: "We'd rather spend two days in one place than rush through five. Slow travel reveals things a tightly packed schedule never could.",
  },
  {
    emoji: "🛡️",
    title: "Zero Compromise on Safety",
    desc: "Every vehicle is serviced monthly. Every guide carries a first aid kit and emergency contacts. Every itinerary has a backup plan.",
  },
];

const team = [
  {
    name: "Indika Perera",
    role: "Founder & Lead Guide",
    region: "Cultural Triangle & Hill Country",
    years: "18 years guiding",
    bio: "Born in Kandy. Spent five years as a hotel manager before realising he wanted to show people the real Sri Lanka, not just the lobby of it. Fluent in Sinhala, Tamil, and English. Expert in Buddhist history and temple architecture.",
    initials: "IP",
    color: "#0D6E6E",
  },
  {
    name: "Priya Mendis",
    role: "Senior Guide & Operations",
    region: "Southern Coast & Wildlife",
    years: "11 years guiding",
    bio: "Grew up in Galle, studied marine biology, and spent three years working with whale-watching research teams off Mirissa. Knows the migration patterns better than any GPS.",
    initials: "PM",
    color: "#0A4F4F",
  },
  {
    name: "Rajan Navaratnam",
    role: "Cultural Specialist",
    region: "Jaffna & Northern Province",
    years: "9 years guiding",
    bio: "A Tamil historian from Jaffna with a postgraduate degree in South Asian archaeology. Rajan opens doors in the north that most tour operators don't even know exist.",
    initials: "RN",
    color: "#E76F51",
  },
  {
    name: "Chamari Silva",
    role: "Guest Experience & Admin",
    region: "Colombo HQ",
    years: "6 years with Indika Tours",
    bio: "The person who answers your first email and makes sure everything runs smoothly. Chamari manages bookings, logistics, and the relentless task of keeping Indika on schedule.",
    initials: "CS",
    color: "#7C3AED",
  },
];

const awards = [
  { body: "Sri Lanka Tourism Authority", award: "Licensed Operator", year: "Since 2006" },
  { body: "TripAdvisor", award: "Travellers' Choice", year: "2021, 2022, 2023" },
  { body: "Responsible Tourism Initiative", award: "Sustainability Partner", year: "Since 2019" },
  { body: "Google Reviews", award: "4.9 ★ Rating", year: "380+ reviews" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const { ref: statsRef, inView: statsInView } = useInView(0.3);
  const count1 = useCountUp(1200, 1800, statsInView);
  const count2 = useCountUp(18, 1800, statsInView);
  const count3 = useCountUp(12, 1800, statsInView);
  const count4 = useCountUp(47, 1800, statsInView);
  const count5 = useCountUp(98, 1800, statsInView);

  const { ref: storyRef, inView: storyInView } = useInView();
  const { ref: timelineRef, inView: timelineInView } = useInView(0.05);
  const { ref: valuesRef, inView: valuesInView } = useInView();
  const { ref: teamRef, inView: teamInView } = useInView();
  const { ref: testimonialRef, inView: testimonialInView } = useInView();
  const { ref: awardsRef, inView: awardsInView } = useInView();
  const { ref: sustainabilityRef, inView: sustainabilityInView } = useInView();
  const { ref: ctaRef, inView: ctaInView } = useInView();

  const sustainabilityPoints = [
    "2% of every booking goes to local conservation funds",
    "We partner exclusively with family-owned accommodation and restaurants",
    "All vehicles meet Euro 4 emission standards and are serviced monthly",
    "We actively discourage visits to elephant camps that use captive animals",
    "Reusable water bottles provided to every client — zero plastic",
    "We contribute to school supply drives in the villages we visit regularly",
  ];

  return (
    <main className="min-h-screen">
      <style>{`
        @keyframes kenBurns { from { transform: scale(1); } to { transform: scale(1.06); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        * { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      <div className="flex flex-col min-h-screen">
        {/* About Hero */}
        <section className="relative flex-1 min-h-[50vh] flex items-center overflow-hidden w-full">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1800&q=85')", animation: "kenBurns 8s ease-out forwards" }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(10,25,25,0.92) 0%, rgba(13,60,60,0.65) 60%, rgba(10,25,25,0.4) 100%)" }} />

          <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
            <div className="max-w-2xl" style={{ animation: "slideUp 0.8s ease forwards" }}>
              <span className="inline-block text-teal-300 text-xs font-bold tracking-[0.2em] uppercase mb-5 border border-teal-400/30 px-4 py-1.5 rounded-full bg-teal-900/30 backdrop-blur-sm">
                Our Story
              </span>
              <h1
                className="text-5xl md:text-7xl font-bold text-white leading-[1.05] mb-6"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                We Are <span className="text-teal-300">Indika Tours</span>
              </h1>
              <p className="text-teal-100/75 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
                Eighteen years. Twelve guides. One thousand two hundred journeys. And a belief that the best way to see Sri Lanka is with someone who was born here.
              </p>
              <Link
                href="#story"
                className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-full text-sm transition-all hover:scale-105 hover:gap-3"
                style={{ backgroundColor: CORAL }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}
              >
                Read Our Story <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <div ref={statsRef} className="py-12 px-6" style={{ backgroundColor: TEAL }}>
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6">
            <div className="text-center px-4 border-r border-teal-600/30 last:border-0">
              <div className="text-3xl md:text-4xl font-bold text-white tabular-nums mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                {count1}+
              </div>
              <div className="text-teal-300 text-xs font-medium">Journeys Completed</div>
            </div>
            <div className="text-center px-4 border-r border-teal-600/30 last:border-0">
              <div className="text-3xl md:text-4xl font-bold text-white tabular-nums mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                {count2} yrs
              </div>
              <div className="text-teal-300 text-xs font-medium">In Business</div>
            </div>
            <div className="text-center px-4 border-r border-teal-600/30 last:border-0">
              <div className="text-3xl md:text-4xl font-bold text-white tabular-nums mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                {count3}
              </div>
              <div className="text-teal-300 text-xs font-medium">Expert Guides</div>
            </div>
            <div className="text-center px-4 border-r border-teal-600/30 last:border-0">
              <div className="text-3xl md:text-4xl font-bold text-white tabular-nums mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                {count4}
              </div>
              <div className="text-teal-300 text-xs font-medium">Destinations Covered</div>
            </div>
            <div className="text-center px-4 border-r border-teal-600/30 last:border-0 border-r-0">
              <div className="text-3xl md:text-4xl font-bold text-white tabular-nums mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                {count5}%
              </div>
              <div className="text-teal-300 text-xs font-medium">Guest Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Story */}
      <section id="story" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            ref={storyRef}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center transition-all duration-700 ${storyInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            {/* Text */}
            <div>
              <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Who We Are</span>
              <h2
                className="font-bold text-4xl md:text-5xl text-teal-950 mt-2 mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Born from a <span style={{ color: TEAL }}>Deep Love</span> of This Island
              </h2>
              <div className="space-y-4 text-teal-800/70 leading-relaxed">
                <p>
                  Indika Tours was not built from a business plan. It started with Indika Perera getting tired of watching tourists leave Sri Lanka having only seen its surface — the beach, the fortress, the rock. Beautiful, yes. But not the whole story.
                </p>
                <p>
                  The whole story is the tea picker who hand-rolls leaves at 5am. The family in Jaffna who have served the same curry recipe for four generations. The jungle road near Yala where, if you stop the engine and wait, a leopard will eventually walk past without caring that you exist.
                </p>
                <p>
                  Every guide we hire is local to the region they cover. Every restaurant we recommend is family-owned. Every itinerary we build is written specifically for the people taking it. We have been doing this since 2006 and we have never sold a package we wouldn&apos;t take ourselves.
                </p>
              </div>

              {/* Founder quote */}
              <div className="mt-8 border-l-4 pl-5 py-1" style={{ borderColor: TEAL }}>
                <p className="text-teal-800 italic text-base leading-relaxed">
                  &ldquo;I didn&apos;t want to run a tour company. I wanted to show people the Sri Lanka I grew up in. Turns out, that&apos;s all a tour company needs to be.&rdquo;
                </p>
                <p className="text-teal-600 font-semibold text-sm mt-2">— Indika Perera, Founder</p>
              </div>
            </div>

            {/* Image mosaic */}
            <div className="grid grid-cols-2 gap-4 h-[480px]">
              <div className="row-span-2 rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=600&q=80"
                  alt="Sigiriya"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1586861203927-800a5acdce4d?w=600&q=80"
                  alt="Mirissa"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600&q=80"
                  alt="Ella"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6" style={{ backgroundColor: SAND }}>
        <div className="max-w-4xl mx-auto">
          <div
            ref={timelineRef}
            className={`text-center mb-16 transition-all duration-700 ${timelineInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">18 Years On</span>
            <h2
              className="font-bold text-4xl md:text-5xl text-teal-950 mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our <span style={{ color: TEAL }}>Journey</span>
            </h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-teal-200 -translate-x-1/2" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} transition-all duration-700 ${timelineInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  {/* Year bubble — centered on line */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${TEAL}, #0A4F4F)`, fontFamily: "'Playfair Display', serif", fontSize: "11px" }}>
                    {item.year}
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content card */}
                  <div className={`ml-20 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pl-10" : "md:pr-10 md:text-right"}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-teal-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                      <h3
                        className="font-bold text-teal-950 text-lg mb-2"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-teal-700/65 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            ref={valuesRef}
            className={`text-center mb-16 transition-all duration-700 ${valuesInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">What We Stand For</span>
            <h2
              className="font-bold text-4xl md:text-5xl text-teal-950 mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our <span style={{ color: TEAL }}>Values</span>
            </h2>
            <p className="text-teal-700/60 mt-3 max-w-md mx-auto">
              These aren&apos;t bullet points from a brand document. They&apos;re decisions we make every day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`rounded-2xl p-8 border-2 border-teal-100 hover:border-teal-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group ${valuesInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="text-4xl mb-4">{v.emoji}</div>
                <h3
                  className="font-bold text-teal-950 text-xl mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {v.title}
                </h3>
                <p className="text-teal-700/65 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6" style={{ backgroundColor: TEAL }}>
        <div className="max-w-7xl mx-auto">
          <div
            ref={teamRef}
            className={`text-center mb-16 transition-all duration-700 ${teamInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <span className="text-teal-300 text-xs font-bold tracking-widest uppercase">The People Behind Every Journey</span>
            <h2
              className="font-bold text-4xl md:text-5xl text-white mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Meet the <span className="text-teal-300">Team</span>
            </h2>
            <p className="text-teal-200/70 mt-3 max-w-md mx-auto">
              Twelve guides. Every one of them born or raised in the region they cover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div
                key={member.name}
                className={`bg-teal-800/40 backdrop-blur-sm rounded-2xl p-7 border border-teal-600/30 hover:bg-teal-700/50 hover:-translate-y-1 transition-all duration-300 ${teamInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {/* Avatar */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl mb-5 shadow-lg"
                  style={{ backgroundColor: member.color, fontFamily: "'Playfair Display', serif" }}
                >
                  {member.initials}
                </div>

                <h3
                  className="text-white font-bold text-lg leading-tight mb-0.5"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {member.name}
                </h3>
                <p className="text-teal-300 text-xs font-semibold mb-1">{member.role}</p>
                <p className="text-teal-400/60 text-xs mb-4">{member.region} · {member.years}</p>
                <p className="text-teal-200/65 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div
            ref={testimonialRef}
            className={`text-center transition-all duration-700 ${testimonialInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="text-teal-200 flex justify-center mb-6">
              <QuoteIcon />
            </div>
            <blockquote
              className="text-2xl md:text-3xl font-bold text-teal-950 leading-relaxed mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              &ldquo;I&apos;ve travelled to 40+ countries and used dozens of tour operators. Indika Tours is the only one where I felt like the guide was a genuine friend showing me his home, not an employee working through a checklist.&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold" style={{ backgroundColor: TEAL }}>JR</div>
              <div className="text-left">
                <p className="text-teal-950 font-semibold">James R.</p>
                <p className="text-teal-600/60 text-sm">Toronto, Canada · 14-day Island Grand Tour</p>
                <div className="flex gap-0.5 text-yellow-400 mt-1">{[1,2,3,4,5].map(s => <StarIcon key={s} />)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 px-6" style={{ backgroundColor: SAND }}>
        <div className="max-w-5xl mx-auto">
          <div
            ref={awardsRef}
            className={`text-center mb-12 transition-all duration-700 ${awardsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Recognition</span>
            <h2
              className="font-bold text-3xl text-teal-950 mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Trusted & <span style={{ color: TEAL }}>Recognised</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {awards.map((award, i) => (
              <div
                key={award.award}
                className={`bg-white rounded-2xl p-6 border-2 border-teal-100 hover:border-teal-300 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 text-center ${awardsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <p className="text-teal-600 text-xs font-bold uppercase tracking-wider mb-2">{award.body}</p>
                <p
                  className="text-teal-950 font-bold text-base mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {award.award}
                </p>
                <p className="text-teal-600/50 text-xs">{award.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div
            ref={sustainabilityRef}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center transition-all duration-700 ${sustainabilityInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=800&q=80"
                alt="Sri Lanka wildlife"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/60 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-teal-200 text-xs font-semibold uppercase tracking-wider">Yala National Park</p>
                <p className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>Protecting What Makes Us Special</p>
              </div>
            </div>

            <div>
              <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">How We Travel</span>
              <h2
                className="font-bold text-4xl text-teal-950 mt-2 mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Responsible <span style={{ color: TEAL }}>Tourism</span>
              </h2>
              <p className="text-teal-700/65 leading-relaxed mb-8">
                Sri Lanka&apos;s beauty is not a backdrop — it&apos;s a living ecosystem of communities, wildlife, and culture that we have a responsibility to protect. Here&apos;s how we put that into practice on every trip.
              </p>
              <ul className="space-y-3">
                {sustainabilityPoints.map(point => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-teal-600" style={{ backgroundColor: "#CDEDF0" }}>
                      <CheckIcon />
                    </span>
                    <span className="text-teal-800 text-sm leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About CTA */}
      <section className="py-24 px-6" style={{ backgroundColor: TEAL }}>
        <div
          ref={ctaRef}
          className={`max-w-3xl mx-auto text-center transition-all duration-700 ${ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-teal-300 text-xs font-bold tracking-widest uppercase">Ready When You Are</span>
          <h2
            className="font-bold text-4xl md:text-5xl text-white mt-3 mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Come See Sri Lanka <span className="text-teal-300">With Us</span>
          </h2>
          <p className="text-teal-200/70 mb-10 text-lg leading-relaxed max-w-xl mx-auto">
            No obligation, no hard sell. Send us a message about where you want to go and we&apos;ll put together a draft itinerary — on us.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 text-white font-bold px-10 py-4 rounded-full text-sm transition-all hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: CORAL }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}
            >
              Plan My Journey <ArrowIcon />
            </Link>
            <Link
              href="/destinations"
              className="inline-flex items-center justify-center gap-2 font-bold px-10 py-4 rounded-full text-sm border-2 border-white/30 text-white hover:bg-white/10 transition-all"
            >
              See Destinations
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}