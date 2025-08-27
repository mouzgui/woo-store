import React, { memo } from "react";
import { Sparkles } from "lucide-react";
import { STATS } from "@/app/configs/contactData";

export const ContactHeader = memo(() => (
  <header className="text-center mb-16 space-y-6" role="banner">
    <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
      <Sparkles className="w-4 h-4 text-white mr-2" aria-hidden="true" />
      <span className="text-white text-sm font-medium">Get in Touch</span>
    </div>

    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-white via-purple-100 to-white bg-clip-text text-transparent mb-6 leading-tight">
      Let's Create Something
      <span className="block bg-gradient-to-r from-purple-200 to-white bg-clip-text text-transparent">
        Amazing Together
      </span>
    </h1>

    <p className="text-lg md:text-xl text-purple-100 max-w-2xl mx-auto leading-relaxed">
      Ready to bring your vision to life? We're here to help you every step of
      the way. Reach out and let's start building the future together.
    </p>

    <div
      className="flex flex-wrap justify-center gap-8 mt-12"
      role="group"
      aria-label="Company statistics"
    >
      {STATS.map((stat, index) => (
        <div
          key={`stat-${index}`}
          className="flex flex-col items-center space-y-2 group"
          role="group"
          aria-label={`${stat.value} ${stat.label}`}
        >
          <div className="p-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
            <div className="text-white" aria-hidden="true">
              {stat.icon}
            </div>
          </div>
          <div className="text-center">
            <div
              className="text-2xl font-bold text-white"
              aria-label={stat.value}
            >
              {stat.value}
            </div>
            <div className="text-sm text-purple-200">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
  </header>
));

ContactHeader.displayName = "ContactHeader";
