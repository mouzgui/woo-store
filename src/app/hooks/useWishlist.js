import { useState, useCallback } from "react";
import { wishlistService } from "../services/wishlistService";

export const useWishlist = (productId) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleWishlist = useCallback(async () => {
    setLoading(true);
    try {
      if (isWishlisted) {
        await wishlistService.removeFromWishlist(productId);
        setIsWishlisted(false);
      } else {
        await wishlistService.addToWishlist(productId);
        setIsWishlisted(true);
      }
    } catch (error) {
      console.error("Wishlist error:", error);
    } finally {
      setLoading(false);
    }
  }, [productId, isWishlisted]);

  return { isWishlisted, toggleWishlist, loading };
};
