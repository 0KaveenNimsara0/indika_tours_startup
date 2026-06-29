"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { Icons, TEAL, SAND, CORAL, CORAL_DARK } from "@/components/icons";
import { useInView } from "@/lib/utils";

export default function AirportTransport() {
  const heroAnim = useInView();
  const whyUsAnim = useInView();
  const destAnim = useInView();
  const bookingAnim = useInView();
  const faqAnim = useInView();

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 px-6 overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop" alt="Airport Transfer" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-900/70 to-teal-950/50" />
        </div>
        <div ref={heroAnim.ref} className={`relative z-10 max-w-4xl mx-auto text-center transition-all duration-1000 ${heroAnim.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <span className="text-teal-200 font-bold tracking-[0.2em] text-sm uppercase mb-4 block">Airport Transfers in Sri Lanka</span>
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
            Safe, Comfortable & <span className="text-teal-200">Reliable</span> Airport Pickup
          </h1>
          <p className="text-teal-50 text-lg md:text-xl leading-relaxed opacity-90 max-w-3xl mx-auto mb-10">
            Start your Sri Lanka journey with a hassle-free airport transfer. Whether you're arriving for a relaxing beach holiday or an adventurous road trip, we ensure you reach your destination safely.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://wa.me/94771234567" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white font-semibold px-8 py-4 rounded-full text-base transition-transform hover:scale-105 shadow-lg shadow-coral-500/30" style={{ backgroundColor: CORAL }} onMouseEnter={e => e.currentTarget.style.backgroundColor = CORAL_DARK} onMouseLeave={e => e.currentTarget.style.backgroundColor = CORAL}>
              <Icons.Whatsapp /> WhatsApp Us Now
            </a>
            <a href="mailto:info@indikatours.com" className="inline-flex items-center gap-2 text-white font-semibold px-8 py-4 rounded-full text-base border border-teal-200/30 hover:bg-teal-800/40 backdrop-blur-sm transition-colors">
              Email Inquiry
            </a>
          </div>
        </div>
      </section>

      {/* 2. Why Choose Us */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div ref={whyUsAnim.ref} className={`text-center mb-16 transition-all duration-700 ${whyUsAnim.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">The Indika Difference</span>
            <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "var(--font-display)" }}>
              Why Choose <span style={{ color: TEAL }}>Our Service?</span>
            </h2>
            <p className="text-teal-700/80 max-w-2xl mx-auto mt-4 text-lg">We provide 24/7 private transfers from Bandaranaike International Airport (CMB) to any destination across Sri Lanka.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { title: "Private & Comfortable", desc: "Enjoy a clean, air-conditioned private vehicle exclusively for you.", icon: <Icons.Users /> },
              { title: "24/7 Airport Pickup", desc: "No matter what time your flight arrives, we're ready to welcome you.", icon: <Icons.Clock /> },
              { title: "Flight Monitoring", desc: "If your flight is delayed, we'll track it and adjust your pickup time.", icon: <Icons.Globe /> },
              { title: "Professional Drivers", desc: "Our experienced, English-speaking drivers ensure a safe journey.", icon: <Icons.Shield /> },
              { title: "Meet & Greet", desc: "Your driver will wait with a personalized name board at arrivals.", icon: <Icons.Star /> },
              { title: "No Hidden Charges", desc: "The price you receive is the price you pay. No surprises.", icon: <Icons.Check /> },
            ].map((feature, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-teal-100 hover:shadow-md transition-shadow">
                <div className="text-teal-600 mb-5">{feature.icon}</div>
                <h3 className="font-display text-xl font-bold text-teal-950 mb-2" style={{ fontFamily: "var(--font-display)" }}>{feature.title}</h3>
                <p className="text-teal-700/60 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Destinations & Included */}
      <section className="py-24 px-6" style={{ backgroundColor: SAND }}>
        <div className="max-w-7xl mx-auto">
          <div ref={destAnim.ref} className={`grid grid-cols-1 xl:grid-cols-2 gap-16 lg:gap-24 transition-all duration-700 ${destAnim.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div>
              <h2 className="font-bold text-3xl md:text-4xl text-teal-950 mb-6" style={{ fontFamily: "var(--font-display)" }}>Popular <span style={{ color: TEAL }}>Destinations</span></h2>
              <p className="text-teal-800/80 mb-8 leading-relaxed">We regularly provide airport transfers to the Southern coast, Hill country, and Cultural triangle. Popular routes include:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["Bentota", "Galle", "Hikkaduwa", "Mirissa", "Weligama", "Unawatuna", "Tangalle", "Kalutara", "Beruwala", "Ella & Kandy"].map(dest => (
                  <div key={dest} className="flex items-center gap-3">
                    <span className="text-teal-600"><Icons.MapPin /></span>
                    <span className="text-teal-900 font-medium">{dest}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-teal-100">
              <h3 className="font-bold text-2xl text-teal-950 mb-6" style={{ fontFamily: "var(--font-display)" }}>What's <span style={{ color: TEAL }}>Included?</span></h3>
              <ul className="space-y-4">
                {["Private Vehicle & Professional Driver", "Fuel & Parking Fees", "Expressway Charges (based on route)", "Luggage Assistance", "Air Conditioning", "Free Travel Advice"].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-teal-600" style={{ backgroundColor: "#CDEDF0" }}><Icons.Check /></span>
                    <span className="text-teal-800 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Booking Steps */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div ref={bookingAnim.ref} className={`text-center mb-16 transition-all duration-700 ${bookingAnim.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h2 className="font-bold text-4xl md:text-5xl text-teal-950 mt-2" style={{ fontFamily: "var(--font-display)" }}>
              Easy <span style={{ color: TEAL }}>Booking Process</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 relative">
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-teal-100 z-0"></div>
            {[
              { step: "01", title: "Send Details", desc: "Share your flight number, date, time, and destination." },
              { step: "02", title: "Get Quote", desc: "Receive a fast, no-obligation quotation from us." },
              { step: "03", title: "Confirm", desc: "Confirm your booking and vehicle choice." },
              { step: "04", title: "Meet Driver", desc: "Your driver will meet you at the airport arrivals hall." },
            ].map((s, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold text-white shadow-xl mb-6" style={{ backgroundColor: TEAL, fontFamily: "var(--font-display)" }}>{s.step}</div>
                <h4 className="font-bold text-lg text-teal-950 mb-2">{s.title}</h4>
                <p className="text-teal-600/70 text-sm max-w-[200px]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs */}
      <section className="py-24 px-6" style={{ backgroundColor: TEAL }}>
        <div className="max-w-4xl mx-auto">
          <div ref={faqAnim.ref} className={`text-center mb-16 transition-all duration-700 ${faqAnim.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <h2 className="font-bold text-3xl md:text-5xl text-white mt-2" style={{ fontFamily: "var(--font-display)" }}>
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="space-y-6">
            {[
              { q: "Is your airport transfer private?", a: "Yes. Every booking includes a private vehicle reserved exclusively for you." },
              { q: "What happens if my flight is delayed?", a: "No problem. We monitor your flight and adjust the pickup time accordingly at no extra charge." },
              { q: "Can I pay in cash?", a: "Yes. You can pay in cash upon arrival to your driver." },
              { q: "Can I book a return airport transfer?", a: "Absolutely. We provide both arrival and departure airport transfers." },
              { q: "Can I stop along the way?", a: "Yes. Short stops for food, supermarkets, or sightseeing can be arranged." },
            ].map((faq, i) => (
              <div key={i} className="bg-teal-900/30 rounded-2xl p-6 border border-teal-600/40">
                <h4 className="text-white font-semibold text-lg mb-3 flex gap-3"><Icons.Check /> {faq.q}</h4>
                <p className="text-teal-100/80 pl-8">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="py-24 px-6 text-center bg-white border-t border-teal-100">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-bold text-4xl text-teal-950 mb-6" style={{ fontFamily: "var(--font-display)" }}>Ready to Book?</h2>
          <p className="text-teal-700/80 mb-10 text-lg">Contact us today for a fast, no-obligation quotation for your airport transfer.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="https://wa.me/94771234567" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white font-semibold px-8 py-4 rounded-full text-base transition-transform hover:scale-105 shadow-lg shadow-coral-500/30" style={{ backgroundColor: CORAL }} onMouseEnter={e => e.currentTarget.style.backgroundColor = CORAL_DARK} onMouseLeave={e => e.currentTarget.style.backgroundColor = CORAL}>
              <Icons.Whatsapp /> WhatsApp Us
            </a>
            <a href="mailto:info@indikatours.com" className="inline-flex items-center gap-2 text-teal-900 font-semibold px-8 py-4 rounded-full text-base border-2 border-teal-200 hover:bg-teal-50 transition-colors">
               Email Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
