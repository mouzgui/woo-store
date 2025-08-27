"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import TeamCard from "../ui/TeamCard";

const teamData = [
  {
    name: "Isabella Rodriguez",
    role: "Founder & Creative Director",
    bio: "15+ years in luxury retail, former Chanel executive",
    initials: "IR",
  },
  {
    name: "Marcus Thompson",
    role: "Head of Curation",
    bio: "Expert in luxury goods authentication and sourcing",
    initials: "MT",
  },
  {
    name: "Sophia Chen",
    role: "Customer Experience Director",
    bio: "Passionate about delivering exceptional service",
    initials: "SC",
  },
  {
    name: "James Mitchell",
    role: "Technology & Innovation",
    bio: "Building the future of luxury e-commerce",
    initials: "JM",
  },
];

const TeamSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={{ icon: Users, text: "Our Team" }}
          title="Meet the Experts"
          description="Our passionate team combines decades of luxury retail expertise with innovative technology."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamData.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <TeamCard {...member} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
