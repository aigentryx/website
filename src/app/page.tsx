"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ConsentBanner } from "@/components/ConsentBanner";
import { ServicesScrollytelling } from "@/components/ServicesScrollytelling";
import { WhatsIncludedBento } from "@/components/WhatsIncludedBento";
import { Aftercare3DCards } from "@/components/Aftercare3DCards";
import { OutcomeTabs } from "@/components/OutcomeTabs";
import { ClinicResultsBento } from "@/components/ClinicResultsBento";
import { TestimonialsSwitcher } from "@/components/TestimonialsSwitcher";
import { LaunchProcess } from "@/components/LaunchProcess";
import { GuaranteesAccordion } from "@/components/GuaranteesAccordion";
import { FaqSection } from "@/components/FaqSection";
import { BottomBookingSection } from "@/components/BottomBookingSection";
import { Footer } from "@/components/Footer";
import { GsapEffects } from "@/components/GsapEffects";

export default function HomePage() {
  const [consentOpen, setConsentOpen] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F4]">
      <GsapEffects />
      <Navbar />

      <main className="relative z-10 flex-1 bg-[#F7F7F4]">
        <Hero />
        <ConsentBanner
          visible={consentOpen}
          onClose={() => setConsentOpen(false)}
        />
        <ServicesScrollytelling />
        <WhatsIncludedBento />
        <Aftercare3DCards />
        <OutcomeTabs />
        <ClinicResultsBento />
        <TestimonialsSwitcher />
        <LaunchProcess />
        <GuaranteesAccordion />
        <FaqSection />
        <BottomBookingSection />
      </main>

      <Footer onOpenConsent={() => setConsentOpen(true)} />
    </div>
  );
}
