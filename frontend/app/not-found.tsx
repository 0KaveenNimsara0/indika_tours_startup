"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CORAL, CORAL_DARK, TEAL, SAND } from "@/components/icons";

// ─── Icons ────────────────────────────────────────────────────────────────────
const ArrowIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);
const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);
const MapIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6-10l6-3m0 16l5.447-2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m0 13V7" />
  </svg>
);
const WhatsappIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

// ─── Animated floating particles ─────────────────────────────────────────────
function Particles() {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    setParticles([...Array(12)].map((_, i) => ({
      width: `${Math.random() * 60 + 20}px`,
      height: `${Math.random() * 60 + 20}px`,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      backgroundColor: i % 3 === 0 ? "#A8DADC" : i % 3 === 1 ? "#E76F51" : "#FFFFFF",
      animation: `float ${3 + (i % 4)}s ease-in-out ${i * 0.4}s infinite`,
    })));
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((style, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-20"
          style={style}
        />
      ))}
    </div>
  );
}

// ─── Animated 404 digits ─────────────────────────────────────────────────────
function AnimatedDigits() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div className="relative flex items-center justify-center gap-2 md:gap-4 mb-6">
      {/* 4 */}
      <span
        className="text-[120px] md:text-[180px] font-black leading-none select-none transition-all duration-700"
        style={{
          fontFamily: "'Playfair Display', serif",
          color: "transparent",
          WebkitTextStroke: "3px rgba(255,255,255,0.3)",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0) rotate(-3deg)" : "translateY(40px) rotate(-3deg)",
          transitionDelay: "0ms",
        }}
      >
        4
      </span>

      {/* Compass / Globe animation in the 0 */}
      <div
        className="relative flex items-center justify-center transition-all duration-700"
        style={{
          width: "clamp(100px, 18vw, 170px)",
          height: "clamp(100px, 18vw, 170px)",
          opacity: visible ? 1 : 0,
          transform: visible ? "scale(1)" : "scale(0.4)",
          transitionDelay: "150ms",
        }}
      >
        {/* Outer ring */}
        <div
          className="absolute inset-0 rounded-full border-4 border-white/20"
          style={{ animation: "spin 12s linear infinite" }}
        />
        {/* Middle ring */}
        <div
          className="absolute rounded-full border-2 border-teal-300/40"
          style={{
            inset: "12px",
            animation: "spin 8s linear infinite reverse",
          }}
        />
        {/* Island silhouette / centre */}
        <div
          className="w-20 h-20 md:w-28 md:h-28 rounded-full flex items-center justify-center text-4xl md:text-5xl shadow-2xl"
          style={{ background: `linear-gradient(135deg, ${TEAL}, #0A4F4F)` }}
        >
          🌴
        </div>
        {/* Orbiting dot */}
        <div
          className="absolute w-3 h-3 rounded-full bg-teal-300 shadow-lg"
          style={{
            top: "8px",
            left: "50%",
            marginLeft: "-6px",
            animation: "spin 4s linear infinite",
            transformOrigin: "6px 80px",
          }}
        />
      </div>

      {/* 4 */}
      <span
        className="text-[120px] md:text-[180px] font-black leading-none select-none transition-all duration-700"
        style={{
          fontFamily: "'Playfair Display', serif",
          color: "transparent",
          WebkitTextStroke: "3px rgba(255,255,255,0.3)",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0) rotate(3deg)" : "translateY(40px) rotate(3deg)",
          transitionDelay: "300ms",
        }}
      >
        4
      </span>
    </div>
  );
}

// ─── Quick links ─────────────────────────────────────────────────────────────
const quickLinks = [
  { label: "Go Home", href: "/", icon: <HomeIcon />, primary: true },
  { label: "Destinations", href: "/destinations", icon: <MapIcon />, primary: false },
  { label: "Packages", href: "/packages", icon: null, primary: false },
  { label: "Contact Us", href: "/contact", icon: null, primary: false },
  { label: "About Us", href: "/about", icon: null, primary: false },
];

const popularDestinations = [
  { name: "Sigiriya", href: "/destinations#sigiriya" },
  { name: "Mirissa", href: "/destinations#mirissa" },
  { name: "Ella", href: "/destinations#ella" },
  { name: "Galle Fort", href: "/destinations#galle" },
  { name: "Yala National Park", href: "/destinations#yala" },
];

// ─── Main 404 component ───────────────────────────────────────────────────────
export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
  }, []);

  return (
    <main className="min-h-screen" style={{ fontFamily: "'Inter', ui-sans-serif, system-ui" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@400;500;600;700&display=swap');
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-16px) scale(1.05); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.9); opacity: 0.7; }
          70% { transform: scale(1.15); opacity: 0; }
          100% { transform: scale(1.15); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; }
        }
      `}</style>

      <Navbar />

      {/* ── Hero 404 section ── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center px-6 py-32 overflow-hidden text-center"
        style={{ background: `linear-gradient(135deg, #0A2E2E 0%, ${TEAL} 50%, #0A4F4F 100%)` }}
      >
        <Particles />

        {/* Pulse rings behind the 0 */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="absolute rounded-full border border-teal-400/20"
              style={{
                width: `${300 + i * 120}px`,
                height: `${300 + i * 120}px`,
                animation: `pulse-ring 3s ease-out ${i * 0.8}s infinite`,
              }}
            />
          ))}
        </div>

        <div
          ref={contentRef}
          className="relative z-10 max-w-2xl mx-auto"
          style={{ animation: mounted ? "fadeIn 0.6s ease forwards" : "none", opacity: mounted ? 1 : 0 }}
        >
          {/* Badge */}
          <span
            className="inline-block text-teal-300 text-xs font-bold tracking-[0.2em] uppercase mb-8 border border-teal-400/30 px-4 py-1.5 rounded-full bg-teal-900/30 backdrop-blur-sm"
            style={{ animation: mounted ? "slideUp 0.6s ease 0.1s both" : "none" }}
          >
            Page Not Found
          </span>

          {/* Animated 404 */}
          <AnimatedDigits />

          {/* Headline */}
          <div style={{ animation: mounted ? "slideUp 0.7s ease 0.4s both" : "none" }}>
            <h1
              className="text-3xl md:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Looks like you&apos;ve wandered off the <span className="text-teal-300">map.</span>
            </h1>
            <p className="text-teal-100/70 text-base md:text-lg leading-relaxed mb-10 max-w-lg mx-auto">
              Even our best guides get lost sometimes. The page you&apos;re looking for doesn&apos;t exist — but Sri Lanka definitely does. Let&apos;s get you back on track.
            </p>
          </div>

          {/* Primary CTA buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            style={{ animation: mounted ? "slideUp 0.7s ease 0.55s both" : "none" }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-full text-sm transition-all hover:scale-105 hover:shadow-2xl hover:gap-3"
              style={{ backgroundColor: CORAL }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}
            >
              <HomeIcon /> Take Me Home
            </Link>
            <a
              href="https://wa.me/94771234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-sm border-2 border-white/30 text-white hover:bg-white/10 transition-all hover:scale-105"
            >
              <WhatsappIcon /> Chat with Us
            </a>
          </div>

          {/* Divider */}
          <div
            className="flex items-center gap-4 mb-8"
            style={{ animation: mounted ? "slideUp 0.7s ease 0.65s both" : "none" }}
          >
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-teal-300/60 text-xs uppercase tracking-widest">Or explore</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Quick nav links */}
          <div
            className="flex flex-wrap justify-center gap-3"
            style={{ animation: mounted ? "slideUp 0.7s ease 0.75s both" : "none" }}
          >
            {["Home", "Destinations", "Packages", "About", "Contact"].map((page) => (
              <a
                key={page}
                href={page === "Home" ? "/" : `/${page.toLowerCase()}`}
                className="text-teal-200/70 hover:text-white text-sm font-medium px-4 py-2 rounded-full border border-teal-600/30 hover:border-teal-400/60 hover:bg-teal-800/40 transition-all duration-200"
              >
                {page}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0 40C360 80 1080 0 1440 40V80H0V40Z" fill="white" fillOpacity="0.04" />
          </svg>
        </div>
      </section>

      {/* ── Popular destinations strip ── */}
      <section className="py-16 px-6" style={{ backgroundColor: SAND }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-teal-600 text-xs font-bold tracking-widest uppercase mb-8">
            While You&apos;re Here — Popular Destinations
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { name: "Sigiriya", emoji: "🏯", desc: "UNESCO Rock Fortress", image: "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=400&q=75" },
              { name: "Mirissa", emoji: "🐋", desc: "Whale Watching Coast", image: "https://images.unsplash.com/photo-1586861203927-800a5acdce4d?w=400&q=75" },
              { name: "Ella", emoji: "🍵", desc: "Tea Country Trails", image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=400&q=75" },
              { name: "Galle", emoji: "🏰", desc: "Dutch Colonial Fort", image: "https://images.unsplash.com/photo-1624813577713-6a1396218f64?w=400&q=75" },
              { name: "Yala", emoji: "🐆", desc: "Leopard Safari", image: "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=400&q=75" },
            ].map((dest, i) => (
              <a
                key={dest.name}
                href="/destinations"
                className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950/80 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <p className="text-white font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {dest.emoji} {dest.name}
                    </p>
                    <p className="text-teal-200/70 text-xs">{dest.desc}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="/destinations"
              className="inline-flex items-center gap-2 font-bold text-white px-8 py-4 rounded-full text-sm transition-all hover:scale-105 hover:shadow-lg"
              style={{ backgroundColor: TEAL }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#0A4F4F")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = TEAL)}
            >
              View All Destinations <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      {/* ── Help strip ── */}
      <section className="py-14 px-6 bg-white border-t border-teal-100">
        <div className="max-w-3xl mx-auto text-center">
          <p
            className="font-bold text-2xl text-teal-950 mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Still can&apos;t find what you&apos;re looking for?
          </p>
          <p className="text-teal-700/60 text-sm mb-6">
            Our team is one message away. WhatsApp us and we&apos;ll point you in the right direction — or just plan your trip right then and there.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <a
              href="https://wa.me/94771234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-white font-semibold px-7 py-3.5 rounded-full text-sm transition-all hover:scale-105"
              style={{ backgroundColor: "#25D366" }}
            >
              <WhatsappIcon /> WhatsApp Us
            </a>
            <a
              href="mailto:hello@indika-tours.lk"
              className="inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-full text-sm border-2 transition-all hover:scale-105"
              style={{ borderColor: TEAL, color: TEAL }}
              onMouseEnter={e => { e.currentTarget.style.backgroundColor = TEAL; e.currentTarget.style.color = "white"; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = TEAL; }}
            >
              hello@indika-tours.lk
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
