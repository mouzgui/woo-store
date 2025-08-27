import { PRODUCTS_DATA } from "@/app/configs/products";

export function generateCollections() {
  const collections = [];

  // Featured Products Collection
  const featuredProducts = PRODUCTS_DATA.filter((product) => product.featured);
  if (featuredProducts.length > 0) {
    collections.push({
      id: "featured",
      title: "Editor's Choice",
      subtitle: "Handpicked Excellence",
      description:
        "Our team's carefully curated selection of premium products that define quality and innovation.",
      products: featuredProducts,
      productCount: featuredProducts.length,
      totalValue: featuredProducts.reduce(
        (sum, p) => sum + (p.sale_price || p.price),
        0
      ),
      backgroundImage:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
      color: "from-purple-600 to-pink-600",
      icon: "⭐",
      badge: "Premium",
      stats: {
        avgRating: (
          featuredProducts.reduce((sum, p) => sum + (p.rating || 0), 0) /
          featuredProducts.length
        ).toFixed(1),
        totalReviews: featuredProducts.reduce(
          (sum, p) => sum + (p.rating_count || 0),
          0
        ),
      },
    });
  }

  // On Sale Collection
  const saleProducts = PRODUCTS_DATA.filter((product) => product.on_sale);
  if (saleProducts.length > 0) {
    collections.push({
      id: "sale",
      title: "Flash Sale",
      subtitle: "Limited Time Offers",
      description:
        "Incredible savings on premium products. Don't miss these exclusive deals while they last.",
      products: saleProducts,
      productCount: saleProducts.length,
      totalValue: saleProducts.reduce(
        (sum, p) => sum + (p.price - (p.sale_price || p.price)),
        0
      ),
      backgroundImage:
        "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800",
      color: "from-red-500 to-orange-500",
      icon: "🔥",
      badge: "Hot Deal",
      stats: {
        maxDiscount: Math.max(
          ...saleProducts.map((p) =>
            Math.round(((p.price - (p.sale_price || p.price)) / p.price) * 100)
          )
        ),
        totalSavings: saleProducts.reduce(
          (sum, p) => sum + (p.price - (p.sale_price || p.price)),
          0
        ),
      },
    });
  }

  // Category-based Collections
  const categoryGroups = {};
  PRODUCTS_DATA.forEach((product) => {
    (product.categories || []).forEach((category) => {
      if (!categoryGroups[category.slug]) {
        categoryGroups[category.slug] = {
          category,
          products: [],
          totalValue: 0,
          avgRating: 0,
        };
      }
      categoryGroups[category.slug].products.push(product);
      categoryGroups[category.slug].totalValue +=
        product.sale_price || product.price;
    });
  });

  // Create collections for categories with multiple products
  Object.values(categoryGroups)
    .filter((group) => group.products.length >= 2)
    .forEach((group, index) => {
      const categoryImages = {
        electronics:
          "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800",
        audio:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
        fashion:
          "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800",
        "bags-accessories":
          "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
        wearables:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
        "health-fitness":
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
        "home-garden":
          "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
        appliances:
          "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800",
        gaming:
          "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800",
      };

      const colors = [
        "from-blue-600 to-indigo-600",
        "from-green-600 to-teal-600",
        "from-yellow-500 to-orange-500",
        "from-indigo-600 to-purple-600",
        "from-pink-500 to-rose-500",
      ];

      const icons = {
        electronics: "🔌",
        audio: "🎧",
        fashion: "👗",
        "bags-accessories": "👜",
        wearables: "⌚",
        "health-fitness": "💪",
        "home-garden": "🏠",
        appliances: "🏠",
        gaming: "🎮",
      };

      collections.push({
        id: group.category.slug,
        title: group.category.name,
        subtitle: `${group.products.length} Premium Items`,
        description: `Explore our exclusive ${group.category.name.toLowerCase()} collection featuring cutting-edge technology and premium quality.`,
        products: group.products,
        productCount: group.products.length,
        totalValue: group.totalValue,
        backgroundImage:
          categoryImages[group.category.slug] ||
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
        color: colors[index % colors.length],
        icon: icons[group.category.slug] || "✨",
        badge: "New",
        stats: {
          avgRating: (
            group.products.reduce((sum, p) => sum + (p.rating || 0), 0) /
            group.products.length
          ).toFixed(1),
          priceRange: {
            min: Math.min(
              ...group.products.map((p) => p.sale_price || p.price)
            ),
            max: Math.max(
              ...group.products.map((p) => p.sale_price || p.price)
            ),
          },
        },
      });
    });

  // New Arrivals (based on date_created)
  const sortedByDate = [...PRODUCTS_DATA].sort(
    (a, b) => new Date(b.date_created) - new Date(a.date_created)
  );
  const newArrivals = sortedByDate.slice(0, 3);

  if (newArrivals.length > 0) {
    collections.push({
      id: "new-arrivals",
      title: "New Arrivals",
      subtitle: "Fresh & Trending",
      description:
        "Be the first to discover our latest additions. Stay ahead with the newest trends and innovations.",
      products: newArrivals,
      productCount: newArrivals.length,
      totalValue: newArrivals.reduce(
        (sum, p) => sum + (p.sale_price || p.price),
        0
      ),
      backgroundImage:
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800",
      color: "from-emerald-600 to-cyan-600",
      icon: "✨",
      badge: "Just In",
      stats: {
        latestDate: new Date(newArrivals[0].date_created).toLocaleDateString(),
        avgRating: (
          newArrivals.reduce((sum, p) => sum + (p.rating || 0), 0) /
          newArrivals.length
        ).toFixed(1),
      },
    });
  }

  return collections;
}

export function getCollectionById(id) {
  const collections = generateCollections();
  return collections.find((collection) => collection.id === id);
}

export function getFeaturedCollections(limit = 6) {
  const collections = generateCollections();
  return collections.slice(0, limit);
}
