"use client";

import { useState, useRef, useEffect } from "react";
import { CORAL, CORAL_DARK, TEAL, SAND } from "@/components/icons";

// ─── Utility: useInView ───────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Icons (local, lightweight) ───────────────────────────────────────────────
const PhoneIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const MailIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);
const MapPinIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const ClockIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const WhatsappIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);
const CheckIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);
const ChevronDownIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

// ─── Data ─────────────────────────────────────────────────────────────────────
const contactDetails = [
  {
    icon: <PhoneIcon />,
    label: "Phone",
    value: "+94 77 123 4567",
    subvalue: "Mon – Sat, 8am – 8pm (IST)",
    href: "tel:+94771234567",
  },
  {
    icon: <WhatsappIcon />,
    label: "WhatsApp",
    value: "+94 77 123 4567",
    subvalue: "Fastest way to reach us",
    href: "https://wa.me/94771234567",
  },
  {
    icon: <MailIcon />,
    label: "Email",
    value: "hello@indika-tours.lk",
    subvalue: "We reply within 24 hours",
    href: "mailto:hello@indika-tours.lk",
  },
  {
    icon: <MapPinIcon />,
    label: "Office",
    value: "Colombo 03, Sri Lanka",
    subvalue: "Walk-ins welcome by appointment",
    href: "https://maps.google.com/?q=Colombo+03+Sri+Lanka",
  },
];

const officeHours = [
  { day: "Monday – Friday", hours: "8:00 AM – 8:00 PM" },
  { day: "Saturday",         hours: "9:00 AM – 6:00 PM" },
  { day: "Sunday",           hours: "10:00 AM – 4:00 PM" },
  { day: "Public Holidays",  hours: "By WhatsApp only" },
];

const faqs = [
  {
    q: "How far in advance should I book?",
    a: "We recommend booking at least 4–6 weeks ahead for peak season (December–March) and for groups of 6 or more. For off-peak travel, 2 weeks is usually fine. Last-minute bookings are possible — just ask.",
  },
  {
    q: "Do you offer custom itineraries or only fixed packages?",
    a: "Both. Our packages are starting points you can reshape completely. Tell us your interests, budget, and pace and we build something around you from scratch. There's no extra charge for customisation.",
  },
  {
    q: "What's included in the tour price?",
    a: "Each package lists exactly what's included. As a general rule: accommodation, private vehicle & driver, listed meals, and entrance fees. International flights are not included.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Cancellations more than 30 days before travel receive a full refund. 15–30 days: 50% refund. Under 15 days: non-refundable, but we'll do our best to reschedule. We recommend travel insurance for all bookings.",
  },
  {
    q: "Do you handle airport transfers?",
    a: "Yes — all our multi-day packages include both arrival and departure airport transfers. Just share your flight details when booking.",
  },
  {
    q: "Is Sri Lanka safe for solo travellers and families?",
    a: "Sri Lanka is generally very safe for tourists. We've hosted solo travellers, couples, families with young children, and senior groups. Our guides are trained in first aid and carry emergency contacts for every region.",
  },
];

const destinations = [
  "Island-Wide Grand Tour",
  "Cultural Triangle",
  "Southern Coast",
  "Hill Country (Ella / Nuwara Eliya)",
  "Yala National Park Safari",
  "Adventure (Rafting / Hiking)",
  "Honeymoon Package",
  "Custom Itinerary",
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ContactPage() {
  const { ref: cardsRef, inView: cardsInView } = useInView(0.1);
  const { ref: formRef, inView: formInView } = useInView(0.05);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { ref: mapRef, inView: mapInView } = useInView(0.1);
  const { ref: faqRef, inView: faqInView } = useInView(0.05);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      firstName: (formData.get("first_name") as string) || "",
      lastName: (formData.get("last_name") as string) || "",
      email: (formData.get("email") as string) || "",
      phone: (formData.get("phone") as string) || "",
      country: (formData.get("country") as string) || "",
      destination: (formData.get("destination") as string) || "",
      travelDate: (formData.get("travel_date") as string) || "",
      groupSize: (formData.get("group_size") as string) || "",
      duration: (formData.get("duration") as string) || "",
      budget: (formData.get("budget") as string) || "",
      message: (formData.get("message") as string) || "",
      referral: (formData.get("referral") as string) || "",
      botcheck: (formData.get("botcheck") as string) || "",
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.success) {
        setSubmitted(true);
        form.reset();
      } else {
        setErrorMessage(
          data?.error || "Failed to send enquiry. Please check your fields and try again."
        );
      }
    } catch {
      setErrorMessage("Network error. Please try again or reach us directly on WhatsApp.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen">
      <style>{`
        * { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      {/* Hero */}
      <section
        className="relative pt-32 pb-20 px-6 overflow-hidden"
        style={{ backgroundColor: TEAL }}
      >
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10 bg-teal-300" />
        <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full opacity-10 bg-teal-200" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-block text-teal-300 text-xs font-bold tracking-widest uppercase mb-4 border border-teal-400/30 px-4 py-1.5 rounded-full bg-teal-800/40 backdrop-blur-sm">
            We&apos;d love to hear from you
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Let&apos;s Plan Your <span className="text-teal-300">Perfect Journey</span>
          </h1>
          <p className="text-teal-100/75 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Tell us where you want to go, how you like to travel, and what excites you.
            We&apos;ll handle everything else — and reply within 24 hours.
          </p>

          {/* Quick contact pills */}
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            <a
              href="https://wa.me/94771234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-teal-800/50 hover:bg-teal-700/60 border border-teal-600/40 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
            >
              <WhatsappIcon /> WhatsApp Us
            </a>
            <a
              href="mailto:hello@indika-tours.lk"
              className="inline-flex items-center gap-2 bg-teal-800/50 hover:bg-teal-700/60 border border-teal-600/40 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
            >
              <MailIcon /> Send an Email
            </a>
            <a
              href="tel:+94771234567"
              className="inline-flex items-center gap-2 bg-teal-800/50 hover:bg-teal-700/60 border border-teal-600/40 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-105"
            >
              <PhoneIcon /> Call Us
            </a>
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="py-16 px-6" style={{ backgroundColor: SAND }}>
        <div className="max-w-6xl mx-auto">
          <div
            ref={cardsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {contactDetails.map((item, i) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group bg-white rounded-2xl p-6 border-2 border-teal-100 hover:border-teal-400 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  cardsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-200"
                  style={{ backgroundColor: TEAL }}
                >
                  {item.icon}
                </div>
                <p className="text-teal-500 text-xs font-bold uppercase tracking-wider mb-1">
                  {item.label}
                </p>
                <p className="text-teal-950 font-semibold text-sm mb-1">{item.value}</p>
                <p className="text-teal-600/60 text-xs">{item.subvalue}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div
            ref={formRef}
            className={`grid grid-cols-1 lg:grid-cols-5 gap-12 transition-all duration-700 ${
              formInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* ── Left: Form (3 cols) ── */}
            <div className="lg:col-span-3">
              <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">
                Enquiry Form
              </span>
              <h2
                className="font-bold text-3xl md:text-4xl text-teal-950 mt-2 mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Tell Us About Your <span style={{ color: TEAL }}>Trip</span>
              </h2>
              <p className="text-teal-700/60 text-sm mb-8 leading-relaxed">
                Fill in as much or as little as you know. We&apos;ll help figure out the rest.
              </p>

              {submitted ? (
                <div className="rounded-2xl border-2 border-teal-200 bg-teal-50 p-10 text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white"
                    style={{ backgroundColor: TEAL }}
                  >
                    <CheckIcon />
                  </div>
                  <h3
                    className="text-teal-950 font-bold text-xl mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Message Received!
                  </h3>
                  <p className="text-teal-700/70 text-sm leading-relaxed">
                    Thank you for reaching out. One of our team will get back to you
                    within 24 hours — usually much sooner. In the meantime, feel free
                    to WhatsApp us for anything urgent.
                  </p>
                  <a
                    href="https://wa.me/94771234567"
                    className="inline-flex items-center gap-2 mt-6 text-white text-sm font-semibold px-6 py-3 rounded-full transition-all hover:scale-105"
                    style={{ backgroundColor: "#25D366" }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsappIcon /> Chat on WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Honeypot spam field: must remain empty */}
                  <input
                    type="text"
                    name="botcheck"
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {errorMessage && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 flex items-start gap-3">
                      <span className="text-red-500 font-bold">✕</span>
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Name row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                        First Name <span style={{ color: CORAL }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="first_name"
                        required
                        placeholder="Amara"
                        className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                        Last Name <span style={{ color: CORAL }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="last_name"
                        required
                        placeholder="Jayasinghe"
                        className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                        Email <span style={{ color: CORAL }}>*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@example.com"
                        className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+44 7700 900000"
                        className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Country of residence */}
                  <div>
                    <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                      Country You&apos;re Travelling From
                    </label>
                    <input
                      type="text"
                      name="country"
                      placeholder="e.g. United Kingdom, Australia, Japan..."
                      className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors"
                    />
                  </div>

                  {/* Destination + Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                        Destination of Interest <span style={{ color: CORAL }}>*</span>
                      </label>
                      <select
                        name="destination"
                        required
                        className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors bg-white"
                      >
                        <option value="">Select a destination...</option>
                        {destinations.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                        Preferred Travel Date
                      </label>
                      <input
                        type="date"
                        name="travel_date"
                        className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Group size + Duration */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                        Group Size
                      </label>
                      <select
                        name="group_size"
                        className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors bg-white"
                      >
                        <option value="">Select group size...</option>
                        <option>Solo Traveller (1)</option>
                        <option>Couple (2)</option>
                        <option>Small Group (3–6)</option>
                        <option>Family with Kids</option>
                        <option>Large Group (7+)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                        Trip Duration
                      </label>
                      <select
                        name="duration"
                        className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors bg-white"
                      >
                        <option value="">How long?</option>
                        <option>1–3 days</option>
                        <option>4–7 days</option>
                        <option>8–10 days</option>
                        <option>11–14 days</option>
                        <option>15+ days</option>
                        <option>Not sure yet</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget range */}
                  <div>
                    <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                      Approximate Budget (per person, USD)
                    </label>
                    <select
                      name="budget"
                      className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors bg-white"
                    >
                      <option value="">Select a range...</option>
                      <option>Under $500</option>
                      <option>$500 – $1,000</option>
                      <option>$1,000 – $2,000</option>
                      <option>$2,000 – $3,500</option>
                      <option>$3,500+</option>
                      <option>Flexible / Not sure</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                      Message <span style={{ color: CORAL }}>*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about the kind of trip you have in mind — your interests, must-see places, any special occasions (honeymoon, anniversary, family reunion), dietary needs, or anything else we should know..."
                      className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors resize-none"
                    />
                  </div>

                  {/* How did you hear */}
                  <div>
                    <label className="text-teal-800 text-xs font-bold mb-1.5 block">
                      How did you hear about us?
                    </label>
                    <select
                      name="referral"
                      className="w-full border-2 border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-900 outline-none focus:border-teal-400 transition-colors bg-white"
                    >
                      <option value="">Select one...</option>
                      <option>Google Search</option>
                      <option>TripAdvisor</option>
                      <option>Instagram</option>
                      <option>Facebook</option>
                      <option>Friend or Family</option>
                      <option>Repeat Customer</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full text-white font-bold py-4 rounded-xl text-sm transition-all hover:scale-[1.02] hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100"
                    style={{ backgroundColor: loading ? "#999" : CORAL }}
                    onMouseEnter={(e) => {
                      if (!loading) e.currentTarget.style.backgroundColor = CORAL_DARK;
                    }}
                    onMouseLeave={(e) => {
                      if (!loading) e.currentTarget.style.backgroundColor = CORAL;
                    }}
                  >
                    {loading ? "Sending…" : "Send My Enquiry →"}
                  </button>
                  <p className="text-teal-600/50 text-xs text-center">
                    We reply within 24 hours. Fields marked <span style={{ color: CORAL }}>*</span> are required.
                  </p>
                </form>
              )}
            </div>

            {/* ── Right: Sidebar (2 cols) ── */}
            <div className="lg:col-span-2 space-y-6">
              {/* Office Hours */}
              <div className="rounded-2xl border-2 border-teal-100 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <ClockIcon />
                  <h3 className="text-teal-950 font-bold text-base">Office Hours</h3>
                </div>
                <ul className="space-y-3">
                  {officeHours.map((row) => (
                    <li
                      key={row.day}
                      className="flex justify-between text-sm border-b border-teal-50 pb-2 last:border-0 last:pb-0"
                    >
                      <span className="text-teal-700 font-medium">{row.day}</span>
                      <span className="text-teal-950 font-semibold">{row.hours}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-teal-600/60 text-xs mt-4 leading-relaxed">
                  All times are Sri Lanka Standard Time (UTC+5:30). WhatsApp is monitored
                  outside these hours for urgent queries.
                </p>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/94771234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl p-6 text-white transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
                style={{ backgroundColor: "#25D366" }}
              >
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <WhatsappIcon />
                </div>
                <div>
                  <p className="font-bold text-base">Chat on WhatsApp</p>
                  <p className="text-white/80 text-xs mt-0.5">
                    Fastest way to reach us — usually reply in minutes
                  </p>
                </div>
              </a>

              {/* What to expect */}
              <div className="rounded-2xl border-2 border-teal-100 p-6">
                <h3 className="text-teal-950 font-bold text-base mb-4">
                  What Happens Next?
                </h3>
                <ol className="space-y-4">
                  {[
                    { step: "1", text: "We read your enquiry carefully and note your interests and dates." },
                    { step: "2", text: "Within 24 hours we send you a personalised draft itinerary." },
                    { step: "3", text: "We refine it together until it's exactly right — no limit on revisions." },
                    { step: "4", text: "You confirm, we handle everything. Your guide meets you at the airport." },
                  ].map((item) => (
                    <li key={item.step} className="flex gap-3">
                      <span
                        className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold mt-0.5"
                        style={{ backgroundColor: TEAL }}
                      >
                        {item.step}
                      </span>
                      <p className="text-teal-700/80 text-sm leading-relaxed">{item.text}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Trust badges */}
              <div className="rounded-2xl bg-teal-50 border border-teal-100 p-6">
                <p className="text-teal-800 text-xs font-bold uppercase tracking-wider mb-4">
                  You&apos;re in good hands
                </p>
                <ul className="space-y-2.5">
                  {[
                    "Licensed by Sri Lanka Tourism Authority",
                    "Operating since 2006",
                    "4.9 ★ average across 1,200+ trips",
                    "24/7 support throughout your journey",
                    "Free itinerary revisions — no limits",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-teal-700">
                      <span className="text-teal-500 mt-0.5 flex-shrink-0">
                        <CheckIcon />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="px-6 pb-24" style={{ backgroundColor: SAND }}>
        <div className="max-w-6xl mx-auto">
          <div
            ref={mapRef}
            className={`transition-all duration-700 ${mapInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="text-center mb-8">
              <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">
                Find Us
              </span>
              <h2
                className="font-bold text-3xl text-teal-950 mt-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Our <span style={{ color: TEAL }}>Office</span>
              </h2>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl border-2 border-teal-100 h-80 md:h-[420px]">
              <iframe
                title="Indika Tours Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63371.819133694336!2d79.82119695!3d6.9218374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2003%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1680000000000!5m2!1sen!2slk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
              <a
                href="https://maps.google.com/?q=Colombo+03+Sri+Lanka"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-full text-sm transition-all hover:scale-105"
                style={{ backgroundColor: TEAL }}
              >
                <MapPinIcon /> Open in Google Maps
              </a>
              <p className="text-teal-700/60 text-sm">
                Walk-ins welcome — please WhatsApp ahead to confirm availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div
            ref={faqRef}
            className={`text-center mb-14 transition-all duration-700 ${
              faqInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="text-teal-600 text-xs font-bold tracking-widest uppercase">
              Common Questions
            </span>
            <h2
              className="font-bold text-4xl text-teal-950 mt-2"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Frequently Asked <span style={{ color: TEAL }}>Questions</span>
            </h2>
            <p className="text-teal-700/60 mt-3">
              Still have a question? Just WhatsApp or email us — we&apos;re happy to help.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`rounded-2xl border-2 transition-all duration-300 ${
                  openIndex === i
                    ? "border-teal-400 shadow-md"
                    : "border-teal-100 hover:border-teal-200"
                } ${faqInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <button
                  className="w-full text-left px-6 py-5 flex items-start justify-between gap-4"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="text-teal-950 font-semibold text-sm leading-snug pr-2">
                    {faq.q}
                  </span>
                  <span
                    className={`flex-shrink-0 text-teal-500 transition-transform duration-300 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  >
                    <ChevronDownIcon />
                  </span>
                </button>
                <div
                  style={{
                    maxHeight: openIndex === i ? "300px" : "0px",
                    overflow: "hidden",
                    transition: "max-height 0.35s ease",
                  }}
                >
                  <p className="px-6 pb-5 text-teal-700/70 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        className="py-20 px-6 text-center"
        style={{ backgroundColor: TEAL }}
      >
        <h2
          className="font-bold text-3xl md:text-4xl text-white mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Still Deciding? <span className="text-teal-300">We Can Help.</span>
        </h2>
        <p className="text-teal-200/70 mb-8 max-w-lg mx-auto">
          No commitment needed. Just send us a message and we&apos;ll send you a
          no-obligation draft itinerary to get inspired.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="https://wa.me/94771234567"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white font-bold px-8 py-4 rounded-full text-sm transition-all hover:scale-105 hover:shadow-xl"
            style={{ backgroundColor: "#25D366" }}
          >
            <WhatsappIcon /> Chat on WhatsApp
          </a>
          <a
            href="mailto:hello@indika-tours.lk"
            className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full text-sm border-2 border-white/30 text-white hover:bg-white/10 transition-all"
          >
            <MailIcon /> Send an Email
          </a>
        </div>
      </section>

    </main>
  );
}