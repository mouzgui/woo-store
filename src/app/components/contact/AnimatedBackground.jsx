import React, { memo } from "react";

export const AnimatedBackground = memo(() => (
  <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* Main floating orbs */}
    <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse" />
    <div className="absolute top-60 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000" />
    <div className="absolute -bottom-40 right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse delay-2000" />

    {/* Additional animated elements */}
    <div className="absolute top-20 left-1/4 w-32 h-32 bg-purple-400/10 rounded-full blur-2xl animate-bounce delay-500" />
    <div className="absolute bottom-40 left-1/3 w-40 h-40 bg-purple-300/10 rounded-full blur-2xl animate-bounce delay-1500" />
    <div className="absolute top-1/3 right-1/4 w-24 h-24 bg-white/8 rounded-full blur-xl animate-pulse delay-3000" />

    {/* Gradient overlays for depth */}
    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-500/5 to-transparent animate-pulse delay-4000" />
    <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-violet-600/5 to-transparent animate-pulse delay-6000" />
  </div>
));

AnimatedBackground.displayName = "AnimatedBackground";
