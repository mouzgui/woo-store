"use client";

import React from "react";
import { ShieldCheck, Globe, Users, Award } from "lucide-react";

const trustBadgesData = [
  { name: "Secure Shopping", icon: ShieldCheck },
  { name: "Global Shipping", icon: Globe },
  { name: "24/7 Support", icon: Users },
  { name: "Authentic Guarantee", icon: Award },
];

const TrustBadges = () => {
  return (
    <section className="py-16 bg-white border-t border-violet-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
          {trustBadgesData.map((badge, index) => (
            <div key={index} className="text-center">
              <badge.icon className="w-8 h-8 text-violet-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-600">{badge.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
