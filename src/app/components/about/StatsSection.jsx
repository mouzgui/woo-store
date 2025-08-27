"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Award, Crown, Star } from "lucide-react";
import StatCard from "../ui/StatCard";

const statsData = [
  {
    number: "50K+",
    label: "Happy Customers",
    icon: Users,
    description: "Satisfied customers worldwide",
  },
  {
    number: "15+",
    label: "Years Excellence",
    icon: Award,
    description: "Delivering luxury experiences",
  },
  {
    number: "200+",
    label: "Premium Brands",
    icon: Crown,
    description: "Curated luxury partners",
  },
  {
    number: "99%",
    label: "Customer Satisfaction",
    icon: Star,
    description: "Based on verified reviews",
  },
];

const StatsSection = () => {
  return (
    <section className="py-20 bg-white/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <StatCard {...stat} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
