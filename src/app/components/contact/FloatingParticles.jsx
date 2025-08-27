import React, { memo } from "react";
import { PARTICLES } from "@/app/configs/contactData";

export const FloatingParticles = memo(() => (
  <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
    {PARTICLES.map((particle) => (
      <div
        key={`particle-${particle.id}`}
        className="absolute w-1 h-1 bg-white/20 rounded-full animate-bounce"
        style={{
          left: particle.left,
          top: particle.top,
          animationDelay: particle.delay,
          animationDuration: particle.duration,
        }}
      />
    ))}
  </div>
));

FloatingParticles.displayName = "FloatingParticles";
