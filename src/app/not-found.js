"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Home, ArrowLeft, Search, Zap } from "lucide-react";

export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  const [glitchText, setGlitchText] = useState("404");
  const router = useRouter();

  useEffect(() => {
    setMounted(true);

    // Glitch effect for 404 text
    const glitchChars = ["4", "0", "4", "@", "#", "$", "%", "&"];
    const originalText = "404";

    const glitchInterval = setInterval(() => {
      const glitched = originalText
        .split("")
        .map((char) =>
          Math.random() > 0.8
            ? glitchChars[Math.floor(Math.random() * glitchChars.length)]
            : char
        )
        .join("");

      setGlitchText(glitched);

      setTimeout(() => setGlitchText(originalText), 100);
    }, 2000);

    return () => clearInterval(glitchInterval);
  }, []);

  const handleGoHome = () => {
    router.push("/");
  };

  const handleGoBack = () => {
    router.back();
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center relative overflow-hidden mt-20">
      {/* Animated background elements - responsive sizes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-20 left-20 sm:top-40 sm:left-40 w-32 h-32 sm:w-60 sm:h-60 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-bounce delay-2000"></div>
      </div>

      {/* Floating particles - responsive count */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-20 animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {/* Glitch 404 - highly responsive */}
        <div className="relative mb-6 sm:mb-8 md:mb-10">
          <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[12rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 filter drop-shadow-lg select-none font-mono tracking-wider leading-none">
            {glitchText}
          </h1>
          <div className="absolute inset-0 text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[12rem] font-black text-purple-500 opacity-20 animate-pulse font-mono tracking-wider leading-none">
            404
          </div>
        </div>

        {/* Main content - responsive spacing and typography */}
        <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-10 lg:mb-12">
          <div className="relative">
            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-4 tracking-tight leading-tight">
              Oops! Page Not Found
            </h2>
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg blur opacity-20"></div>
          </div>

          <p className="text-base sm:text-xl md:text-2xl text-gray-300 max-w-sm sm:max-w-md md:max-w-2xl mx-auto leading-relaxed px-2">
            The page you're looking for seems to have vanished into the digital
            void. Don't worry, even the best explorers sometimes take a wrong
            turn.
          </p>
        </div>

        {/* Action buttons - fully responsive */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-6 sm:mb-8 px-2">
          <button
            onClick={handleGoHome}
            className="w-full sm:w-auto group relative px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-purple-500/25 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 min-w-[140px]"
          >
            <div className="flex items-center justify-center space-x-2">
              <Home className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-sm sm:text-base">Go Home</span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10"></div>
          </button>

          <button
            onClick={handleGoBack}
            className="w-full sm:w-auto group relative px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 transform hover:-translate-y-1 min-w-[140px]"
          >
            <div className="flex items-center justify-center space-x-2">
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform duration-300" />
              <span className="text-sm sm:text-base">Go Back</span>
            </div>
          </button>
        </div>

        {/* Search suggestion - responsive */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10 max-w-sm sm:max-w-md mx-auto mb-6 sm:mb-8">
          <div className="flex items-center justify-center space-x-2 text-gray-300 mb-2 sm:mb-3">
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="font-medium text-sm sm:text-base">
              Quick suggestion
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
            Try using the search function or check our main navigation to find
            what you're looking for.
          </p>
        </div>

        {/* Fun fact - responsive */}
        <div className="mt-4 sm:mt-6 lg:mt-8 flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 text-gray-500 text-xs sm:text-sm px-4">
          <div className="flex items-center space-x-2">
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
            <span className="text-center sm:text-left">
              Fun fact: HTTP 404 errors were first documented in 1992!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
