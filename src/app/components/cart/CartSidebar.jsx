// components/cart/CartSidebar.jsx
"use client";
import { useEffect } from "react";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

const CartSidebar = ({ isOpen, onClose }) => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(item.id, item.attributes);
    } else {
      updateQuantity(item.id, item.attributes, newQuantity);
    }
  };

  const handleRemoveItem = (item) => {
    removeFromCart(item.id, item.attributes);
  };

  const getAttributesDisplay = (attributes) => {
    return Object.entries(attributes)
      .map(([key, value]) => `${key}: ${value}`)
      .join(", ");
  };

  // Close sidebar when clicking outside
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-6 h-6 text-violet-600" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Shopping Cart
            </h2>
            {cart.totalItems > 0 && (
              <span className="bg-violet-500 text-white text-xs px-2 py-1 rounded-full">
                {cart.totalItems}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex flex-col h-full">
          {cart.items.length === 0 ? (
            /* Empty Cart */
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <div className="text-6xl mb-4 opacity-50">🛒</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Your cart is empty
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Start shopping to add items to your cart
              </p>
              <button
                onClick={onClose}
                className="bg-gradient-to-r from-violet-500 to-teal-600 hover:from-violet-600 hover:to-teal-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.items.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4"
                  >
                    <div className="flex items-start space-x-4">
                      {/* Product Image */}
                      <div className="w-16 h-16 bg-white dark:bg-gray-700 rounded-xl flex items-center justify-center text-2xl shadow-sm">
                        {item.image}
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm leading-tight mb-1">
                          {item.name}
                        </h4>

                        {/* Attributes */}
                        {Object.keys(item.attributes).length > 0 && (
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                            {getAttributesDisplay(item.attributes)}
                          </p>
                        )}

                        {/* Price and Controls */}
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-violet-600">
                                {formatPrice(item.price)}
                              </span>
                              {item.regularPrice > item.price && (
                                <span className="text-xs text-gray-500 line-through">
                                  {formatPrice(item.regularPrice)}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              Total: {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() =>
                                handleQuantityChange(item, item.quantity - 1)
                              }
                              className="p-1 hover:bg-white dark:hover:bg-gray-700 rounded transition-colors"
                            >
                              <Minus className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                            </button>
                            <span className="w-8 text-center font-semibold text-gray-900 dark:text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                handleQuantityChange(item, item.quantity + 1)
                              }
                              disabled={item.quantity >= item.maxStock}
                              className="p-1 hover:bg-white dark:hover:bg-gray-700 rounded transition-colors disabled:opacity-50"
                            >
                              <Plus className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                            </button>
                            <button
                              onClick={() => handleRemoveItem(item)}
                              className="p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors ml-2"
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="border-t border-gray-200 dark:border-gray-700 p-6 space-y-4">
                {/* Clear Cart Button */}
                <button
                  onClick={clearCart}
                  className="w-full text-center text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium"
                >
                  Clear Cart
                </button>

                {/* Total */}
                <div className="flex justify-between items-center text-lg font-bold text-gray-900 dark:text-white">
                  <span>Total:</span>
                  <span className="text-2xl bg-gradient-to-r from-violet-600 to-teal-600 bg-clip-text text-transparent">
                    {formatPrice(cart.totalAmount)}
                  </span>
                </div>

                {/* Checkout Buttons */}
                <div className="space-y-3">
                  <button className="w-full bg-gradient-to-r from-violet-500 to-teal-600 hover:from-violet-600 hover:to-teal-700 text-white py-3 px-6 rounded-xl font-bold transition-all duration-300 transform hover:scale-105">
                    Proceed to Checkout
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white py-3 px-6 rounded-xl font-medium transition-all duration-300"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
