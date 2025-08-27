import { X } from "lucide-react";
import ProductCard from "@/app/components/ui/ProductCard";

export default function ProductsList({
  products,
  totalProducts,
  filters,
  categories,
  updateFilter,
}) {
  const handleCategoryRemove = (categorySlug) => {
    const newCategories = filters.selectedCategories.filter(
      (c) => c !== categorySlug
    );
    updateFilter("selectedCategories", newCategories);
  };

  const hasActiveFilters =
    filters.selectedCategories.length > 0 ||
    filters.onSaleOnly ||
    filters.inStockOnly;

  return (
    <>
      {/* Results Summary */}
      <div className="flex items-center justify-between mb-6">
        <div className="text-gray-600 dark:text-gray-400">
          Showing{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            {products.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-900 dark:text-white">
            {totalProducts}
          </span>{" "}
          products
          {filters.searchQuery && (
            <span>
              {" "}
              for "
              <span className="font-semibold text-emerald-600">
                {filters.searchQuery}
              </span>
              "
            </span>
          )}
        </div>

        {/* Active Filters */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2">
            {filters.selectedCategories.map((categorySlug) => {
              const category = categories.find((c) => c.slug === categorySlug);
              return (
                <span
                  key={categorySlug}
                  className="inline-flex items-center bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-sm px-3 py-1 rounded-full"
                >
                  {category?.name}
                  <button
                    onClick={() => handleCategoryRemove(categorySlug)}
                    className="ml-2 hover:text-emerald-900 dark:hover:text-emerald-100"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              );
            })}
            {filters.onSaleOnly && (
              <span className="inline-flex items-center bg-red-100 text-red-700 text-sm px-3 py-1 rounded-full">
                On Sale
                <button
                  onClick={() => updateFilter("onSaleOnly", false)}
                  className="ml-2"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {filters.inStockOnly && (
              <span className="inline-flex items-center bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full">
                In Stock
                <button
                  onClick={() => updateFilter("inStockOnly", false)}
                  className="ml-2"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Products Grid/List */}
      {products.length > 0 ? (
        <div
          className={`grid gap-6 ${
            filters.viewMode === "grid"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "grid-cols-1"
          }`}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              viewMode={filters.viewMode}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            No products found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Try adjusting your search criteria or clearing some filters
          </p>
        </div>
      )}
    </>
  );
}
