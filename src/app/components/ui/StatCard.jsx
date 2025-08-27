"use client";

import React, { useState, useEffect } from "react";

const AnimatedCounter = ({ number, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!hasAnimated) {
      setHasAnimated(true);
      const target = parseInt(number.replace(/[^0-9]/g, ""));
      const increment = target / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [number, duration, hasAnimated]);

  return (
    <span>
      {count}
      {number.includes("K") && "K"}
      {number.includes("%") && "%"}
      {number.includes("+") && "+"}
    </span>
  );
};

const StatCard = ({ number, label, description, icon: Icon }) => (
  <div className="text-center group">
    <div className="bg-gradient-to-br from-violet-100 to-purple-100 w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
      <Icon className="w-10 h-10 text-violet-600" />
    </div>
    <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent mb-2">
      <AnimatedCounter number={number} />
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-1">{label}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
);

export default StatCard;
