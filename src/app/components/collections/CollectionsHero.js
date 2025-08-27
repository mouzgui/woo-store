import { motion } from "framer-motion";

export default function CollectionsHero() {
  return (
    <div className="relative bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden mt-4 sm:mt-6 md:mt-8">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute inset-0">
        <div className="absolute top-4 sm:top-10 md:top-20 left-4 sm:left-10 md:left-20 w-32 sm:w-48 md:w-72 h-32 sm:h-48 md:h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-4 sm:bottom-10 md:bottom-20 right-4 sm:right-10 md:right-20 w-40 sm:w-64 md:w-96 h-40 sm:h-64 md:h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 sm:w-[400px] md:w-[600px] h-64 sm:h-[400px] md:h-[600px] bg-white/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-3 sm:mb-4 md:mb-6 bg-gradient-to-r from-white via-purple-100 to-indigo-100 bg-clip-text text-transparent"
          >
            Collections
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-purple-100 mb-4 sm:mb-6 md:mb-8 max-w-xs sm:max-w-2xl md:max-w-3xl mx-auto leading-relaxed px-2 sm:px-4"
          >
            Discover curated selections of premium products, each collection
            telling its own story of excellence and innovation
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap gap-1 sm:gap-2 md:gap-3 lg:gap-4 justify-center text-xs sm:text-sm"
          >
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 lg:px-6 lg:py-3 border border-white/20">
              <span className="text-white/90 text-xs sm:text-sm lg:text-base whitespace-nowrap">
                🎯 Curated Excellence
              </span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 lg:px-6 lg:py-3 border border-white/20">
              <span className="text-white/90 text-xs sm:text-sm lg:text-base whitespace-nowrap">
                ✨ Premium Quality
              </span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 lg:px-6 lg:py-3 border border-white/20">
              <span className="text-white/90 text-xs sm:text-sm lg:text-base whitespace-nowrap">
                🚀 Latest Trends
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-4 sm:top-10 md:top-20 left-2 sm:left-4 md:left-10 text-2xl sm:text-3xl md:text-6xl opacity-20"
        >
          ✨
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-4 sm:bottom-10 md:bottom-20 right-2 sm:right-4 md:right-10 text-xl sm:text-2xl md:text-4xl opacity-20"
        >
          🎯
        </motion.div>
      </div>
    </div>
  );
}
