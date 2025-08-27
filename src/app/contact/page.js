import React from "react";
import { AnimatedBackground } from "../components/contact/AnimatedBackground";
import { FloatingParticles } from "../components/contact/FloatingParticles";
import { ContactHeader } from "../components/contact/ContactHeader";
import { ContactInfoCard } from "../components/contact/ContactInfoCard";
import { ContactForm } from "../components/contact/ContactForm";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 via-teal-600 to-teal-700 relative overflow-hidden">
      {/* Background elements */}
      <AnimatedBackground />
      <FloatingParticles />

      {/* Main content */}
      <main className="relative z-10 container mx-auto px-4 py-20 lg:py-24">
        <ContactHeader />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 max-w-7xl mx-auto">
          <ContactInfoCard />

          <section className="lg:col-span-3">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 lg:p-12 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-8">
                Send us a Message
              </h2>
              <ContactForm />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
