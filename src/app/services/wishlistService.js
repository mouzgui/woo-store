class WishlistService {
  async addToWishlist(productId) {
    if (process.env.NEXT_PUBLIC_WOOCOMMERCE_API_URL) {
      return await apiClient.post("/wishlist/add", { product_id: productId });
    }

    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    if (!wishlist.includes(productId)) {
      wishlist.push(productId);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }
  }

  async removeFromWishlist(productId) {
    if (process.env.NEXT_PUBLIC_WOOCOMMERCE_API_URL) {
      return await apiClient.delete(`/wishlist/remove/${productId}`);
    }

    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
    const filtered = wishlist.filter((id) => id !== productId);
    localStorage.setItem("wishlist", JSON.stringify(filtered));
  }
}

export const wishlistService = new WishlistService();
