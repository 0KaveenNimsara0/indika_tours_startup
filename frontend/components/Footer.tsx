import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-teal-950 text-teal-400 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpeg" alt="Indika Tours Logo" className="w-10 h-10 object-contain rounded-full border border-teal-800" />
              <span className="text-white font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>Indika Tours</span>
            </div>
            <p className="text-teal-400/60 text-sm leading-relaxed max-w-xs mb-6">Sri Lanka&apos;s most trusted boutique travel partner since 2006. We go beyond itineraries to craft experiences that stay with you.</p>
            <div className="flex gap-4">
              {Object.entries({
                Facebook: "https://facebook.com",
                Instagram: "https://instagram.com",
                WhatsApp: "https://wa.me/94771234567",
                TripAdvisor: "https://tripadvisor.com"
              }).map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="text-teal-500/60 hover:text-teal-300 text-xs transition-colors">{name}</a>
              ))}
            </div>
          </div>
          {[
            { 
              title: "Explore", 
              links: [
                { name: "All Destinations", href: "/destinations" },
                { name: "Day Trips", href: "/#packages" },
                { name: "Multi-Day Tours", href: "/#packages" },
                { name: "Private Tours", href: "/tours" },
                { name: "Honeymoon Packages", href: "/#packages" }
              ] 
            },
            { 
              title: "Company", 
              links: [
                { name: "About Us", href: "/about" },
                { name: "Our Guides", href: "/about" },
                { name: "Testimonials", href: "/#testimonials" },
                { name: "Blog", href: "/contact" },
                { name: "Careers", href: "/contact" }
              ] 
            },
            { 
              title: "Legal", 
              links: [
                { name: "Privacy Policy", href: "/contact" },
                { name: "Terms of Service", href: "/contact" },
                { name: "Cookie Policy", href: "/contact" },
                { name: "Cancellation Policy", href: "/contact" }
              ] 
            },
          ].map(col => (
            <div key={col.title}>
              <p className="text-white font-semibold text-sm mb-4">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map(l => (
                  <li key={l.name}>
                    <Link href={l.href} className="text-teal-400/60 hover:text-white text-sm transition-colors">{l.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-teal-800/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-teal-600/50">
          <p>© {new Date().getFullYear()} Indika Tours (Pvt) Ltd. All rights reserved.</p>
          <p>Licensed by Sri Lanka Tourism Development Authority · Reg. No. TDA-2006-4827</p>
        </div>
      </div>
    </footer>
  );
}
