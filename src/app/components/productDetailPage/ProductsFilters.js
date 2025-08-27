import {
  Search,
  ChevronDown,
  Grid3X3,
  LayoutList,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";

export default function ProductsFilters({
  filters,
  categories,
  showFilters,
  setShowFilters,
  updateFilter,
  clearFilters,
}) {
  const handleCategoryToggle = (categorySlug) => {
    const newCategories = filters.selectedCategories.includes(categorySlug)
      ? filters.selectedCategories.filter((c) => c !== categorySlug)
      : [...filters.selectedCategories, categorySlug];
    updateFilter("selectedCategories", newCategories);
  };

  const hasActiveFilters =
    filters.selectedCategories.length > 0 ||
    filters.onSaleOnly ||
    filters.inStockOnly ||
    filters.minRating > 0;

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 mb-8 border border-gray-100 dark:border-gray-800">
      <div className="flex flex-col lg:flex-row gap-4 items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search products..."
            value={filters.searchQuery}
            onChange={(e) => updateFilter("searchQuery", e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-violet-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>

        <div className="flex items-center space-x-4">
          {/* Sort */}
          <div className="relative">
            <select
              value={filters.sortBy}
              onChange={(e) => updateFilter("sortBy", e.target.value)}
              className="appearance-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 pr-10 focus:ring-2 focus:ring-violet-500"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
          </div>

          {/* View Mode */}
          <div className="flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
            {["grid", "list"].map((mode) => (
              <button
                key={mode}
                onClick={() => updateFilter("viewMode", mode)}
                className={`p-2 rounded-lg transition-colors ${
                  filters.viewMode === mode
                    ? "bg-white dark:bg-gray-700 text-violet-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {mode === "grid" ? (
                  <Grid3X3 className="w-5 h-5" />
                ) : (
                  <LayoutList className="w-5 h-5" />
                )}
              </button>
            ))}
          </div>

          {/* Filters Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-3 rounded-xl transition-colors"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="bg-white/20 rounded-full px-2 py-1 text-xs">
                {filters.selectedCategories.length +
                  (filters.onSaleOnly ? 1 : 0) +
                  (filters.inStockOnly ? 1 : 0) +
                  (filters.minRating > 0 ? 1 : 0)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Categories */}
            {categories.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  Categories
                </h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {categories.map((category) => (
                    <label
                      key={category.slug}
                      className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 p-1 rounded"
                    >
                      <input
                        type="checkbox"
                        checked={filters.selectedCategories.includes(
                          category.slug
                        )}
                        onChange={() => handleCategoryToggle(category.slug)}
                        className="rounded text-violet-600 focus:ring-violet-500"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {category.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Price Range */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Price Range
              </h3>
              <div className="space-y-3">
                <input
                  type="range"
                  min="0"
                  max="1000"
                  step="10"
                  value={filters.priceRange[1]}
                  onChange={(e) =>
                    updateFilter("priceRange", [
                      filters.priceRange[0],
                      parseInt(e.target.value),
                    ])
                  }
                  className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>${filters.priceRange[0]}</span>
                  <span>${filters.priceRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Special Filters */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Special Filters
              </h3>
              <div className="space-y-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.onSaleOnly}
                    onChange={(e) =>
                      updateFilter("onSaleOnly", e.target.checked)
                    }
                    className="rounded text-violet-600 focus:ring-violet-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    On Sale Only
                  </span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStockOnly}
                    onChange={(e) =>
                      updateFilter("inStockOnly", e.target.checked)
                    }
                    className="rounded text-violet-600 focus:ring-violet-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    In Stock Only
                  </span>
                </label>
              </div>
            </div>

            {/* Rating Filter */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                Minimum Rating
              </h3>
              <div className="space-y-2">
                {[4, 3, 2, 1, 0].map((rating) => (
                  <label
                    key={rating}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="rating"
                      checked={filters.minRating === rating}
                      onChange={() => updateFilter("minRating", rating)}
                      className="text-violet-600 focus:ring-violet-500"
                    />
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < rating
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="text-sm text-gray-700 dark:text-gray-300 ml-1">
                        {rating > 0 ? `${rating}+ Stars` : "All Ratings"}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          {(hasActiveFilters || filters.searchQuery) && (
            <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={clearFilters}
                className="flex items-center space-x-2 text-red-600 hover:text-red-700 transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Clear All Filters</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
