import React from "react";

export const ErrorState = ({ error, onRetry, onBackToProducts }) => (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
    <div className="text-center max-w-md">
      <div className="text-6xl mb-4">⚠️</div>
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        Something went wrong
      </h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        {error || "Failed to load product details"}
      </p>
      <div className="space-x-4">
        <button
          onClick={onRetry}
          className="bg-gradient-to-r from-violet-500 to-teal-600 hover:from-violet-600 hover:to-teal-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
        >
          Try Again
        </button>
        <button
          onClick={onBackToProducts}
          className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
        >
          Back to Products
        </button>
      </div>
    </div>
  </div>
);
