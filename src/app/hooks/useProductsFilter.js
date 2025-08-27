import { useState, useMemo } from "react";

export function useProductsFilter(products = []) {
  const [filters, setFilters] = useState({
    searchQuery: "",
    selectedCategories: [],
    priceRange: [0, 1000],
    sortBy: "featured",
    viewMode: "grid",
    onSaleOnly: false,
    inStockOnly: false,
    minRating: 0,
  });

  const categories = useMemo(() => {
    if (!Array.isArray(products)) return [];

    const allCategories = products.flatMap(
      (product) => product.categories || []
    );
    return Array.from(
      new Map(allCategories.map((cat) => [cat.slug, cat])).values()
    );
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!Array.isArray(products)) return [];

    let filtered = products.filter((product) => {
      const matchesSearch =
        !filters.searchQuery ||
        [product.name, product.short_description, product.description].some(
          (field) =>
            field?.toLowerCase().includes(filters.searchQuery.toLowerCase())
        ) ||
        (product.tags || []).some((tag) =>
          tag.toLowerCase().includes(filters.searchQuery.toLowerCase())
        );

      const matchesCategory =
        filters.selectedCategories.length === 0 ||
        (product.categories || []).some((cat) =>
          filters.selectedCategories.includes(cat.slug)
        );

      const currentPrice =
        product.on_sale && product.sale_price
          ? product.sale_price
          : product.price || 0;
      const matchesPrice =
        currentPrice >= filters.priceRange[0] &&
        currentPrice <= filters.priceRange[1];

      const matchesSale = !filters.onSaleOnly || product.on_sale;
      const matchesStock =
        !filters.inStockOnly ||
        product.stock_status === "instock" ||
        product.in_stock;
      const matchesRating = (product.rating || 0) >= filters.minRating;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPrice &&
        matchesSale &&
        matchesStock &&
        matchesRating
      );
    });

    // Apply sorting
    const sortFunctions = {
      "price-low": (a, b) => getPrice(a) - getPrice(b),
      "price-high": (a, b) => getPrice(b) - getPrice(a),
      rating: (a, b) => (b.rating || 0) - (a.rating || 0),
      newest: (a, b) => (b.id || 0) - (a.id || 0),
      featured: (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0),
    };

    if (sortFunctions[filters.sortBy]) {
      filtered.sort(sortFunctions[filters.sortBy]);
    }

    return filtered;
  }, [products, filters]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      searchQuery: "",
      selectedCategories: [],
      priceRange: [0, 1000],
      sortBy: "featured",
      viewMode: "grid",
      onSaleOnly: false,
      inStockOnly: false,
      minRating: 0,
    });
  };

  return {
    filters,
    filteredProducts,
    categories,
    updateFilter,
    clearFilters,
  };
}

function getPrice(product) {
  return product.on_sale && product.sale_price
    ? product.sale_price
    : product.price || 0;
}
