"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const GradientButton = ({
  icon: Icon,
  text,
  href,
  variant = "primary",
  onClick,
}) => {
  const baseClasses =
    "px-8 py-4 rounded-2xl font-semibold text-lg flex items-center justify-center transition-all duration-300";

  const variants = {
    primary:
      "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-xl hover:shadow-2xl hover:shadow-violet-500/25",
    outline:
      "bg-white/80 backdrop-blur-sm text-violet-700 border border-violet-200 hover:bg-violet-50 hover:border-violet-300",
  };

  const classes = `${baseClasses} ${variants[variant]}`;

  const content = (
    <>
      <Icon className="w-5 h-5 mr-2" />
      {text}
      <ArrowRight className="w-5 h-5 ml-2" />
    </>
  );

  if (href) {
    return (
      <motion.a
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        href={href}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={classes}
    >
      {content}
    </motion.button>
  );
};

export default GradientButton;
