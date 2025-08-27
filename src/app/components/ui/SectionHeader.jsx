"use client";

import React from "react";
import { motion } from "framer-motion";
import Badge from "./Badge";

const SectionHeader = ({ badge, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    className="text-center mb-16"
  >
    <Badge {...badge} />
    <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
      {title}
    </h2>
    <p className="text-xl text-gray-600 max-w-3xl mx-auto">{description}</p>
  </motion.div>
);

export default SectionHeader;
