class CartService {
  async addToCart(item) {
    try {
      if (process.env.NEXT_PUBLIC_WOOCOMMERCE_API_URL) {
        return await this.addToWooCommerceCart(item);
      }

      // Fallback to localStorage or custom implementation
      return await this.addToLocalCart(item);
    } catch (error) {
      throw new Error("Failed to add item to cart");
    }
  }

  async addToWooCommerceCart(item) {
    const response = await apiClient.post("/cart/add-item", {
      product_id: item.id,
      quantity: item.quantity,
      variation: item.attributes,
    });
    return response.data;
  }

  async addToLocalCart(item) {
    // Implement local cart logic here
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    return item;
  }
}

export const cartService = new CartService();
