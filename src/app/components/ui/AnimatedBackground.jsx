"use client";

import React from "react";

const AnimatedBackground = () => (
  <div className="absolute inset-0">
    <div className="absolute top-20 left-10 w-96 h-96 bg-violet-400/10 rounded-full blur-3xl animate-pulse"></div>
    <div
      className="absolute bottom-20 right-10 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl animate-pulse"
      style={{ animationDelay: "1s" }}
    ></div>
    <div
      className="absolute top-1/2 left-1/2 w-32 h-32 bg-pink-400/10 rounded-full blur-2xl animate-bounce"
      style={{ animationDelay: "2s" }}
    ></div>
  </div>
);

export default AnimatedBackground;
