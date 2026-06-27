"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

import Hero from "@/components/sections/Hero";
import BookingBar from "@/components/sections/BookingBar";
import StatsSection from "@/components/sections/StatsSection";
import Destinations from "@/components/sections/Destinations";
import ExperienceTabs from "@/components/sections/ExperienceTabs";
import Packages from "@/components/sections/Packages";
import Gallery from "@/components/sections/Gallery";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import NewsletterBanner from "@/components/sections/NewsletterBanner";


export default function Home() {
  return (
    <main className="min-h-screen">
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
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}