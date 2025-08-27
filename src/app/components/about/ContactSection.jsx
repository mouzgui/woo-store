"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Mail, ArrowRight, Phone, MapPin } from "lucide-react";
import Badge from "../ui/Badge";
import GradientButton from "../ui/GradientButton";
import ContactInfo from "../ui/ContactInfo";

const ContactSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-violet-50 to-purple-50 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-violet-600/5 to-purple-600/5"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge icon={Heart} text="Get in Touch" />

            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Experience
              <span className="block bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                Luxury?
              </span>
            </h2>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join thousands of satisfied customers who trust LuxeStore for
              their luxury shopping needs. Start your journey today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <GradientButton icon={Mail} text="Contact Us" href="/contact" />

              <GradientButton
                icon={Phone}
                text="Call Us"
                variant="outline"
                href="tel:+1555123LUXE"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ContactInfo />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
