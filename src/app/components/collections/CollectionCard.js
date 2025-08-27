import { motion } from "framer-motion";
import { Star, ArrowRight, Tag, TrendingUp } from "lucide-react";

export default function CollectionCard({
  collection,
  featured = false,
  className = "",
}) {
  const cardHeight = featured
    ? "h-[400px] sm:h-[500px] md:h-[600px]"
    : "h-[350px] sm:h-[400px] md:h-[500px]";

  return (
    <motion.div
      whileHover={{ scale: featured ? 1.02 : 1.05 }}
      transition={{ duration: 0.3 }}
      className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 ${cardHeight} ${className}`}
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{
            backgroundImage: `url(${collection.backgroundImage})`,
            filter: "brightness(0.4)",
          }}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${collection.color} opacity-80`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Badge */}
      <div className="absolute top-3 sm:top-4 md:top-6 left-3 sm:left-4 md:left-6 z-20">
        <span className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full text-xs sm:text-sm font-semibold">
          {collection.badge}
        </span>
      </div>

      {/* Stats Badge */}
      <div className="absolute top-3 sm:top-4 md:top-6 right-3 sm:right-4 md:right-6 z-20">
        <div className="bg-black/30 backdrop-blur-sm border border-white/20 text-white px-2 sm:px-3 py-1 sm:py-1.5 md:py-2 rounded-full text-xs sm:text-sm flex items-center space-x-1 sm:space-x-2">
          <span className="text-sm sm:text-lg md:text-2xl">
            {collection.icon}
          </span>
          <span className="font-semibold">{collection.productCount}</span>
        </div>
      </div>

      {/* Content */}
      <div className="absolute inset-0 p-4 sm:p-6 md:p-8 flex flex-col justify-end z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Title Section */}
          <div className="mb-3 sm:mb-4 md:mb-6">
            <h3
              className={`font-black text-white mb-1 sm:mb-2 leading-tight ${
                featured
                  ? "text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
                  : "text-xl sm:text-2xl md:text-3xl"
              }`}
            >
              {collection.title}
            </h3>
            <p
              className={`text-white/80 font-medium ${
                featured
                  ? "text-base sm:text-lg md:text-xl"
                  : "text-sm sm:text-base md:text-lg"
              }`}
            >
              {collection.subtitle}
            </p>
          </div>

          {/* Description */}
          <p
            className={`text-white/90 mb-3 sm:mb-4 md:mb-6 leading-relaxed line-clamp-2 sm:line-clamp-3 ${
              featured
                ? "text-sm sm:text-base md:text-lg"
                : "text-xs sm:text-sm md:text-base"
            }`}
          >
            {collection.description}
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-1 sm:gap-2 md:gap-4 mb-3 sm:mb-4 md:mb-6">
            {collection.stats.avgRating && (
              <div className="flex items-center space-x-1 bg-white/10 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm">
                <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-white font-semibold">
                  {collection.stats.avgRating}
                </span>
              </div>
            )}

            {collection.stats.totalReviews && (
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-white hidden sm:block">
                {collection.stats.totalReviews.toLocaleString()} reviews
              </div>
            )}

            {collection.stats.maxDiscount && (
              <div className="flex items-center space-x-1 bg-red-500/80 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm">
                <Tag className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                <span className="text-white font-semibold">
                  {collection.stats.maxDiscount}% off
                </span>
              </div>
            )}

            {collection.stats.totalSavings && (
              <div className="bg-green-500/80 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-white font-semibold hidden lg:block">
                Save ${collection.stats.totalSavings.toFixed(0)}
              </div>
            )}
          </div>

          {/* Product Preview */}
          <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4 mb-3 sm:mb-4 md:mb-6">
            <div className="flex -space-x-1 sm:-space-x-2">
              {collection.products.slice(0, 3).map((product, index) => (
                <div
                  key={product.id}
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/20 backdrop-blur-sm border-2 border-white rounded-full flex items-center justify-center text-sm sm:text-lg md:text-xl"
                  style={{ zIndex: 10 - index }}
                >
                  {product.images[0]?.src}
                </div>
              ))}
              {collection.products.length > 3 && (
                <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/30 backdrop-blur-sm border-2 border-white rounded-full flex items-center justify-center text-xs sm:text-sm text-white font-bold">
                  +{collection.products.length - 3}
                </div>
              )}
            </div>
            <div className="text-white/80 text-xs sm:text-sm">
              ${collection.totalValue.toFixed(0)} total value
            </div>
          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group/btn w-full bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white hover:text-gray-900 text-white font-semibold py-2 sm:py-3 md:py-4 px-4 sm:px-6 md:px-8 rounded-xl sm:rounded-2xl transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover/btn:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-5" />
    </motion.div>
  );
}
