// app/products/[id]/page.js
"use client";
import { Suspense } from "react";
import ProductDetailPage from "@/app/components/productDetailPage/ProductDetailPage";

// Loading component for better UX
function ProductDetailLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6 py-8">
        {/* Breadcrumb skeleton */}
        <div className="mb-8">
          <div className="flex space-x-2">
            <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Image skeleton */}
          <div className="space-y-4">
            <div className="aspect-square bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl">
              <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-2xl animate-pulse"></div>
            </div>
            <div className="flex space-x-2">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse"
                ></div>
              ))}
            </div>
          </div>

          {/* Content skeleton */}
          <div className="space-y-6">
            <div>
              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4 animate-pulse"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2 animate-pulse"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3 animate-pulse"></div>
            </div>

            <div className="flex space-x-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-5 h-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"
                ></div>
              ))}
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
              <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4 animate-pulse"></div>
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3 animate-pulse"></div>
            </div>

            <div className="space-y-4">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/4 animate-pulse"></div>
              <div className="flex space-x-2">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-10 w-20 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse"
                  ></div>
                ))}
              </div>
            </div>

            <div className="h-14 bg-gray-200 dark:bg-gray-700 rounded-xl w-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Error boundary component
function ProductDetailError({ error, reset }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Something went wrong!
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {error?.message || "An error occurred while loading the product."}
        </p>
        <div className="space-x-4">
          <button
            onClick={reset}
            className="bg-gradient-to-r from-violet-500 to-teal-600 hover:from-violet-600 hover:to-teal-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
          >
            Try Again
          </button>
          <button
            onClick={() => window.history.back()}
            className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}

// Main page component with error boundary
export default function ProductPage() {
  return (
    <Suspense fallback={<ProductDetailLoading />}>
      <ProductDetailPage />
    </Suspense>
  );
}
