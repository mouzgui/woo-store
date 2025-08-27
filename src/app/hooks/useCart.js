import { useState, useCallback } from "react";
import { cartService } from "@/app/services/cartService";
import { toast } from "@/app/utils/toast";

export const useCart = () => {
  const [isAdding, setIsAdding] = useState(false);

  const addToCart = useCallback(async (item) => {
    setIsAdding(true);
    try {
      await cartService.addToCart(item);
      toast.success(`Added ${item.quantity}x ${item.name} to cart!`);
      return true;
    } catch (error) {
      toast.error("Failed to add item to cart");
      return false;
    } finally {
      setIsAdding(false);
    }
  }, []);

  return { addToCart, isAdding };
};
