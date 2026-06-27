"use client";
import { useState, useEffect } from "react";


const Icons = {
  Menu: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>,
  Close: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>,
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const navLinks = [
    { name: "Home", href: "/" },
    {name: "Airport Transport", href: "/airport-transport"},
    { name: "Destinations", href: "/destinations" },
    { name: "Tours", href: "/tours" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-teal-950/96 backdrop-blur-md shadow-xl py-3" : "bg-transparent py-5"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3" onClick={() => {window.location.href = "/"}} style={{ cursor: "pointer" }}>
          <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-teal-950 text-sm" style={{ background: "linear-gradient(135deg,#A8DADC,#0D6E6E)" }}>IT</div>
          <span className="text-white font-bold text-xl tracking-wide" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Indika Tours</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(item => (
            <a key={item.name} href={item.href} className="text-teal-100/75 hover:text-white text-sm font-medium transition-colors duration-200 hover:underline underline-offset-4">{item.name}</a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+94771234567" className="text-teal-200 text-sm font-medium hover:text-white transition-colors">+94 77 123 4567</a>
          <a href="#contact" className="text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105" style={{ backgroundColor: "#E76F51" }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#CF5F43")} onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#E76F51")}>Plan My Trip</a>
        </div>
        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <Icons.Close /> : <Icons.Menu />}</button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-teal-950/98 backdrop-blur px-6 pb-8 pt-4 space-y-4">
          {navLinks.map(item => (
            <a key={item.name} href={item.href} onClick={() => setMenuOpen(false)} className="block text-teal-100/80 hover:text-white text-base py-2.5 border-b border-teal-800/40 font-medium">{item.name}</a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)} className="inline-block mt-3 text-white font-semibold px-6 py-3 rounded-full" style={{ backgroundColor: "#E76F51" }}>Plan My Trip</a>
        </div>
      )}
    </nav>
  );
}
