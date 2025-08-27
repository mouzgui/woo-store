"use client";

import React from "react";
import HeroSection from "../components/about/HeroSection";
import StatsSection from "../components/about/StatsSection";
import ValuesSection from "../components/about/ValuesSection";
import TeamSection from "../components/about/TeamSection";
import ContactSection from "../components/about/ContactSection";
import TrustBadges from "../components/about/TrustBadges";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50/30 via-white to-purple-50/30">
      <HeroSection />
      <StatsSection />
      <ValuesSection />
      <TeamSection />
      <ContactSection />
      <TrustBadges />
    </main>
  );
}
