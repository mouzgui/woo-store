"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Package, ArrowRight, Heart } from "lucide-react";
import AnimatedBackground from "../ui/AnimatedBackground";
import Badge from "../ui/Badge";
import GradientButton from "../ui/GradientButton";

const HeroSection = () => {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden">
      <AnimatedBackground />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge icon={Sparkles} text="Our Story" />

          <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
            Redefining
            <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Luxury Shopping
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
            Since 2009, LuxeStore has been the premier destination for
            discerning customers seeking authentic luxury goods. We bridge the
            gap between exclusive brands and sophisticated shoppers worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <GradientButton
              icon={Package}
              text="Shop Collection"
              href="/products"
            />

            <GradientButton icon={Heart} text="Our Mission" variant="outline" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
