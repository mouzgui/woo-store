import React from "react";
import { Star, Heart, Share2 } from "lucide-react";
import { formatPrice, formatNumber } from "../../utils/formatters";

export const ProductInfo = ({
  product,
  isWishlisted,
  onWishlistToggle,
  wishlistLoading,
}) => {
  const { name, short_description, rating, rating_count } = product;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
            {name}
          </h1>
          <button
            onClick={onWishlistToggle}
            disabled={wishlistLoading}
            className={`p-3 rounded-full transition-all duration-300 ${
              isWishlisted
                ? "text-red-500 bg-red-50 dark:bg-red-900/20 scale-110"
                : "text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:scale-110"
            } ${wishlistLoading ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            <Heart
              className={`w-6 h-6 ${isWishlisted ? "fill-current" : ""}`}
            />
          </button>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
          {short_description}
        </p>
      </div>

      <div className="flex items-center space-x-2">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < Math.floor(rating)
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300 dark:text-gray-600"
              }`}
            />
          ))}
        </div>
        <span className="text-lg font-medium text-gray-900 dark:text-white">
          {rating}
        </span>
        <span className="text-gray-600 dark:text-gray-400">
          ({formatNumber(rating_count)} reviews)
        </span>
      </div>
    </div>
  );
};
