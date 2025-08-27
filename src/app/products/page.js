"use client";
import { useState } from "react";
import { PRODUCTS_DATA } from "@/app/configs/products";
import ProductsHeader from "@/app/components/productDetailPage/ProductsHeader";
import ProductsFilters from "@/app/components/productDetailPage/ProductsFilters";
import ProductsList from "@/app/components/productDetailPage/ProductsList";
import { useProductsFilter } from "@/app/hooks/useProductsFilter";

export default function ProductsPage() {
  const [showFilters, setShowFilters] = useState(false);

  const { filters, filteredProducts, categories, updateFilter, clearFilters } =
    useProductsFilter(PRODUCTS_DATA);

  if (!PRODUCTS_DATA?.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold mb-4">Products Not Available</h2>
          <button
            onClick={() => window.location.reload()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <ProductsHeader totalProducts={PRODUCTS_DATA.length} />

      <div className="container mx-auto px-6 py-8">
        <ProductsFilters
          filters={filters}
          categories={categories}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          updateFilter={updateFilter}
          clearFilters={clearFilters}
        />

        <ProductsList
          products={filteredProducts}
          totalProducts={PRODUCTS_DATA.length}
          filters={filters}
          categories={categories}
          updateFilter={updateFilter}
        />
      </div>
    </div>
  );
}
