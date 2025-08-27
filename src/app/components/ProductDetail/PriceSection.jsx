import React from "react";
import { Share2, Package } from "lucide-react";
import { formatPrice } from "../../utils/formatters";
import { getStockStatus, calculateSavings } from "../../utils/stockHelpers";

export const PriceSection = ({ product }) => {
  const stockInfo = getStockStatus(product);
  const savings = calculateSavings(product);

  const displayPrice = product.on_sale ? product.sale_price : product.price;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-800">
      <div className="flex items-center justify-between mb-4">
        <div className="space-y-1">
          {product.on_sale ? (
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <span className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-violet-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  {formatPrice(product.sale_price, product.currency)}
                </span>
                <span className="text-xl text-gray-500 line-through">
                  {formatPrice(product.regular_price, product.currency)}
                </span>
              </div>
              {savings && (
                <div className="flex items-center space-x-2">
                  <span className="bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-medium">
                    Save {formatPrice(savings.amount, product.currency)} (
                    {savings.percentage}%)
                  </span>
                </div>
              )}
            </div>
          ) : (
            <span className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-violet-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              {formatPrice(displayPrice, product.currency)}
            </span>
          )}
        </div>
        <button className="p-2 text-gray-600 hover:text-violet-600 dark:text-gray-400 dark:hover:text-violet-400 transition-colors">
          <Share2 className="w-5 h-5" />
        </button>
      </div>

      {stockInfo && (
        <div
          className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-medium ${stockInfo.bgColor} ${stockInfo.color}`}
        >
          <Package className="w-4 h-4 mr-2" />
          {stockInfo.text}
        </div>
      )}
    </div>
  );
};
