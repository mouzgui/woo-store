export const getStockStatus = (product) => {
  if (!product) return null;

  if (product.stock_status === "outofstock") {
    return {
      text: "Out of Stock",
      color: "text-red-500",
      bgColor: "bg-red-50 dark:bg-red-900/20",
      available: false,
    };
  }

  if (product.manage_stock && product.stock_quantity <= 5) {
    return {
      text: `Only ${product.stock_quantity} left in stock`,
      color: "text-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-900/20",
      available: true,
    };
  }

  return {
    text: "In Stock",
    color: "text-green-500",
    bgColor: "bg-green-50 dark:bg-green-900/20",
    available: true,
  };
};

export const calculateSavings = (product) => {
  if (!product || !product.on_sale) return null;

  const savings = product.regular_price - product.sale_price;
  const percentage = Math.round((savings / product.regular_price) * 100);

  return { amount: savings, percentage };
};
