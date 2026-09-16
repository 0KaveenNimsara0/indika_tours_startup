"use client";

import { useState } from "react";
import { Icons, CORAL, CORAL_DARK, TEAL } from "../icons";

export default function BookingBar() {
  const [destination, setDestination] = useState("Island-Wide Grand Tour");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2 People");

  // Modal State for Quick Inquiry
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ success?: boolean; message?: string } | null>(null);

  async function handleQuickSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination,
          travelDate,
          travellers,
          email,
          phone,
          notes,
          botcheck: "",
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.success) {
        setStatus({
          success: true,
          message: "Thank you! We've received your trip details and will get back to you shortly.",
        });
      } else {
        setStatus({
          success: false,
          message: data?.error || "Could not submit inquiry. Please try again.",
        });
      }
    } catch {
      setStatus({
        success: false,
        message: "Network error. Please try again or WhatsApp us directly.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="relative z-20 py-16 mx-auto max-w-5xl px-6">
        <div className="rounded-2xl shadow-2xl p-6 md:p-8" style={{ backgroundColor: TEAL }}>
          <p className="text-teal-200 text-xs font-bold tracking-widest uppercase mb-5">
            Start Planning Your Journey
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            {/* Destination */}
            <div className="flex items-center gap-3 bg-teal-800/50 rounded-xl px-4 py-3.5 border border-teal-600/40 hover:border-teal-400/60 transition-colors">
              <span className="text-teal-300 flex-shrink-0">
                <Icons.MapPin />
              </span>
              <div className="flex-1 min-w-0">
                <label className="text-teal-300 text-xs font-semibold block mb-0.5">Destination</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="bg-transparent text-white text-sm font-medium outline-none w-full cursor-pointer"
                >
                  <option className="text-teal-950" value="Island-Wide Grand Tour">Island-Wide Grand Tour</option>
                  <option className="text-teal-950" value="Cultural Triangle">Cultural Triangle</option>
                  <option className="text-teal-950" value="Southern Coast">Southern Coast</option>
                  <option className="text-teal-950" value="Hill Country">Hill Country</option>
                  <option className="text-teal-950" value="Custom Itinerary">Custom Itinerary</option>
                </select>
              </div>
            </div>

            {/* Travel Date */}
            <div className="flex items-center gap-3 bg-teal-800/50 rounded-xl px-4 py-3.5 border border-teal-600/40 hover:border-teal-400/60 transition-colors">
              <span className="text-teal-300 flex-shrink-0">
                <Icons.Calendar />
              </span>
              <div className="flex-1 min-w-0">
                <label className="text-teal-300 text-xs font-semibold block mb-0.5">Travel Date</label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="bg-transparent text-white text-sm font-medium outline-none w-full cursor-pointer"
                />
              </div>
            </div>

            {/* Travellers */}
            <div className="flex items-center gap-3 bg-teal-800/50 rounded-xl px-4 py-3.5 border border-teal-600/40 hover:border-teal-400/60 transition-colors">
              <span className="text-teal-300 flex-shrink-0">
                <Icons.Users />
              </span>
              <div className="flex-1 min-w-0">
                <label className="text-teal-300 text-xs font-semibold block mb-0.5">Travellers</label>
                <select
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="bg-transparent text-white text-sm font-medium outline-none w-full cursor-pointer"
                >
                  <option className="text-teal-950" value="Solo Traveller">Solo Traveller</option>
                  <option className="text-teal-950" value="2 People">2 People</option>
                  <option className="text-teal-950" value="Small Group (3–6)">Small Group (3–6)</option>
                  <option className="text-teal-950" value="Family (with kids)">Family (with kids)</option>
                  <option className="text-teal-950" value="Large Group (7+)">Large Group (7+)</option>
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            className="w-full md:w-auto font-bold text-white px-10 py-3.5 rounded-xl text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{ backgroundColor: CORAL }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = CORAL_DARK)}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = CORAL)}
          >
            Check Availability & Plan →
          </button>
        </div>
      </section>

      {/* Quick Booking Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-7 shadow-2xl border border-teal-100 overflow-hidden">
            <button
              onClick={() => {
                setIsOpen(false);
                setStatus(null);
              }}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <span className="text-teal-600 text-xs font-bold uppercase tracking-wider">
              Quick Inquiry
            </span>
            <h3 className="font-bold text-2xl text-teal-950 mt-1 mb-2" style={{ fontFamily: "var(--font-display)" }}>
              Plan Your Sri Lanka Trip
            </h3>
            <p className="text-teal-800/70 text-sm mb-6">
              You selected <strong>{destination}</strong> for <strong>{travellers}</strong>
              {travelDate ? ` around ${travelDate}` : ""}.
            </p>

            {status?.success ? (
              <div className="rounded-2xl border-2 border-teal-200 bg-teal-50 p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-teal-600 text-white flex items-center justify-center mx-auto mb-3">
                  <Icons.Check />
                </div>
                <h4 className="text-teal-950 font-bold text-lg mb-1">Inquiry Sent!</h4>
                <p className="text-teal-700 text-sm mb-4">{status.message}</p>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setStatus(null);
                  }}
                  className="px-6 py-2.5 rounded-full text-white text-xs font-semibold"
                  style={{ backgroundColor: TEAL }}
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuickSubmit} className="space-y-4">
                {status?.message && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
                    {status.message}
                  </div>
                )}

                <div>
                  <label className="text-teal-900 text-xs font-bold mb-1 block">
                    Your Email Address <span className="text-coral-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border-2 border-teal-100 rounded-xl px-4 py-2.5 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-teal-900 text-xs font-bold mb-1 block">
                    WhatsApp or Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+94 77 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border-2 border-teal-100 rounded-xl px-4 py-2.5 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-teal-900 text-xs font-bold mb-1 block">
                    Any Specific Requests or Must-See Places?
                  </label>
                  <textarea
                    rows={3}
                    placeholder="E.g. want boutique hotels, private driver, safari tour..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full border-2 border-teal-100 rounded-xl px-4 py-2.5 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full font-bold text-white py-3.5 rounded-xl text-sm transition-all hover:scale-[1.01] disabled:opacity-60"
                  style={{ backgroundColor: CORAL }}
                >
                  {loading ? "Sending Details..." : "Get Free Quote & Itinerary →"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
