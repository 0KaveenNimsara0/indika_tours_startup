export default function Footer() {
  return (
    <footer className="bg-teal-950 text-teal-400 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-teal-950 text-sm" style={{ background: "linear-gradient(135deg,#A8DADC,#0D6E6E)" }}>IT</div>
              <span className="text-white font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>Indika Tours</span>
            </div>
            <p className="text-teal-400/60 text-sm leading-relaxed max-w-xs mb-6">Sri Lanka&apos;s most trusted boutique travel partner since 2006. We go beyond itineraries to craft experiences that stay with you.</p>
            <div className="flex gap-4">{["Facebook", "Instagram", "WhatsApp", "TripAdvisor"].map(s => <a key={s} href="#" className="text-teal-500/60 hover:text-teal-300 text-xs transition-colors">{s}</a>)}</div>
          </div>
          {[
            { title: "Explore", links: ["All Destinations", "Day Trips", "Multi-Day Tours", "Private Tours", "Honeymoon Packages"] },
            { title: "Company", links: ["About Us", "Our Guides", "Testimonials", "Blog", "Careers"] },
            { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Cancellation Policy"] },
          ].map(col => (
            <div key={col.title}>
              <p className="text-white font-semibold text-sm mb-4">{col.title}</p>
              <ul className="space-y-2.5">{col.links.map(l => <li key={l}><a href="#" className="text-teal-400/60 hover:text-white text-sm transition-colors">{l}</a></li>)}</ul>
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
