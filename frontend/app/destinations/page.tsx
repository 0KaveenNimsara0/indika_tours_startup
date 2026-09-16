"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

import { CORAL, CORAL_DARK, TEAL, SAND } from "@/components/icons";

// ─── useInView ────────────────────────────────────────────────────────────────
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
    obs.observe(el); return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const ArrowIcon = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>;
const ClockIcon = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>;
const StarIcon  = () => <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>;
const SearchIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>;
const MapPinIcon = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>;
const UsersIcon = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>;

// ─── Data ─────────────────────────────────────────────────────────────────────
const categories = ["All", "Culture", "Nature", "Coast", "Wildlife", "Adventure", "Heritage"];

const destinations = [
  {
    id: "sigiriya",
    name: "Sigiriya Rock Fortress",
    region: "Cultural Triangle",
    province: "North Central",
    category: "Heritage",
    tags: ["UNESCO", "Culture", "Heritage"],
    duration: "1–2 days",
    price: 180,
    rating: 4.9,
    reviews: 342,
    difficulty: "Moderate",
    bestTime: "Jan–Apr, Jul–Sep",
    groupSize: "2–12",
    image: "https://images.unsplash.com/photo-1612862862126-865765df2ded?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    heroImage: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=1400&q=85",
    featured: true,
    badge: "UNESCO Heritage",
    badgeColor: TEAL,
    shortDesc: "A 5th-century rock palace rising 200m from the jungle floor, with ancient frescoes and world-class views.",
    highlights: ["Climb the iconic lion's paw staircase", "Ancient frescoes of celestial maidens", "Mirror Wall inscriptions dating to 685 AD", "Panoramic views over the Cultural Triangle"],
  },
  {
    id: "mirissa",
    name: "Mirissa Beach & Whale Watch",
    region: "Southern Coast",
    province: "Southern",
    category: "Coast",
    tags: ["Beach", "Wildlife", "Coast"],
    duration: "2–3 days",
    price: 220,
    rating: 4.8,
    reviews: 278,
    difficulty: "Easy",
    bestTime: "Nov–Apr",
    groupSize: "2–10",
    image: "https://images.unsplash.com/photo-1719450589784-c2c36ccf8e5b?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    heroImage: "https://images.unsplash.com/photo-1586861203927-800a5acdce4d?w=1400&q=85",
    featured: true,
    badge: "Whale Watching",
    badgeColor: "#0E7490",
    shortDesc: "Sri Lanka's most beautiful bay — and the best place on earth for blue whale sightings between November and April.",
    highlights: ["Blue whale & spinner dolphin watching", "Sunset drinks at Parrot Rock", "Secret Beach — hidden cove east of town", "Best cuttlefish curry in the south"],
  },
  {
    id: "ella",
    name: "Ella & Hill Country",
    region: "Central Highlands",
    province: "Uva",
    category: "Nature",
    tags: ["Nature", "Tea", "Hiking"],
    duration: "3–4 days",
    price: 260,
    rating: 4.9,
    reviews: 415,
    difficulty: "Easy–Moderate",
    bestTime: "Year-round",
    groupSize: "2–8",
    image: "https://images.unsplash.com/photo-1580635849305-4399d586ac5c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    heroImage: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1400&q=85",
    featured: true,
    badge: "Most Loved",
    badgeColor: CORAL,
    shortDesc: "Mist-covered valleys, the iconic Nine Arch Bridge, and some of the world's finest tea — all within a 10km radius.",
    highlights: ["Dawn hike up Ella Rock (3hrs)", "Nine Arch Bridge at golden hour", "Behind-the-scenes tea factory tour", "Train journey Ella → Kandy"],
  },
  {
    id: "galle",
    name: "Galle Fort & Old Town",
    region: "Southern Province",
    province: "Southern",
    category: "Heritage",
    tags: ["Heritage", "Culture", "Colonial"],
    duration: "1–2 days",
    price: 150,
    rating: 4.7,
    reviews: 231,
    difficulty: "Easy",
    bestTime: "Dec–Apr",
    groupSize: "2–12",
    image: "https://images.unsplash.com/photo-1624813577713-6a1396218f64?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1624813577713-6a1396218f64?w=1400&q=85",
    featured: false,
    badge: "UNESCO Heritage",
    badgeColor: TEAL,
    shortDesc: "A 17th-century Dutch fortress city — still lived in, still trading — with the best boutique hotels on the island within its walls.",
    highlights: ["Sunset walk on the 14km ramparts", "Old Dutch Reformed Church (1755)", "Boutique shopping on Pedlar Street", "Evening whisky at the Galle Fort Hotel bar"],
  },
  {
    id: "yala",
    name: "Yala National Park",
    region: "Southern Province",
    province: "Southern",
    category: "Wildlife",
    tags: ["Wildlife", "Safari", "Nature"],
    duration: "1–2 days",
    price: 195,
    rating: 4.8,
    reviews: 189,
    difficulty: "Easy",
    bestTime: "Feb–Jul",
    groupSize: "2–6",
    image: "https://images.unsplash.com/photo-1695659166382-ef8202fda9ce?q=80&w=2051&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    heroImage: "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=1400&q=85",
    featured: false,
    badge: "Leopard Capital",
    badgeColor: "#92400E",
    shortDesc: "The highest density of leopards of any national park on earth. Plus elephants, sloth bears, crocodiles, and 215 bird species.",
    highlights: ["Early morning leopard safari (5:30am start)", "Elephant herds at the lagoon", "Sloth bear sighting at Buttawa", "Night sky at the eco-camp"],
  },
  {
    id: "kitulgala",
    name: "Kitulgala Adventure",
    region: "Sabaragamuwa",
    province: "Sabaragamuwa",
    category: "Adventure",
    tags: ["Adventure", "Rafting", "Nature"],
    duration: "1 day",
    price: 95,
    rating: 4.7,
    reviews: 143,
    difficulty: "Moderate–Challenging",
    bestTime: "May–Dec",
    groupSize: "2–12",
    image: "https://images.unsplash.com/photo-1701750823431-1f1e428877d9?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    heroImage: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1400&q=85",
    featured: false,
    badge: "Adventure",
    badgeColor: CORAL,
    shortDesc: "Grade 2–4 white-water rafting on the Kelani River, with jungle trekking and cliff-jumping pools in the afternoon.",
    highlights: ["White-water rafting (Grade 2–4)", "Cliff jumping into natural pools", "Rainforest jungle trek", "Bridge on the River Kwai filming location"],
  },
  {
    id: "anuradhapura",
    name: "Anuradhapura",
    region: "Cultural Triangle",
    province: "North Central",
    category: "Culture",
    tags: ["Culture", "Heritage", "UNESCO"],
    duration: "1–2 days",
    price: 165,
    rating: 4.8,
    reviews: 196,
    difficulty: "Easy",
    bestTime: "Jan–Apr, Jul–Oct",
    groupSize: "2–15",
    image: "https://images.unsplash.com/photo-1653151106399-04be44dca4ae?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    heroImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=85",
    featured: false,
    badge: "UNESCO Heritage",
    badgeColor: TEAL,
    shortDesc: "Sri Lanka's first capital — a sacred city of dagobas, moonstone carvings, and the Sri Maha Bodhi tree, a direct cutting from the tree under which the Buddha attained enlightenment.",
    highlights: ["Sri Maha Bodhi — 2,300-year-old sacred fig tree", "Ruwanwelisaya dagoba (2nd century BC)", "Isurumuniya rock temple carvings", "Moonstone detail at Mahasena's Palace"],
  },
  {
    id: "polonnaruwa",
    name: "Polonnaruwa Ancient City",
    region: "Cultural Triangle",
    province: "North Central",
    category: "Culture",
    tags: ["Culture", "Heritage", "UNESCO"],
    duration: "1 day",
    price: 145,
    rating: 4.8,
    reviews: 167,
    difficulty: "Easy",
    bestTime: "Jan–Apr, Jul–Sep",
    groupSize: "2–15",
    image: "https://images.unsplash.com/photo-1609766857675-1cf78e6a745f?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1609766857675-1cf78e6a745f?w=1400&q=85",
    featured: false,
    badge: "UNESCO Heritage",
    badgeColor: TEAL,
    shortDesc: "Sri Lanka's medieval capital — better-preserved than Anuradhapura, with the Gal Vihara rock Buddha statues carved from a single granite face.",
    highlights: ["Gal Vihara — four colossal Buddha statues", "Lotus Pond — exquisite 12th-century bathing pool", "Rankoth Vehera — the largest stupa", "Royal Palace remains (7 floors, 1,000 rooms)"],
  },
  {
    id: "nuwara-eliya",
    name: "Nuwara Eliya",
    region: "Hill Country",
    province: "Central",
    category: "Nature",
    tags: ["Nature", "Tea", "Scenic"],
    duration: "2 days",
    price: 210,
    rating: 4.6,
    reviews: 212,
    difficulty: "Easy",
    bestTime: "Jan–Apr",
    groupSize: "2–10",
    image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=1400&q=85",
    featured: false,
    badge: "Little England",
    badgeColor: "#065F46",
    shortDesc: "At 1,868m above sea level, Nuwara Eliya feels like England transplanted to the tropics — rose gardens, colonial hotels, and tea estates as far as you can see.",
    highlights: ["Pedro Tea Estate tour & tasting", "Gregory Lake morning walk", "Colonial Hill Club (1876) for afternoon tea", "Horton Plains & World's End cliff walk"],
  },
  {
    id: "kandy",
    name: "Kandy & The Temple of the Tooth",
    region: "Central Province",
    province: "Central",
    category: "Culture",
    tags: ["Culture", "Religion", "City"],
    duration: "1–2 days",
    price: 140,
    rating: 4.7,
    reviews: 298,
    difficulty: "Easy",
    bestTime: "Year-round",
    groupSize: "2–15",
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1400&q=85",
    featured: false,
    badge: "Sacred City",
    badgeColor: "#7C3AED",
    shortDesc: "Sri Lanka's cultural capital and last royal city, home to the Temple of the Sacred Tooth Relic and a dazzling Kandyan dance tradition.",
    highlights: ["Temple of the Sacred Tooth Relic", "Kandyan dance & fire-walking show", "Kandy Lake sunset walk", "Peradeniya Royal Botanical Gardens"],
  },
  {
    id: "dambulla",
    name: "Dambulla Cave Temples",
    region: "Cultural Triangle",
    province: "North Central",
    category: "Culture",
    tags: ["Culture", "Heritage", "UNESCO"],
    duration: "Half day",
    price: 85,
    rating: 4.8,
    reviews: 254,
    difficulty: "Easy",
    bestTime: "Year-round",
    groupSize: "2–20",
    image: "https://images.unsplash.com/photo-1615811648503-479c27a46f73?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1615811648503-479c27a46f73?w=1400&q=85",
    featured: false,
    badge: "UNESCO Heritage",
    badgeColor: TEAL,
    shortDesc: "Five cave temples carved into a 160m granite outcrop, filled with 157 statues of Buddha and 2,100 square metres of painted ceilings.",
    highlights: ["157 Buddha statues across 5 caves", "Murals covering 2,100 sqm of ceilings", "Golden Temple Museum below", "Panoramic view over the jungle plains"],
  },
  {
    id: "trincomalee",
    name: "Trincomalee & Nilaveli",
    region: "Eastern Coast",
    province: "Eastern",
    category: "Coast",
    tags: ["Beach", "Diving", "Coast"],
    duration: "3–4 days",
    price: 240,
    rating: 4.7,
    reviews: 134,
    difficulty: "Easy",
    bestTime: "Apr–Sep",
    groupSize: "2–10",
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=1400&q=85",
    featured: false,
    badge: "Hidden Gem",
    badgeColor: "#0891B2",
    shortDesc: "Sri Lanka's undiscovered east coast — turquoise water, near-empty beaches, and the world's fifth-largest natural harbour.",
    highlights: ["Pigeon Island snorkelling (coral reef & blacktip sharks)", "Fort Frederick & Koneswaram Temple", "Hot springs at Kanniya", "Whale watching (May–Oct)"],
  },
];

// ─── Main Page Component ──────────────────────────────────────────────────────
export default function DestinationsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const { ref: gridRef, inView: gridInView } = useInView(0.05);
  const { ref: ctaRef, inView: ctaInView } = useInView();
  const { ref: featuredRef, inView: featuredInView } = useInView();

  const featured = destinations.filter(d => d.featured);
  const filtered = destinations.filter(d => {
    const matchCat = activeCategory === "All" || d.category === activeCategory || d.tags.includes(activeCategory);
    const matchSearch = search === "" || d.name.toLowerCase().includes(search.toLowerCase()) || d.region.toLowerCase().includes(search.toLowerCase()) || d.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <main className="min-h-screen">
      <style>{`
        @keyframes slideUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        * { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration:0.01ms!important; transition-duration:0.01ms!important; } }
      `}</style>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden" style={{ backgroundColor: TEAL }}>
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10 bg-teal-300" />
        <div className="absolute -bottom-12 -left-12 w-64 h-64 rounded-full opacity-10 bg-teal-200" />
        <div className="relative z-10 max-w-4xl mx-auto text-center" style={{ animation: "slideUp 0.7s ease forwards" }}>
          <span className="inline-block text-teal-300 text-xs font-bold tracking-[0.2em] uppercase mb-5 border border-teal-400/30 px-4 py-1.5 rounded-full bg-teal-800/40">
            12 Destinations Across Sri Lanka
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Where Do You Want <span className="text-teal-300">to Go?</span>
          </h1>
          <p className="text-teal-100/75 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Every destination below has been personally scouted by our team. We only offer places we know intimately — and can take you to confidently.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-[56px] z-30 bg-white border-b border-teal-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative w-full sm:w-64">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-400"><SearchIcon /></span>
            <input
              type="text"
              placeholder="Search destinations..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-teal-100 focus:border-teal-400 outline-none text-sm text-teal-900 transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-0.5 flex-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                  activeCategory === cat
                    ? "text-white scale-105 shadow-md"
                    : "text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200"
                }`}
                style={activeCategory === cat ? { backgroundColor: TEAL } : {}}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white">
        {/* Featured Destinations */}
        {activeCategory === "All" && search === "" && (
          <section className="py-20 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-14">
                <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Editor&apos;s Picks</span>
                <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Top <span style={{ color: TEAL }}>Destinations</span>
                </h2>
              </div>
              <div className="space-y-10" ref={featuredRef}>
                {featured.map((dest, i) => (
                  <div key={dest.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-xl transition-all duration-700 ${featuredInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
                    <div className={`relative h-72 lg:h-auto overflow-hidden ${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                      <img src={dest.heroImage} alt={dest.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-teal-950/60 to-transparent" />
                      <span className="absolute top-5 left-5 text-white text-xs font-bold px-3 py-1.5 rounded-full" style={{ backgroundColor: dest.badgeColor }}>{dest.badge}</span>
                      <div className="absolute bottom-5 left-5 flex items-center gap-2">
                        <div className="flex gap-0.5 text-yellow-400">{[1,2,3,4,5].map(s => <StarIcon key={s} />)}</div>
                        <span className="text-white text-xs font-semibold">{dest.rating} ({dest.reviews} reviews)</span>
                      </div>
                    </div>
                    <div className={`bg-white p-8 md:p-10 flex flex-col justify-center ${i % 2 !== 0 ? "lg:order-1" : ""}`}>
                      <p className="text-teal-500 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <MapPinIcon />{dest.region} · {dest.province} Province
                      </p>
                      <h3 className="font-bold text-3xl text-teal-950 mb-3 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {dest.name}
                      </h3>
                      <p className="text-teal-700/70 leading-relaxed mb-6">{dest.shortDesc}</p>
                      <ul className="space-y-2 mb-6">
                        {dest.highlights.map(h => (
                          <li key={h} className="flex items-start gap-2.5 text-sm text-teal-800">
                            <span className="mt-0.5 w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center text-teal-600" style={{ backgroundColor: "#CDEDF0" }}>
                              <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                            </span>
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="flex gap-5 text-sm text-teal-600/70 mb-6 p-4 bg-teal-50 rounded-xl border border-teal-100">
                        <div><span className="font-bold text-teal-950 block">{dest.duration}</span><span className="text-xs">Duration</span></div>
                        <div className="w-px bg-teal-200" />
                        <div><span className="font-bold text-teal-950 block">{dest.groupSize}</span><span className="text-xs">Group Size</span></div>
                        <div className="w-px bg-teal-200" />
                        <div><span className="font-bold text-teal-950 block">{dest.bestTime}</span><span className="text-xs">Best Time</span></div>
                        <div className="w-px bg-teal-200" />
                        <div><span className="font-bold text-teal-950 block">from ${dest.price}</span><span className="text-xs">Per Person</span></div>
                      </div>
                      <div className="flex gap-3">
                        <Link href="/contact" className="flex-1 flex items-center justify-center gap-2 text-white font-bold py-3.5 rounded-xl text-sm transition-all hover:gap-3 hover:scale-[1.02]"
                          style={{ backgroundColor: CORAL }}
                          onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)}
                          onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
                          Plan This Trip <ArrowIcon />
                        </Link>
                        <Link href="/packages" className="px-5 flex items-center justify-center border-2 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02]"
                          style={{ borderColor: TEAL, color: TEAL }}
                          onMouseEnter={e => { e.currentTarget.style.backgroundColor = TEAL; e.currentTarget.style.color = "white"; }}
                          onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = TEAL; }}>
                          View Packages
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Grid Section */}
        <section className="py-16 px-6" style={{ backgroundColor: activeCategory === "All" && search === "" ? SAND : "white" }}>
          <div className="max-w-7xl mx-auto">
            {activeCategory === "All" && search === "" && (
              <div className="text-center mb-14">
                <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Explore More</span>
                <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  All <span style={{ color: TEAL }}>Destinations</span>
                </h2>
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-5xl mb-4">🗺️</p>
                <p className="text-teal-950 font-bold text-xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>No destinations found</p>
                <p className="text-teal-600/60 mb-6">Try a different category or search term.</p>
                <button onClick={() => { setActiveCategory("All"); setSearch(""); }}
                  className="text-white font-semibold px-6 py-3 rounded-full text-sm transition-all hover:scale-105"
                  style={{ backgroundColor: TEAL }}>
                  Show All Destinations
                </button>
              </div>
            ) : (
              <>
                <p className="text-teal-600/60 text-sm mb-6">{filtered.length} destination{filtered.length !== 1 ? "s" : ""} found</p>
                <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map((dest, i) => (
                    <div key={dest.id} className={`group rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 bg-white flex flex-col ${gridInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`} style={{ transitionDelay: `${(i % 6) * 70}ms` }}>
                      <div className="relative h-56 overflow-hidden">
                        <img src={dest.image} alt={dest.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-teal-950/85 via-teal-950/10 to-transparent" />
                        <span className="absolute top-3 left-3 text-white text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: dest.badgeColor }}>
                          {dest.badge}
                        </span>
                        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-full">
                          <span className="text-yellow-400"><StarIcon /></span> {dest.rating}
                        </div>
                        <div className="absolute bottom-3 right-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-3 py-1.5">
                          <span className="text-white font-bold text-sm">from ${dest.price}</span>
                          <span className="text-teal-200/70 text-xs">/person</span>
                        </div>
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <p className="text-teal-500 text-xs font-semibold flex items-center gap-1"><span className="text-teal-400"><MapPinIcon /></span>{dest.region}</p>
                            <h3 className="text-teal-950 font-bold text-lg leading-snug mt-0.5" style={{ fontFamily: "'Playfair Display', serif" }}>{dest.name}</h3>
                          </div>
                        </div>
                        <p className="text-teal-700/65 text-sm leading-relaxed mb-4 flex-1">{dest.shortDesc}</p>
                        <div className="flex gap-4 text-xs text-teal-600/70 mb-4 border-t border-teal-50 pt-3">
                          <span className="flex items-center gap-1"><ClockIcon />{dest.duration}</span>
                          <span className="flex items-center gap-1"><UsersIcon />{dest.groupSize}</span>
                          <span className="font-medium text-teal-600">{dest.difficulty}</span>
                        </div>
                        <div className="flex gap-1.5 flex-wrap mb-4">
                          {dest.tags.map(tag => (
                            <span key={tag} className="text-teal-700 text-[10px] font-bold bg-teal-50 border border-teal-100 px-2 py-0.5 rounded-full">{tag}</span>
                          ))}
                        </div>
                        <Link href="/contact" className="w-full flex items-center justify-center gap-2 text-white font-semibold py-3 rounded-xl text-sm transition-all hover:gap-3"
                          style={{ backgroundColor: CORAL }}
                          onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)}
                          onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
                          Plan This Trip <ArrowIcon />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </div>

      {/* CTA Banner */}
      <section className="py-20 px-6" style={{ backgroundColor: TEAL }}>
        <div ref={ctaRef} className={`max-w-3xl mx-auto text-center transition-all duration-700 ${ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="font-bold text-3xl md:text-4xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Can&apos;t Decide? <span className="text-teal-300">We Can Help.</span>
          </h2>
          <p className="text-teal-200/70 mb-8 max-w-xl mx-auto">
            Tell us how long you have, what kind of traveller you are, and your budget. We&apos;ll build a route that covers the best of the island in the time you have.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-full text-sm transition-all hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: CORAL }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
              Build My Itinerary <ArrowIcon />
            </Link>
            <Link href="/packages" className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-sm border-2 border-white/30 text-white hover:bg-white/10 transition-all">
              Browse Packages
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
