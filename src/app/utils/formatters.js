export const formatPrice = (price, currency = "USD") => {
  if (price === null || price === undefined) return "";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
  }).format(price);
};

export const formatNumber = (number) => {
  return new Intl.NumberFormat("en-US").format(number);
};
