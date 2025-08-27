import React from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";

export const QuantitySelector = ({
  quantity,
  onQuantityChange,
  maxQuantity,
  onAddToCart,
  isAdding,
  stockAvailable,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <span className="text-lg font-semibold text-gray-900 dark:text-white">
          Quantity:
        </span>
        <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-xl">
          <button
            onClick={() => onQuantityChange(quantity - 1)}
            disabled={quantity <= 1}
            className="p-3 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="px-6 py-3 font-semibold text-lg">{quantity}</span>
          <button
            onClick={() => onQuantityChange(quantity + 1)}
            disabled={quantity >= maxQuantity}
            className="p-3 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <button
        onClick={onAddToCart}
        disabled={!stockAvailable || isAdding}
        className={`w-full py-4 px-6 rounded-xl text-lg font-bold tracking-wide transition-all duration-300 transform ${
          !stockAvailable || isAdding
            ? "bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
            : "bg-gradient-to-r from-violet-500 to-teal-600 hover:from-violet-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
        }`}
      >
        <ShoppingCart className="w-5 h-5 inline mr-3" />
        {isAdding
          ? "Adding..."
          : !stockAvailable
          ? "Out of Stock"
          : `Add ${quantity} to Cart`}
      </button>
    </div>
  );
};
