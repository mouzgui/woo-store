import React from "react";

export const NotFoundState = ({ onBackToProducts }) => (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
    <div className="text-center">
      <div className="text-6xl mb-4">🔍</div>
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Product Not Found
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        The product you're looking for doesn't exist.
      </p>
      <button
        onClick={onBackToProducts}
        className="bg-gradient-to-r from-violet-500 to-teal-600 hover:from-violet-600 hover:to-teal-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
      >
        Back to Products
      </button>
    </div>
  </div>
);
