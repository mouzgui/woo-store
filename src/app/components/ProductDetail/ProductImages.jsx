import React from "react";
import { Tag } from "lucide-react";

export const ProductImages = ({ product, selectedImage, onImageSelect }) => {
  const { images = [], on_sale, featured } = product;
  const currentImage = images[selectedImage]?.src || "📦";

  return (
    <div className="space-y-4">
      <div className="relative bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl overflow-hidden group">
        {on_sale && (
          <div className="absolute top-6 left-6 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-bold px-3 py-2 rounded-full shadow-lg">
            <Tag className="inline w-4 h-4 mr-1" />
            SALE
          </div>
        )}

        {featured && (
          <div className="absolute top-6 right-6 z-10 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-semibold px-3 py-2 rounded-full shadow-lg">
            ⭐ Featured
          </div>
        )}

        <div className="aspect-square flex items-center justify-center bg-gradient-to-br from-gray-50 via-gray-100 to-gray-150 dark:from-gray-800 dark:via-gray-750 dark:to-gray-700 rounded-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-50/30 via-transparent to-teal-50/30 dark:from-violet-900/10 dark:to-teal-900/10"></div>
          <div className="relative text-9xl filter drop-shadow-lg">
            {currentImage}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-12"></div>
        </div>
      </div>

      {images.length > 1 && (
        <div className="flex space-x-2 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={image.id || `image-${index}`}
              onClick={() => onImageSelect(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                selectedImage === index
                  ? "border-violet-500 scale-105"
                  : "border-gray-200 dark:border-gray-700 hover:border-violet-300"
              }`}
            >
              <div className="w-full h-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-2xl">
                {image.src}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
