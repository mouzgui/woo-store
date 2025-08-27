"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, ShoppingCart, Tag, Heart, Eye } from "lucide-react";

const ProductCard = ({ product, viewMode }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const router = useRouter();

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: product.currency || "USD",
    }).format(price);
  };

  const getStockStatus = () => {
    if (product.stock_status === "outofstock")
      return { text: "Out of Stock", color: "text-red-500" };
    if (product.stock_quantity <= 5)
      return {
        text: `Only ${product.stock_quantity} left`,
        color: "text-orange-500",
      };
    return { text: "In Stock", color: "text-violet-500" };
  };

  const handleProductClick = () => {
    router.push(`/products/${product.id}`);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    router.push(`/products/${product.id}`);
  };

  const handleWishlistToggle = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    // Add your cart logic here
    console.log("Added to cart:", product);
  };

  const stockInfo = getStockStatus();
  const primaryImage = product.images?.[0] || { src: "📦", alt: product.name };

  if (viewMode === "list") {
    return (
      <div
        className="group bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-violet-200 dark:hover:border-violet-700 cursor-pointer"
        onClick={handleProductClick}
      >
        <div className="flex gap-6">
          <div className="relative w-32 h-32 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl flex items-center justify-center overflow-hidden">
            {product.on_sale && (
              <div className="absolute -top-2 -left-2 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full transform -rotate-12">
                SALE
              </div>
            )}
            <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
              {primaryImage.src}
            </div>
          </div>

          <div className="flex-1 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {product.short_description}
                </p>
              </div>
              <button
                onClick={handleWishlistToggle}
                className={`p-2 rounded-full transition-colors ${
                  isWishlisted
                    ? "text-red-500 bg-red-50"
                    : "text-gray-400 hover:text-red-500 hover:bg-red-50"
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`}
                />
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {product.rating} ({product.rating_count.toLocaleString()})
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {product.on_sale ? (
                  <>
                    <span className="text-2xl font-bold text-violet-600">
                      {formatPrice(product.sale_price)}
                    </span>
                    <span className="text-lg text-gray-500 line-through">
                      {formatPrice(product.regular_price)}
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-bold text-violet-600">
                    {formatPrice(product.price)}
                  </span>
                )}
                <span className={`text-sm font-medium ${stockInfo.color}`}>
                  {stockInfo.text}
                </span>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock_status === "outofstock"}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  product.stock_status === "outofstock"
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-violet-500 to-teal-600 hover:from-violet-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl hover:scale-105"
                }`}
              >
                <ShoppingCart className="w-5 h-5 inline mr-2" />
                {product.stock_status === "outofstock"
                  ? "Out of Stock"
                  : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="group relative bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-800 hover:border-violet-200 dark:hover:border-violet-700 cursor-pointer"
      onClick={handleProductClick}
    >
      {product.on_sale && (
        <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg transform -rotate-12">
          <Tag className="inline w-3 h-3 mr-1" />
          SALE
        </div>
      )}

      {product.featured && (
        <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-lg">
          ⭐ Featured
        </div>
      )}

      <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex flex-col space-y-2">
          <button
            onClick={handleWishlistToggle}
            className={`p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg transition-colors ${
              isWishlisted ? "text-red-500" : "text-gray-600 hover:text-red-500"
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`}
            />
          </button>
          <button
            onClick={handleQuickView}
            className="p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-lg text-gray-600 hover:text-blue-500 transition-colors"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="relative h-64 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-150 dark:from-gray-800 dark:via-gray-750 dark:to-gray-700 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50/30 via-transparent to-teal-50/30 dark:from-violet-900/10 dark:to-teal-900/10"></div>
        <div className="relative text-7xl group-hover:scale-110 transition-transform duration-500 filter drop-shadow-lg">
          {primaryImage.src}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-12"></div>

        <div className="absolute bottom-3 left-3 right-3">
          <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg px-3 py-1 text-center">
            <span className={`text-sm font-medium ${stockInfo.color}`}>
              {stockInfo.text}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 transition-colors duration-200 ${
                i < Math.floor(product.rating)
                  ? "text-yellow-400 fill-yellow-400 drop-shadow-sm"
                  : "text-gray-300 dark:text-gray-600"
              }`}
            />
          ))}
          <span className="ml-2 text-sm font-medium text-gray-600 dark:text-gray-400">
            {product.rating} ({product.rating_count.toLocaleString()})
          </span>
        </div>

        <div className="h-12 flex items-center">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight line-clamp-2 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors duration-300">
            {product.name}
          </h3>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
          {product.short_description}
        </p>

        <div className="flex items-center justify-between">
          {product.on_sale ? (
            <div className="flex items-center space-x-2">
              <span className="text-xl font-black bg-gradient-to-r from-violet-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                {formatPrice(product.sale_price)}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                {formatPrice(product.regular_price)}
              </span>
            </div>
          ) : (
            <span className="text-xl font-black bg-gradient-to-r from-violet-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {product.categories.slice(0, 2).map((category) => (
            <span
              key={category.id}
              className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs px-2 py-1 rounded-full font-medium"
            >
              {category.name}
            </span>
          ))}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={product.stock_status === "outofstock"}
          className={`w-full py-3 px-4 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 transform ${
            product.stock_status === "outofstock"
              ? "bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-violet-500 to-teal-600 hover:from-violet-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
          }`}
        >
          <ShoppingCart className="w-4 h-4 inline mr-2" />
          {product.stock_status === "outofstock"
            ? "Out of Stock"
            : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
