"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppFloat from "../components/WhatsAppFloat";

// ─── Utility: useInView ──────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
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

// ─── Icons ───────────────────────────────────────────────────────────────────
const Icons = {
  MapPin: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>,
  Calendar: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>,
  Users: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>,
  Arrow: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>,
  Star: () => <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>,
  Menu: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>,
  Close: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>,
  ChevronLeft: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>,
  ChevronRight: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>,
  Whatsapp: () => <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>,
  Play: () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>,
  Globe: () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  Heart: () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
  Shield: () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>,
  Clock: () => <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  Mountain: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 21h18L12 3 3 21z"/></svg>,
  Waves: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8c1.5 0 3-1 4.5-1s3 1 4.5 1 3-1 4.5-1 3 1 4.5 1M3 14c1.5 0 3-1 4.5-1s3 1 4.5 1 3-1 4.5-1 3 1 4.5 1"/></svg>,
  Temple: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>,
  Compass: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6-10l6-3m0 16l5.447-2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m0 13V7"/></svg>,
  Check: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/></svg>,
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const CORAL = "#E76F51";
const CORAL_DARK = "#CF5F43";
const TEAL = "#0D6E6E";
const SAND = "#F4F1E8";

const heroSlides = [
  { location: "Sigiriya", region: "Cultural Triangle", image: "https://images.unsplash.com/photo-1567157802189-aadc856131dc?w=1800&q=85", tagline: "Rise above ancient kingdoms." },
  { location: "Mirissa", region: "Southern Coast", image: "https://images.unsplash.com/photo-1580910527739-556eb89f9d65?w=1800&q=85", tagline: "Where whales meet the horizon." },
  { location: "Ella", region: "Hill Country", image: "https://images.unsplash.com/photo-1566766189268-ecac9118f2b7?w=1800&q=85", tagline: "Breathe in the tea-scented highlands." },
  { location: "Galle Fort", region: "Dutch Colonial", image: "https://images.unsplash.com/photo-1654561773591-57b9413c45c0?w=1800&q=85", tagline: "Walk through four centuries of history." },
  { location: "Yala", region: "National Park", image: "https://images.unsplash.com/photo-1603789764099-52b21a871336?w=1800&q=85", tagline: "Eye-to-eye with the wild." },
];

const experienceTabs = [
  {
    id: "culture", label: "Culture", icon: "Temple",
    headline: "Step Inside Ancient Civilisations",
    desc: "Sri Lanka's Cultural Triangle holds three UNESCO-listed cities — Sigiriya, Polonnaruwa, and Anuradhapura — each one a layered world of frescoes, moats, and moonstone carvings. Our guides don't just point at ruins; they bring them to life.",
    highlights: ["Private after-hours temple access", "Local artisan workshops", "Traditional cooking with village families", "Kandyan dance performances"],
    image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=900&q=80",
    duration: "4–8 days", groupSize: "2–12",
  },
  {
    id: "nature", label: "Nature", icon: "Mountain",
    headline: "Forests, Peaks & Tea Mist",
    desc: "From the cloud forests of Knuckles to the tea-clad ridges around Nuwara Eliya, Sri Lanka's highlands are a slow-travel paradise. We plan hiking routes timed to the morning mist, and pair every trail with a rest house worth writing home about.",
    highlights: ["Dawn hikes on Ella Rock", "Tea factory behind-the-scenes tour", "Knuckles Range camping nights", "Waterfall canyoning in Kitulgala"],
    image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=900&q=80",
    duration: "3–6 days", groupSize: "2–8",
  },
  {
    id: "coast", label: "Coast", icon: "Waves",
    headline: "The Indian Ocean On Your Doorstep",
    desc: "150km of undisturbed southern coastline, blue whale migration routes, and fishing villages untouched by package tourism. We know which reef to snorkel, which beach shack serves the best cuttlefish curry, and exactly when to be at Mirissa for the whale watch.",
    highlights: ["Blue whale & dolphin watching trips", "Snorkel Pigeon Island reef", "Sunset surf lessons in Weligama", "Private seafood dinner on Unawatuna beach"],
    image: "https://images.unsplash.com/photo-1586861203927-800a5acdce4d?w=900&q=80",
    duration: "3–7 days", groupSize: "2–10",
  },
  {
    id: "adventure", label: "Adventure", icon: "Compass",
    headline: "Push Past the Comfortable",
    desc: "White-water rafting on the Kelani, free-diving off the Point Pedro reef, mountain biking the hill country roads, hot-air ballooning over Dambulla at sunrise — Sri Lanka is compact enough to fit extraordinary variety into a single trip.",
    highlights: ["White-water rafting Kitulgala rapids", "Hot-air balloon over Dambulla", "Mountain bike the Kandy-Knuckles trail", "Free-diving lessons off Jaffna"],
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900&q=80",
    duration: "2–5 days", groupSize: "2–6",
  },
];

const packages = [
  {
    name: "Pearl of the South", days: 7, price: 1290,
    badge: "Most Popular", badgeColor: CORAL,
    image: "https://images.unsplash.com/photo-1586861203927-800a5acdce4d?w=800&q=80",
    desc: "The southern coast in full — from Galle Fort to whale-watching at Mirissa, surf at Weligama, and a twilight boat ride through Koggala's mangroves.",
    includes: ["Boutique hotel (7 nights)", "Private AC vehicle & driver", "All breakfasts + 3 dinners", "Whale-watching boat trip", "English-speaking guide"],
  },
  {
    name: "Cultural Triangle Expedition", days: 10, price: 1750,
    badge: "Bestseller", badgeColor: TEAL,
    image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=800&q=80",
    desc: "Sigiriya, Polonnaruwa, Anuradhapura and Dambulla cave temples — UNESCO wonders with our expert historian guide who's spent 20 years on these sites.",
    includes: ["Heritage hotels (10 nights)", "Private vehicle & driver", "All breakfasts", "Expert historian guide", "Entry to all sites"],
  },
  {
    name: "Island Grand Tour", days: 14, price: 2490,
    badge: "Premium", badgeColor: "#7C3AED",
    image: "https://images.unsplash.com/photo-1609668009952-c89a01f62cd5?w=800&q=80",
    desc: "The complete Sri Lanka: coast to highlands to ancient cities. Arrive a tourist, leave feeling like you actually know the island.",
    includes: ["14 nights curated accommodation", "Private vehicle & driver", "All breakfasts + 5 dinners", "Dedicated guide throughout", "All entrance fees", "Airport transfers"],
  },
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=600&q=80", caption: "Sigiriya at dawn" },
  { src: "https://images.unsplash.com/photo-1586861203927-800a5acdce4d?w=600&q=80", caption: "Mirissa coast" },
  { src: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600&q=80", caption: "Ella nine arches" },
  { src: "https://images.unsplash.com/photo-1624813577713-6a1396218f64?w=600&q=80", caption: "Galle Fort walls" },
  { src: "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=600&q=80", caption: "Yala leopard" },
  { src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&q=80", caption: "Kitulgala rapids" },
];

const testimonials = [
  { name: "Sarah M.", origin: "London, UK", avatar: "SM", text: "Indika Tours gave us an authentic Sri Lanka — not the packaged version. Every detail was considered, from the family restaurant in Jaffna to the dawn hike on Ella Rock.", rating: 5 },
  { name: "Kenji T.", origin: "Tokyo, Japan", avatar: "KT", text: "Our guide once pulled over on a hill country road because a tea picker was about to show us how to hand-roll leaves. That's the Indika difference. Genuinely unforgettable.", rating: 5 },
  { name: "Priya R.", origin: "Sydney, Australia", avatar: "PR", text: "Seamless from first email to farewell at the airport. The itinerary was perfectly paced — never rushed, never dull. We'd trust Indika Tours with any destination on earth.", rating: 5 },
  { name: "Marco D.", origin: "Milan, Italy", avatar: "MD", text: "The private cooking class in Galle became the highlight of the whole trip. His local knowledge turned good travel into something rare.", rating: 5 },
];

const howItWorks = [
  { num: "01", title: "Tell Us Your Dream", desc: "Fill our enquiry form or WhatsApp us. Tell us where you want to go, how long you have, and how you like to travel." },
  { num: "02", title: "We Build Your Itinerary", desc: "Within 48 hours our team crafts a personalised day-by-day plan with accommodation options at each price point." },
  { num: "03", title: "Refine Together", desc: "We revise until the itinerary is exactly right. Add, remove, reshape — no limit on changes before you confirm." },
  { num: "04", title: "Travel with Confidence", desc: "Your dedicated guide meets you at the airport. From that moment, we handle everything. You just explore." },
];

// Navbar imported from components

// ─── Hero Slideshow ───────────────────────────────────────────────────────────
function Hero() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  const goTo = useCallback((idx: number) => {
    if (transitioning) return;
    setTransitioning(true);
    setCurrent(idx);
    setTimeout(() => setTransitioning(false), 900);
  }, [transitioning]);

  useEffect(() => {
    const id = setInterval(() => goTo((current + 1) % heroSlides.length), 5500);
    return () => clearInterval(id);
  }, [current, goTo]);

  const slide = heroSlides[current];

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {heroSlides.map((s, i) => (
        <div key={i} className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{ backgroundImage: `url('${s.image}')`, opacity: i === current ? 1 : 0, animation: i === current ? "kenBurns 6s ease-out forwards" : "none", zIndex: i === current ? 2 : 0 }} />
      ))}
      <div className="absolute inset-0 z-10" style={{ background: "linear-gradient(to right, rgba(10,25,25,0.88) 0%, rgba(13,60,60,0.55) 60%, rgba(10,25,25,0.3) 100%)" }} />

      <div className="relative z-20 h-full flex flex-col justify-center max-w-7xl mx-auto px-6 pt-20">
        <div className="max-w-2xl">
          <div key={current} style={{ animation: "slideUp 0.7s ease forwards" }}>
            <span className="inline-block text-teal-300 text-xs font-bold tracking-[0.2em] uppercase mb-5 border border-teal-400/30 px-4 py-1.5 rounded-full bg-teal-900/30 backdrop-blur-sm">
              {slide.region} — {slide.location}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.05] mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              {slide.tagline}
            </h1>
            <p className="text-teal-100/75 text-lg mb-10 leading-relaxed max-w-lg">
              Experience Sri Lanka beyond the brochure. Handcrafted journeys, local expertise, memories that outlast the tan.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#destinations" className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-full text-sm transition-all duration-200 hover:gap-4 hover:scale-105" style={{ backgroundColor: CORAL }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
              Explore Destinations <Icons.Arrow />
            </a>
            <a href="#packages" className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-full text-sm border border-white/30 hover:bg-white/10 transition-all duration-200 backdrop-blur-sm">
              <Icons.Play /> View Packages
            </a>
          </div>
        </div>

        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 z-30">
          {heroSlides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} className="rounded-full transition-all duration-300" style={{ width: "8px", height: i === current ? "32px" : "8px", backgroundColor: i === current ? "#A8DADC" : "rgba(255,255,255,0.3)" }} />
          ))}
        </div>
        <button onClick={() => goTo((current - 1 + heroSlides.length) % heroSlides.length)} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 text-white/60 hover:text-white bg-black/20 hover:bg-black/40 rounded-full p-2 transition-all"><Icons.ChevronLeft /></button>
        <button onClick={() => goTo((current + 1) % heroSlides.length)} className="absolute right-16 md:right-20 top-1/2 -translate-y-1/2 z-30 text-white/60 hover:text-white bg-black/20 hover:bg-black/40 rounded-full p-2 transition-all"><Icons.ChevronRight /></button>

        <div className="absolute bottom-20 left-6 right-6 flex gap-3 z-20">
          {heroSlides.map((s, i) => (
            <button key={i} onClick={() => goTo(i)} className={`flex-1 text-left border-t-2 pt-2 transition-all duration-300 ${i === current ? "border-teal-300" : "border-white/20 hover:border-white/50"}`}>
              <span className={`text-xs font-semibold transition-colors ${i === current ? "text-teal-200" : "text-white/40 hover:text-white/70"}`}>{s.location}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-50">
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-teal-300" style={{ animation: "pulse 2s infinite" }} />
        <span className="text-teal-200 text-[10px] tracking-widest uppercase">Scroll</span>
      </div>
    </section>
  );
}

// ─── Booking Bar ──────────────────────────────────────────────────────────────
function BookingBar() {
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

// ─── Stats ────────────────────────────────────────────────────────────────────
function StatsCounter({ target, suffix, label, sublabel, active }: { target: number; suffix: string; label: string; sublabel: string; active: boolean }) {
  const count = useCountUp(target, 1800, active);
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold mb-1 tabular-nums" style={{ fontFamily: "'Playfair Display', serif", color: TEAL }}>
        {count}{suffix}
      </div>
      <div className="text-teal-900 font-semibold text-sm">{label}</div>
      <div className="text-teal-700/50 text-xs mt-0.5">{sublabel}</div>
    </div>
  );
}

function StatsSection() {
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

// ─── Destinations ─────────────────────────────────────────────────────────────
function Destinations() {
  const { ref, inView } = useInView();
  const cards = [
    { name: "Sigiriya Rock Fortress", region: "Cultural Triangle", days: "2 days", image: "https://images.unsplash.com/photo-1700599771609-8e235c52ae77?w=800&q=80", tag: "UNESCO Heritage", price: "from $180" },
    { name: "Mirissa & Whale Watch", region: "Southern Coast", days: "3 days", image: "https://images.unsplash.com/photo-1519566335946-e6f65f0f4fdf?w=800&q=80", tag: "Whale Watching", price: "from $220" },
    { name: "Ella Hill Country", region: "Central Highlands", days: "4 days", image: "https://images.unsplash.com/photo-1704797389166-c7dac99fc633?w=800&q=80", tag: "Tea Trails", price: "from $260" },
    { name: "Galle Fort & South", region: "Southern Province", days: "2 days", image: "https://images.unsplash.com/photo-1734279135096-2854a06faba8?w=800&q=80", tag: "Colonial History", price: "from $150" },
    { name: "Yala National Park", region: "Wildlife Reserve", days: "2 days", image: "https://images.unsplash.com/photo-1566708627877-859df13ae63e?w=800&q=80", tag: "Safari & Leopards", price: "from $195" },
    { name: "Kitulgala Rafting", region: "Sabaragamuwa", days: "1 day", image: "https://images.unsplash.com/photo-1631552563688-655599815edb?w=800&q=80", tag: "Adventure", price: "from $95" },
  ];
  return (
    <section id="destinations" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Where to go</span>
            <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Popular <span style={{ color: TEAL }}>Destinations</span>
            </h2>
            <p className="text-teal-700/60 mt-3 max-w-md">Each destination personally scouted by our team. We only offer places we know intimately.</p>
          </div>
          <a href="#" className="text-teal-600 hover:text-teal-800 font-semibold text-sm flex items-center gap-1.5 transition-colors group">
            View all <span className="group-hover:translate-x-1 transition-transform inline-block"><Icons.Arrow /></span>
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((dest, i) => (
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
                <h3 className="text-white font-bold text-lg leading-tight mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{dest.name}</h3>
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

// ─── Experience Tabs ──────────────────────────────────────────────────────────
function ExperienceTabs() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView();
  const exp = experienceTabs[active];
  const iconMap: Record<string, React.ReactNode> = { Temple: <Icons.Temple />, Mountain: <Icons.Mountain />, Waves: <Icons.Waves />, Compass: <Icons.Compass /> };

  return (
    <section className="py-24 px-6" style={{ backgroundColor: SAND }}>
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Curated Experiences</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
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
        <div key={active} className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center" style={{ animation: "fadeIn 0.4s ease" }}>
          <div>
            <h3 className="font-bold text-3xl text-teal-950 mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>{exp.headline}</h3>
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
            <a href="#contact" className="inline-flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-full text-sm hover:scale-105 transition-transform" style={{ backgroundColor: CORAL }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
              Plan This Experience <Icons.Arrow />
            </a>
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

// ─── Packages ─────────────────────────────────────────────────────────────────
function Packages() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const { ref, inView } = useInView();
  return (
    <section id="packages" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Ready-to-Go Packages</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Choose Your <span style={{ color: TEAL }}>Adventure</span>
          </h2>
          <p className="text-teal-700/60 mt-3">Every package is fully customisable. These are starting points, not ceilings.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <div key={pkg.name}
              className={`rounded-2xl overflow-hidden border-2 transition-all duration-500 cursor-pointer group ${expanded === i ? "border-teal-500 shadow-2xl" : "border-transparent shadow-md hover:shadow-xl hover:-translate-y-1"} ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${i * 100}ms` }}
              onClick={() => setExpanded(expanded === i ? null : i)}>
              <div className="relative h-52 overflow-hidden">
                <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/60 to-transparent" />
                <span className="absolute top-4 right-4 text-white text-xs font-bold px-3 py-1.5 rounded-full" style={{ backgroundColor: pkg.badgeColor }}>{pkg.badge}</span>
                <div className="absolute bottom-4 left-4">
                  <div className="text-white font-bold text-2xl" style={{ fontFamily: "'Playfair Display', serif" }}>${pkg.price.toLocaleString()}</div>
                  <div className="text-teal-200 text-xs">per person</div>
                </div>
              </div>
              <div className="p-6 bg-white">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-teal-950 text-lg leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>{pkg.name}</h3>
                  <span className="text-teal-600 text-xs font-semibold bg-teal-50 px-2.5 py-1 rounded-full ml-2 flex-shrink-0">{pkg.days}D</span>
                </div>
                <p className="text-teal-700/70 text-sm leading-relaxed mb-4">{pkg.desc}</p>
                <div style={{ overflow: "hidden", maxHeight: expanded === i ? "300px" : "0px", opacity: expanded === i ? 1 : 0, transition: "max-height 0.4s ease, opacity 0.3s ease" }}>
                  <div className="border-t border-teal-100 pt-4 mb-4">
                    <p className="text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">What&apos;s Included</p>
                    <ul className="space-y-2">
                      {pkg.includes.map(item => (
                        <li key={item} className="flex items-center gap-2 text-sm text-teal-700">
                          <span className="text-teal-500 flex-shrink-0"><Icons.Check /></span>{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <button className="text-teal-600 text-sm font-semibold hover:text-teal-800 transition-colors">
                    {expanded === i ? "▲ Less details" : "▼ See what's included"}
                  </button>
                  <a href="#contact" className="text-white font-semibold px-4 py-2 rounded-full text-xs transition-all hover:scale-105" style={{ backgroundColor: CORAL }} onClick={e => e.stopPropagation()} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
                    Book Now →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
function Gallery() {
  const { ref, inView } = useInView(0.1);
  const spans = ["col-span-1 row-span-2", "col-span-1 row-span-1", "col-span-1 row-span-1", "col-span-1 row-span-1", "col-span-1 row-span-1", "col-span-1 row-span-2"];
  return (
    <section className="py-24 px-6" style={{ backgroundColor: SAND }}>
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">From the Field</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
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

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const { ref, inView } = useInView(0.1);
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Simple Process</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            From Dream to <span style={{ color: TEAL }}>Departure</span>
          </h2>
          <p className="text-teal-700/60 mt-3 max-w-md mx-auto">Four steps. Zero stress. Your perfect Sri Lanka trip, built around you.</p>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-teal-200 z-0" />
          {howItWorks.map((step, i) => (
            <div key={step.num} className={`relative z-10 text-center transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${i * 150}ms` }}>
              <div className="w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center font-bold text-2xl text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${TEAL}, #0A4F4F)`, fontFamily: "'Playfair Display', serif" }}>
                {step.num}
              </div>
              <h3 className="font-bold text-teal-950 text-base mb-2 leading-snug">{step.title}</h3>
              <p className="text-teal-700/60 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-14">
          <a href="#contact" className="inline-flex items-center gap-2 text-white font-bold px-10 py-4 rounded-full text-sm transition-all hover:scale-105 hover:shadow-xl" style={{ backgroundColor: TEAL }}>
            Start Planning Now <Icons.Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Why Us ───────────────────────────────────────────────────────────────────
function WhyUs() {
  const { ref, inView } = useInView();
  const pillars = [
    { icon: <Icons.Globe />, title: "Born-Local Knowledge", desc: "Our guides are Sri Lankan through and through — they know which village bakery opens at 5am and which jungle road gets the best leopard light." },
    { icon: <Icons.Heart />, title: "Tailored Every Time", desc: "No two itineraries are the same. Your preferences, pace, and budget shape everything. We don't do off-the-shelf." },
    { icon: <Icons.Shield />, title: "Fully Insured & Licensed", desc: "Sri Lanka Tourism Authority licensed since 2006. Full travel insurance partnerships. You're covered." },
    { icon: <Icons.Clock />, title: "24/7 While You Travel", desc: "A real person — not a chatbot — reachable on WhatsApp for the entire duration of your trip. Something comes up, we handle it." },
  ];
  return (
    <section className="py-24 px-6" style={{ backgroundColor: TEAL }}>
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-300 text-xs font-bold tracking-widest uppercase">Why Indika Tours</span>
          <h2 className="font-bold text-4xl md:text-5xl text-white mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Travel with <span className="text-teal-300">Confidence</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <div key={p.title}
              className={`bg-teal-800/40 backdrop-blur-sm rounded-2xl p-7 border border-teal-600/30 hover:bg-teal-700/40 hover:-translate-y-1 transition-all duration-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="text-teal-300 mb-5">{p.icon}</div>
              <h3 className="text-white font-bold text-lg mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{p.title}</h3>
              <p className="text-teal-200/70 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const { ref, inView } = useInView();
  const [active, setActive] = useState(0);
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Guest Stories</span>
          <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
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

// ─── Newsletter ───────────────────────────────────────────────────────────────
function NewsletterBanner() {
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
        <h2 className="font-bold text-3xl md:text-4xl text-white mt-2 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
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

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const { ref, inView } = useInView();
  return (
    <section id="contact" className="py-24 px-6" style={{ backgroundColor: SAND }}>
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="relative min-h-72 lg:min-h-full" style={{ background: `linear-gradient(135deg, ${TEAL} 0%, #0A4F4F 100%)` }}>
            <img src="https://images.unsplash.com/photo-1609668009952-c89a01f62cd5?w=900&q=80" alt="Sri Lanka" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40" />
            <div className="relative z-10 p-10 md:p-14 h-full flex flex-col justify-between">
              <div>
                <span className="text-teal-300 text-xs font-bold tracking-widest uppercase">Get in Touch</span>
                <h3 className="font-bold text-3xl md:text-4xl text-white mt-3 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Let&apos;s build your perfect journey.
                </h3>
                <p className="text-teal-200/70 mt-4 leading-relaxed">Tell us what excites you — we&apos;ll do the rest. Our team responds within 24 hours.</p>
              </div>
              <div className="space-y-4 mt-10">
                {[{ label: "WhatsApp", value: "+94 77 123 4567" }, { label: "Email", value: "hello@indika-tours.lk" }, { label: "Office", value: "Colombo 03, Sri Lanka" }].map(c => (
                  <div key={c.label} className="flex gap-3">
                    <span className="text-teal-300 text-xs font-bold w-16">{c.label}</span>
                    <span className="text-white text-sm">{c.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-white p-10 md:p-12">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {["First Name", "Last Name"].map(f => (
                  <div key={f}>
                    <label className="text-teal-800 text-xs font-bold mb-1.5 block">{f}</label>
                    <input type="text" className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors" placeholder={f === "First Name" ? "Amara" : "Jayasinghe"} />
                  </div>
                ))}
              </div>
              <div>
                <label className="text-teal-800 text-xs font-bold mb-1.5 block">Email</label>
                <input type="email" placeholder="you@example.com" className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-teal-800 text-xs font-bold mb-1.5 block">Destination</label>
                  <select className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors bg-white">
                    {["Island-Wide Tour", "Cultural Triangle", "Southern Coast", "Hill Country", "Custom"].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-teal-800 text-xs font-bold mb-1.5 block">Travel Date</label>
                  <input type="date" className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-teal-800 text-xs font-bold mb-1.5 block">Message</label>
                <textarea rows={4} placeholder="Tell us about your trip preferences, group size, budget range, any special requests..." className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors resize-none" />
              </div>
              <button className="w-full text-white font-bold py-4 rounded-xl text-sm transition-all hover:scale-[1.02] hover:shadow-lg" style={{ backgroundColor: CORAL }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
                Send My Enquiry →
              </button>
              <p className="text-teal-600/50 text-xs text-center">We reply within 24 hours. Usually much sooner.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer and WhatsAppFloat imported from components

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <main className="min-h-screen" style={{ fontFamily: "'Inter', ui-sans-serif, system-ui" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        @keyframes kenBurns { from { transform: scale(1); } to { transform: scale(1.08); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        * { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>
      <Navbar />
      <Hero />
      <BookingBar />
      <StatsSection />
      <Destinations />
      <ExperienceTabs />
      <Packages />
      <Gallery />
      <HowItWorks />
      <WhyUs />
      <Testimonials />
      <NewsletterBanner />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}