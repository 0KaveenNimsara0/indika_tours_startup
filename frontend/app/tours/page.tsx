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
const ArrowIcon    = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>;
const CheckIcon    = () => <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/></svg>;
const ClockIcon    = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>;
const StarIcon     = () => <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>;
const UsersIcon    = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>;
const MapPinIcon   = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>;
const ChevronDown  = () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>;
const WhatsappIcon = () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>;

// ─── Data ─────────────────────────────────────────────────────────────────────
const filters = ["All", "Short (1–5 days)", "Medium (6–10 days)", "Long (11–14 days)", "Adventure", "Cultural", "Coastal", "Honeymoon"];

const tours = [
  {
    id: "pearl-south",
    name: "Pearl of the South",
    tagline: "Sri Lanka's southern coast, unhurried.",
    days: 7, nights: 6,
    price: 1290,
    originalPrice: null,
    rating: 4.9, reviews: 186,
    badge: "Most Popular", badgeColor: CORAL,
    category: ["Medium (6–10 days)", "Coastal"],
    image: "https://images.unsplash.com/photo-1586861203927-800a5acdce4d?w=900&q=80",
    destinations: ["Colombo", "Galle Fort", "Unawatuna", "Mirissa", "Weligama", "Koggala"],
    shortDesc: "Seven days along Sri Lanka's most beautiful coastline — from the Dutch ramparts of Galle to whale-watching off Mirissa, sunset surf at Weligama, and a twilight boat ride through the mangroves.",
    includes: ["6 nights boutique accommodation", "Private AC vehicle & driver throughout", "All breakfasts + 3 seafood dinners", "Whale-watching boat trip (Mirissa)", "Sunset kayak through Koggala mangroves", "English-speaking guide throughout", "All entrance fees", "Airport pick-up & drop-off"],
    excludes: ["International flights", "Travel insurance", "Personal expenses", "Lunch & 3 dinners"],
    itinerary: [
      { day: 1, title: "Arrival → Colombo → Galle", desc: "Airport pick-up, coastal drive south, check in to your boutique hotel inside Galle Fort. Evening walk on the ramparts at sunset." },
      { day: 2, title: "Galle Fort & Unawatuna", desc: "Morning exploration of Galle Fort's Dutch streets, church, and lighthouse. Afternoon at Unawatuna beach." },
      { day: 3, title: "Mirissa — Whale Watching", desc: "5:30am departure for the blue whale watching boat. Return for breakfast, afternoon free at Mirissa beach." },
      { day: 4, title: "Weligama — Surf Lesson", desc: "Beginner surf lesson at Weligama Bay — the best learning beach in Sri Lanka. Afternoon at leisure." },
      { day: 5, title: "Koggala Lake & Secret Beach", desc: "Morning boat ride through Koggala's cinnamon island mangroves. Afternoon at a hidden cove east of Mirissa." },
      { day: 6, title: "Seafood Dinner & Leisure", desc: "Free morning for beach time. Evening private seafood dinner arranged at a local fishing family's table." },
      { day: 7, title: "Return to Colombo — Departure", desc: "Coastal drive north, optional Colombo city stop. Transfer to Bandaranaike International Airport." },
    ],
  },
  {
    id: "cultural-expedition",
    name: "Cultural Triangle Expedition",
    tagline: "Three UNESCO cities. Twenty centuries of history.",
    days: 10, nights: 9,
    price: 1750,
    originalPrice: null,
    rating: 4.9, reviews: 142,
    badge: "Bestseller", badgeColor: TEAL,
    category: ["Medium (6–10 days)", "Cultural"],
    image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=900&q=80",
    destinations: ["Colombo", "Dambulla", "Sigiriya", "Polonnaruwa", "Anuradhapura", "Kandy"],
    shortDesc: "Ten days through Sri Lanka's Cultural Triangle with our resident historian guide — Sigiriya at dawn, the sacred city of Anuradhapura, Polonnaruwa's medieval streets, and a Kandyan dance finale in Kandy.",
    includes: ["9 nights heritage accommodation", "Private vehicle & driver throughout", "All breakfasts", "Expert historian guide (20 years on-site experience)", "All cultural site entrance fees", "Kandyan dance performance with dinner", "Dambulla cave temple visit", "Ayurveda spa session (1hr)"],
    excludes: ["International flights", "Travel insurance", "Lunches & dinners (except breakfast)", "Personal shopping"],
    itinerary: [
      { day: 1, title: "Arrival → Dambulla", desc: "Airport transfer, drive to Dambulla. Evening visit to the Golden Temple Museum." },
      { day: 2, title: "Dambulla Cave Temples", desc: "Morning visit to the five UNESCO cave temples — 157 Buddha statues, 2,100 sqm of ceiling murals. Afternoon: Sigiriya preview walk." },
      { day: 3, title: "Sigiriya — Dawn Climb", desc: "5:30am start to beat the crowds. Climb the lion's paw staircase, view the frescoes, panoramic sunrise from the summit." },
      { day: 4, title: "Polonnaruwa Ancient City", desc: "Full day with our historian guide at the 12th-century medieval capital — Gal Vihara rock Buddhas, Lotus Pond, Royal Palace ruins." },
      { day: 5, title: "Anuradhapura Sacred City", desc: "Sri Lanka's first capital. The 2,300-year-old Sri Maha Bodhi tree, Ruwanwelisaya dagoba, and sacred moonstone carvings." },
      { day: 6, title: "Ritigala Forest Monastery", desc: "Off-the-beaten-track visit to Ritigala — an ancient monastery hidden in a nature reserve, unknown to most tourists." },
      { day: 7, title: "Drive to Kandy — En Route Stops", desc: "Scenic drive through Matale spice gardens. Afternoon arrival in Kandy. Temple of the Sacred Tooth Relic." },
      { day: 8, title: "Kandy & Royal Botanical Gardens", desc: "Morning at Peradeniya Botanical Gardens. Afternoon cooking class with a Kandyan family. Evening: traditional dance show." },
      { day: 9, title: "Knuckles Range Day Walk", desc: "Half-day guided walk in the Knuckles mountain range with a local naturalist. Afternoon spa at the hotel." },
      { day: 10, title: "Kandy → Colombo → Departure", desc: "Morning train or road transfer to Colombo. Airport transfer for international departure." },
    ],
  },
  {
    id: "island-grand-tour",
    name: "Island Grand Tour",
    tagline: "All of Sri Lanka. Fourteen days.",
    days: 14, nights: 13,
    price: 2490,
    originalPrice: 2800,
    rating: 5.0, reviews: 97,
    badge: "Premium", badgeColor: "#7C3AED",
    category: ["Long (11–14 days)", "Cultural", "Coastal"],
    image: "https://images.unsplash.com/photo-1609668009952-c89a01f62cd5?w=900&q=80",
    destinations: ["Colombo", "Sigiriya", "Polonnaruwa", "Kandy", "Ella", "Yala", "Mirissa", "Galle"],
    shortDesc: "The complete Sri Lanka experience — ancient cities, misty tea hills, leopard safaris, whale watching, and the south coast's finest beaches. Crafted for travellers who want to genuinely know the island.",
    includes: ["13 nights hand-picked accommodation (mix of boutique & heritage)", "Private vehicle & driver throughout", "All breakfasts + 5 dinners", "Dedicated personal guide full-time", "All entrance fees & site tickets", "Blue whale watching (Mirissa)", "Yala safari (morning & evening drives)", "Ella Rock sunrise hike", "Tea factory tour & tasting", "Airport transfers (arrival & departure)", "24/7 WhatsApp support"],
    excludes: ["International flights", "Travel insurance", "Personal expenses", "Lunches (8 days)"],
    itinerary: [
      { day: 1, title: "Arrival → Colombo", desc: "Airport welcome, Colombo city overview, check in to Cinnamon Grand or equivalent." },
      { day: 2, title: "Colombo → Dambulla", desc: "Drive to the Cultural Triangle via pineapple country. Afternoon: Golden Temple, Dambulla cave preview." },
      { day: 3, title: "Sigiriya Dawn Climb", desc: "Pre-dawn departure, summit at sunrise. Afternoon: Pidurangala Rock — better views, half the crowds." },
      { day: 4, title: "Polonnaruwa", desc: "Full day at the 12th-century capital with our historian guide. Gal Vihara, Lotus Pond, Parakrama Samudra reservoir." },
      { day: 5, title: "Anuradhapura", desc: "Sri Lanka's first city. Sacred Bodhi tree, Ruwanwelisaya dagoba, Isurumuniya temple carvings." },
      { day: 6, title: "Kandy & The Temple of the Tooth", desc: "Drive south to Kandy. Sacred Tooth Relic temple, evening Kandyan dance performance." },
      { day: 7, title: "Kandy → Ella by Train", desc: "The most scenic train journey in Asia — 6 hours through tea country. Ella arrival, Nine Arch Bridge at dusk." },
      { day: 8, title: "Ella Rock & Tea Country", desc: "3-hour sunrise hike up Ella Rock. Afternoon: tea estate tour, factory visit, and tasting session." },
      { day: 9, title: "Ella → Yala", desc: "Drive through the south. Afternoon arrival at the eco-camp. Evening guided walk." },
      { day: 10, title: "Yala National Park Safari", desc: "Full day: morning safari (5:30am leopard activity peak) + afternoon game drive. Leopard, elephant, sloth bear." },
      { day: 11, title: "Yala → Mirissa", desc: "Coastal drive west. Afternoon at Mirissa beach. Seafood dinner by the water." },
      { day: 12, title: "Blue Whale Watching", desc: "5:30am boat departure. Blue whales, sperm whales, and spinner dolphins. Return for late breakfast." },
      { day: 13, title: "Galle Fort & South Coast", desc: "Drive to Galle. Guided Fort walk, Dutch Reformed Church, hidden boutiques on Pedlar Street. Sunset on the ramparts." },
      { day: 14, title: "Galle → Colombo → Departure", desc: "Coastal drive north. Optional Colombo shopping. Airport transfer for international departure." },
    ],
  },
  {
    id: "honeymoon",
    name: "Honeymoon in Paradise",
    tagline: "Private. Romantic. Unforgettable.",
    days: 9, nights: 8,
    price: 1980,
    originalPrice: null,
    rating: 5.0, reviews: 64,
    badge: "Honeymoon", badgeColor: "#BE185D",
    category: ["Medium (6–10 days)", "Honeymoon", "Coastal"],
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80",
    destinations: ["Colombo", "Kandy", "Ella", "Mirissa", "Galle"],
    shortDesc: "Designed for two. Rooftop dinners above Galle Fort, a private tea-country bungalow in Ella, whale watching in the morning and a beach sundowner in the evening. Every detail arranged in advance.",
    includes: ["8 nights romantic boutique hotels (hand-picked, adults-preferred)", "Private vehicle & driver throughout", "All breakfasts + 4 private dinners (candlelit)", "Couples Ayurveda spa session (1.5hrs)", "Sunrise hot-air balloon over Dambulla (optional upgrade)", "Private whale-watching boat charter", "Flower-decorated room on arrival nights (3)", "Personal guide + 24/7 support"],
    excludes: ["International flights", "Travel insurance", "Personal expenses", "Lunches"],
    itinerary: [
      { day: 1, title: "Arrival → Colombo", desc: "Private airport welcome, champagne in the vehicle. Check-in to a Colombo boutique hotel. Rooftop dinner." },
      { day: 2, title: "Colombo → Kandy", desc: "Scenic drive through rubber estates. Kandy arrival, Temple of the Tooth visit. Private dinner by Kandy Lake." },
      { day: 3, title: "Kandy Couple's Day", desc: "Royal Botanical Gardens morning walk. Afternoon: couples Ayurveda spa session. Evening: Kandyan fire-dance show." },
      { day: 4, title: "Kandy → Ella by Train", desc: "The most romantic train in Asia — 6 hours through misty tea country. Private compartment reserved." },
      { day: 5, title: "Ella — Tea & Sunsets", desc: "Private bungalow day. Optional Ella Rock sunrise hike (guided). Afternoon tea-tasting. Candlelit dinner in the garden." },
      { day: 6, title: "Ella → Mirissa", desc: "Coastal drive through the south. Private beach check-in. Sunset cruise on a traditional catamaran." },
      { day: 7, title: "Whale Watching — Private Charter", desc: "Private boat (no shared groups) for blue whale watching. Return for brunch. Afternoon beach leisure." },
      { day: 8, title: "Galle Fort", desc: "Drive to Galle. Guided private fort tour. Evening champagne on the ramparts. Final candlelit dinner inside the fort walls." },
      { day: 9, title: "Galle → Colombo → Departure", desc: "Relaxed coastal drive. Colombo airport transfer for international departure." },
    ],
  },
  {
    id: "adventure-rush",
    name: "Sri Lanka Adventure Rush",
    tagline: "For those who travel to feel alive.",
    days: 6, nights: 5,
    price: 890,
    originalPrice: null,
    rating: 4.8, reviews: 88,
    badge: "Adventure", badgeColor: CORAL,
    category: ["Short (1–5 days)", "Adventure"],
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900&q=80",
    destinations: ["Colombo", "Kitulgala", "Ella", "Knuckles Range", "Mirissa"],
    shortDesc: "White-water rafting, cliff jumping, Ella Rock summit, a Knuckles mountain bike trail, and a final day diving off Mirissa reef. Five days of non-stop adrenaline in one of Asia's most underrated adventure destinations.",
    includes: ["5 nights adventure lodges & eco-camps", "Private transport throughout", "All breakfasts + 2 dinners", "White-water rafting (Grade 3–4, Kitulgala)", "Cliff jumping & jungle trek", "Guided Ella Rock hike", "Knuckles mountain bike trail with guide", "Snorkelling off Mirissa reef"],
    excludes: ["International flights", "Travel insurance", "Personal expenses", "Other meals"],
    itinerary: [
      { day: 1, title: "Arrival → Kitulgala", desc: "Airport pick-up, drive to Kitulgala river camp. Afternoon safety briefing and camp orientation." },
      { day: 2, title: "White-Water Rafting & Cliff Jumping", desc: "Morning: Grade 3–4 rafting on the Kelani River. Afternoon: jungle trek to cliff-jumping pools. Bridge on the River Kwai location." },
      { day: 3, title: "Kitulgala → Ella", desc: "Drive through the hill country. Afternoon rest. Evening: Nine Arch Bridge at dusk." },
      { day: 4, title: "Ella Rock Sunrise + Knuckles Bike", desc: "3am wake-up, Ella Rock summit at sunrise. Afternoon transfer to Knuckles Range for a 2hr mountain bike descent." },
      { day: 5, title: "Knuckles → Mirissa", desc: "Coastal drive south. Snorkelling at Mirissa reef. Optional cliff dive at Parrot Rock." },
      { day: 6, title: "Mirissa → Departure", desc: "Free morning for beach time. Airport transfer (3.5hr drive north)." },
    ],
  },
  {
    id: "short-escape",
    name: "Long Weekend Escape",
    tagline: "The best of Sri Lanka in four days.",
    days: 4, nights: 3,
    price: 520,
    originalPrice: null,
    rating: 4.7, reviews: 113,
    badge: "Short Break", badgeColor: "#0891B2",
    category: ["Short (1–5 days)", "Cultural", "Coastal"],
    image: "https://images.unsplash.com/photo-1624813577713-6a1396218f64?w=900&q=80",
    destinations: ["Colombo", "Galle Fort", "Mirissa", "Sigiriya"],
    shortDesc: "Four days, three highlights — Sigiriya Rock at dawn, Galle Fort at sunset, and whale watching off Mirissa. Perfect for travellers who have limited time but want the real Sri Lanka experience.",
    includes: ["3 nights boutique accommodation", "Private vehicle & driver throughout", "All breakfasts", "Sigiriya Rock entrance & guide", "Whale-watching boat trip", "Galle Fort guided walk", "Airport transfers"],
    excludes: ["International flights", "Travel insurance", "All meals except breakfast"],
    itinerary: [
      { day: 1, title: "Arrival → Sigiriya", desc: "Airport pick-up, drive north. Late afternoon arrival at Sigiriya eco-lodge. Sunset viewing from grounds." },
      { day: 2, title: "Sigiriya Dawn → Galle", desc: "Pre-dawn Sigiriya climb. Descent by 8am, drive south along the coast. Galle Fort arrival in time for the sunset walk." },
      { day: 3, title: "Whale Watching → Mirissa", desc: "5:30am boat, blue whales and dolphins. Late breakfast. Afternoon free at Mirissa beach." },
      { day: 4, title: "Mirissa → Colombo → Departure", desc: "Relaxed coastal drive north. Colombo optional stop. Airport transfer." },
    ],
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ToursPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [itinOpenCards, setItinOpenCards] = useState<Record<string, boolean>>({});

  const toggleExpanded = (id: string) => setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleItin = (id: string) => setItinOpenCards(prev => ({ ...prev, [id]: !prev[id] }));

  const { ref: gridRef, inView: gridInView } = useInView(0.05);
  const { ref: ctaRef, inView: ctaInView } = useInView();

  const filtered = tours.filter(t =>
    activeFilter === "All" || t.category.includes(activeFilter)
  );

  return (
    <main className="min-h-screen">
      <style>{`
        @keyframes slideUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        * { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration:0.01ms!important; transition-duration:0.01ms!important; } }
      `}</style>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden" style={{ backgroundColor: TEAL }}>
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10 bg-teal-300" />
        <div className="absolute bottom-0 left-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 60" fill="none" preserveAspectRatio="none" className="w-full">
            <path d="M0 30C360 60 1080 0 1440 30V60H0V30Z" fill="white" fillOpacity="0.06" />
          </svg>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center" style={{ animation: "slideUp 0.7s ease forwards" }}>
          <span className="inline-block text-teal-300 text-xs font-bold tracking-[0.2em] uppercase mb-5 border border-teal-400/30 px-4 py-1.5 rounded-full bg-teal-800/40">
            6 Curated Tours · Fully Customisable
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Find Your Perfect <span className="text-teal-300">Tour Package</span>
          </h1>
          <p className="text-teal-100/75 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
            Every package is a starting point. We reshape them around your pace, interests, and budget — no extra charge for customisation.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            {["Free itinerary revisions", "No deposit to enquire", "24/7 guide support", "Licensed since 2006"].map(f => (
              <span key={f} className="flex items-center gap-1.5 text-teal-200/80 bg-teal-800/30 px-4 py-1.5 rounded-full border border-teal-600/30">
                <span className="text-teal-300">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/></svg>
                </span>
                {f}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="sticky top-[56px] z-30 bg-white border-b border-teal-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto">
          {filters.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${activeFilter === f ? "text-white scale-105 shadow-md" : "text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200"}`}
              style={activeFilter === f ? { backgroundColor: TEAL } : {}}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🧭</p>
              <p className="font-bold text-xl text-teal-950 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>No packages match this filter</p>
              <p className="text-teal-600/60 mb-6">Try another category or contact us for a fully custom package.</p>
              <button onClick={() => setActiveFilter("All")} className="text-white font-semibold px-6 py-3 rounded-full text-sm hover:scale-105 transition-all" style={{ backgroundColor: TEAL }}>
                Show All Packages
              </button>
            </div>
          ) : (
            <>
              <p className="text-teal-600/60 text-sm mb-8">{filtered.length} package{filtered.length !== 1 ? "s" : ""} available</p>
              
              <div ref={gridRef} className="space-y-8">
                {filtered.map((tour, idx) => {
                  const expanded = !!expandedCards[tour.id];
                  const itinOpen = !!itinOpenCards[tour.id];

                  return (
                    <div
                      key={tour.id}
                      className={`bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 border-2 ${expanded ? "border-teal-400" : "border-transparent"} ${gridInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
                      style={{ transitionDelay: `${(idx % 3) * 100}ms` }}
                    >
                      {/* Image */}
                      <div className="relative h-64 overflow-hidden">
                        <img src={tour.image} alt={tour.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 via-teal-950/20 to-transparent" />

                        {/* Badge */}
                        <span className="absolute top-4 left-4 text-white text-xs font-bold px-3 py-1.5 rounded-full" style={{ backgroundColor: tour.badgeColor }}>
                          {tour.badge}
                        </span>

                        {/* Original price strikethrough */}
                        {tour.originalPrice && (
                          <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm rounded-xl px-3 py-1.5 text-right">
                            <span className="text-teal-300/70 text-xs line-through block">${tour.originalPrice.toLocaleString()}</span>
                            <span className="text-white font-bold text-sm">${tour.price.toLocaleString()}</span>
                          </div>
                        )}

                        {/* Bottom info */}
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex gap-0.5 text-yellow-400">{[1,2,3,4,5].map(s => <StarIcon key={s} />)}</div>
                            <span className="text-white text-xs font-semibold">{tour.rating} ({tour.reviews} reviews)</span>
                          </div>
                          <h3 className="text-white font-bold text-2xl leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                            {tour.name}
                          </h3>
                          <p className="text-teal-200/80 text-sm italic">{tour.tagline}</p>
                        </div>
                      </div>

                      {/* Body */}
                      <div className="p-7">
                        {/* Meta strip */}
                        <div className="flex flex-wrap gap-4 text-sm text-teal-600/80 mb-5 pb-5 border-b border-teal-100">
                          <span className="flex items-center gap-1.5 font-medium"><ClockIcon />{tour.days} Days / {tour.nights} Nights</span>
                          <span className="flex items-center gap-1.5"><UsersIcon />2–12 People</span>
                          <span className="flex items-center gap-1.5"><MapPinIcon />{tour.destinations.length} destinations</span>
                          <span className="ml-auto font-bold text-teal-950 text-lg">
                            from <span style={{ color: CORAL }}>${tour.price.toLocaleString()}</span>
                            <span className="text-teal-600/50 text-xs font-normal">/person</span>
                          </span>
                        </div>

                        {/* Destinations chips */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {tour.destinations.map((d, i) => (
                            <span key={d} className="text-xs text-teal-700 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-full flex items-center gap-1">
                              {i < tour.destinations.length - 1 ? `${d} →` : d}
                            </span>
                          ))}
                        </div>

                        <p className="text-teal-700/70 text-sm leading-relaxed mb-5">{tour.shortDesc}</p>

                        {/* Expandable details */}
                        <div style={{ overflow: "hidden", maxHeight: expanded ? "1200px" : "0", transition: "max-height 0.5s ease", opacity: expanded ? 1 : 0 }}>
                          <div className="space-y-6 mb-6">
                            {/* Includes */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                              <div>
                                <p className="text-teal-800 text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                  <span className="text-teal-500"><CheckIcon /></span> What&apos;s Included
                                </p>
                                <ul className="space-y-2">
                                  {tour.includes.map(item => (
                                    <li key={item} className="flex items-start gap-2 text-sm text-teal-700">
                                      <span className="text-teal-500 mt-0.5 flex-shrink-0"><CheckIcon /></span>{item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="text-teal-800 text-xs font-bold uppercase tracking-wider mb-3 text-red-400">✕ Not Included</p>
                                <ul className="space-y-2">
                                  {tour.excludes.map(item => (
                                    <li key={item} className="flex items-start gap-2 text-sm text-teal-600/60">
                                      <span className="text-red-300 mt-0.5 flex-shrink-0">✕</span>{item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Day-by-day itinerary accordion */}
                            <div>
                              <button
                                className="w-full flex items-center justify-between text-left py-3 border-t border-teal-100"
                                onClick={() => toggleItin(tour.id)}
                              >
                                <span className="text-teal-800 text-xs font-bold uppercase tracking-wider">Day-by-Day Itinerary</span>
                                <span className={`text-teal-500 transition-transform duration-300 ${itinOpen ? "rotate-180" : ""}`}><ChevronDown /></span>
                              </button>
                              <div style={{ overflow: "hidden", maxHeight: itinOpen ? "1200px" : "0", transition: "max-height 0.4s ease" }}>
                                <div className="space-y-3 pt-2">
                                  {tour.itinerary.map(day => (
                                    <div key={day.day} className="flex gap-4 p-4 rounded-xl bg-teal-50 border border-teal-100">
                                      <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold shadow"
                                        style={{ background: `linear-gradient(135deg, ${TEAL}, #0A4F4F)`, fontFamily: "'Playfair Display', serif" }}>
                                        {day.day}
                                      </div>
                                      <div>
                                        <p className="text-teal-950 font-semibold text-sm">{day.title}</p>
                                        <p className="text-teal-700/65 text-xs leading-relaxed mt-0.5">{day.desc}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action row */}
                        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-teal-100">
                          <button
                            onClick={() => toggleExpanded(tour.id)}
                            className="flex items-center justify-center gap-1.5 text-teal-600 font-semibold text-sm hover:text-teal-800 transition-colors"
                          >
                            <span className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}><ChevronDown /></span>
                            {expanded ? "Hide details" : "View full details"}
                          </button>
                          <div className="flex gap-3 sm:ml-auto">
                            <a
                              href="https://wa.me/94771234567"
                              target="_blank" rel="noopener noreferrer"
                              className="flex items-center gap-1.5 font-semibold px-4 py-2.5 rounded-xl text-sm border-2 transition-all"
                              style={{ borderColor: "#25D366", color: "#25D366" }}
                              onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#25D366"; e.currentTarget.style.color = "white"; }}
                              onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#25D366"; }}
                            >
                              <WhatsappIcon /> Ask a Question
                            </a>
                            <Link
                              href={`/contact?tour=${tour.id}`}
                              className="flex items-center gap-1.5 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-all hover:scale-105 hover:gap-2"
                              style={{ backgroundColor: CORAL }}
                              onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)}
                              onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}
                            >
                              Book This Tour <ArrowIcon />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Custom Tour CTA */}
      <section className="py-20 px-6" style={{ backgroundColor: SAND }}>
        <div className="max-w-5xl mx-auto">
          <div
            ref={ctaRef}
            className={`bg-white rounded-3xl p-10 md:p-14 shadow-xl border-2 border-teal-100 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center transition-all duration-700 ${ctaInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div>
              <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">Don&apos;t See What You Need?</span>
              <h2 className="font-bold text-3xl md:text-4xl text-teal-950 mt-2 mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Build a <span style={{ color: TEAL }}>Custom Tour</span> From Scratch
              </h2>
              <p className="text-teal-700/70 leading-relaxed mb-6">
                Our packages are starting points. If none quite match what you have in mind — a specific region, a family with kids, a tight 5-day window, a photography focus — just tell us. We build fully bespoke itineraries at no extra charge.
              </p>
              <ul className="space-y-2.5 mb-8">
                {["No extra cost for custom itineraries", "Unlimited revisions before you confirm", "Any combination of destinations", "Any duration, any budget level", "Solo, couple, family, or large group"].map(p => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-teal-800">
                    <span className="w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center text-teal-600" style={{ backgroundColor: "#CDEDF0" }}><CheckIcon /></span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 text-white font-bold px-7 py-3.5 rounded-full text-sm transition-all hover:scale-105 hover:gap-3"
                  style={{ backgroundColor: CORAL }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
                  Plan a Custom Tour <ArrowIcon />
                </Link>
                <a href="https://wa.me/94771234567" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-bold px-7 py-3.5 rounded-full text-sm border-2 transition-all"
                  style={{ borderColor: "#25D366", color: "#25D366" }}
                  onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#25D366"; e.currentTarget.style.color = "white"; }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#25D366"; }}>
                  <WhatsappIcon /> WhatsApp Us
                </a>
              </div>
            </div>
            <div className="relative h-64 lg:h-full min-h-[240px] rounded-2xl overflow-hidden shadow-lg">
              <img src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=800&q=80" alt="Custom tour" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-teal-950/40" />
              <div className="absolute bottom-5 left-5 right-5 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <p className="text-white font-bold text-sm">Average response time</p>
                <p className="text-teal-200 text-2xl font-black" style={{ fontFamily: "'Playfair Display', serif" }}>Under 4 hours</p>
                <p className="text-teal-300/70 text-xs">Mon–Sat, 8am–8pm IST</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
