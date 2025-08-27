"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Gem, Crown, ShieldCheck, Heart } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import ValueCard from "../ui/ValueCard";

const valuesData = [
  {
    icon: Gem,
    title: "Authenticity Guaranteed",
    description:
      "Every product is verified by our expert authentication team. We guarantee 100% authentic luxury goods.",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    icon: Crown,
    title: "Curated Excellence",
    description:
      "Hand-selected premium products from the world's most prestigious brands and emerging designers.",
    gradient: "from-purple-500 to-pink-600",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Trusted",
    description:
      "Military-grade security, encrypted transactions, and comprehensive buyer protection for peace of mind.",
    gradient: "from-indigo-500 to-violet-600",
  },
  {
    icon: Heart,
    title: "Personalized Service",
    description:
      "Dedicated personal shoppers and 24/7 concierge service to ensure your perfect luxury experience.",
    gradient: "from-violet-600 to-purple-700",
  },
];

const ValuesSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-violet-50/50 to-purple-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={{ icon: Award, text: "Our Values" }}
          title="What Sets Us Apart"
          description="Our commitment to excellence drives everything we do, from product curation to customer service."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {valuesData.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <ValueCard {...value} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
