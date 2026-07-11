"use client";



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

    </main>
  );
}