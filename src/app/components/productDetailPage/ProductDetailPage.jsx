"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

// Hooks
import { useProduct } from "@/app/hooks/useProduct";
import { useCart } from "@/app/hooks/useCart";
import { useWishlist } from "@/app/hooks/useWishlist";

// Components
import { LoadingState } from "@/app/components/ProductDetail/LoadingState";
import { ErrorState } from "@/app/components/ProductDetail/ErrorState";

import { NotFoundState } from "@/app/components/ProductDetail/NotFoundState";
import { Breadcrumb } from "@/app/components/ProductDetail/Breadcrumb";
import { ProductImages } from "@/app/components/ProductDetail/ProductImages";
import { ProductInfo } from "@/app/components/ProductDetail/ProductInfo";
import { PriceSection } from "@/app/components/ProductDetail/PriceSection";
import { AttributeSelector } from "@/app/components/ProductDetail/AttributeSelector";
import { QuantitySelector } from "@/app/components/ProductDetail/QuantitySelector";
import { ProductFeatures } from "@/app/components/ProductDetail/ProductFeatures";
import { ProductTabs } from "@/app/components/ProductDetail/ProductTabs";

// Utils
import { getStockStatus } from "@/app/utils/stockHelpers";

const ProductDetailPage = () => {
  const params = useParams();
  const router = useRouter();

  // Hooks
  const { product, loading, error, refetch } = useProduct(params.id);
  const { addToCart, isAdding } = useCart();
  const {
    isWishlisted,
    toggleWishlist,
    loading: wishlistLoading,
  } = useWishlist(params.id);

  // Local state
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedAttributes, setSelectedAttributes] = useState({});
  const [activeTab, setActiveTab] = useState("description");

  // Initialize selected attributes when product loads
  useEffect(() => {
    if (product?.attributes) {
      const initialAttributes = {};
      product.attributes.forEach((attr) => {
        if (attr.options?.length > 0) {
          initialAttributes[attr.name] = attr.options[0];
        }
      });
      setSelectedAttributes(initialAttributes);
    }
  }, [product]);

  // Reset states when product changes
  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    setActiveTab("description");
  }, [product?.id]);

  // Event handlers
  const handleNavigate = (path) => {
    router.push(path);
  };

  const handleQuantityChange = (newQuantity) => {
    const maxQuantity = product?.stock_quantity || 999;
    if (newQuantity >= 1 && newQuantity <= maxQuantity) {
      setQuantity(newQuantity);
    }
  };

  const handleAttributeChange = (attributeName, value) => {
    setSelectedAttributes((prev) => ({
      ...prev,
      [attributeName]: value,
    }));
  };

  const handleAddToCart = async () => {
    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.on_sale ? product.sale_price : product.price,
      quantity,
      attributes: selectedAttributes,
      image: product.images?.[0],
    };

    await addToCart(cartItem);
  };

  // Loading state
  if (loading) {
    return <LoadingState />;
  }

  // Error state
  if (error && !product) {
    return (
      <ErrorState
        error={error}
        onRetry={refetch}
        onBackToProducts={() => handleNavigate("/products")}
      />
    );
  }

  // Not found state
  if (!product) {
    return (
      <NotFoundState onBackToProducts={() => handleNavigate("/products")} />
    );
  }

  const stockInfo = getStockStatus(product);
  const maxQuantity = product.stock_quantity || 999;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 mt-22">
      <Breadcrumb product={product} onNavigate={handleNavigate} />

      <div className="container mx-auto px-6 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <ProductImages
            product={product}
            selectedImage={selectedImage}
            onImageSelect={setSelectedImage}
          />

          {/* Product Info */}
          <div className="space-y-6">
            <ProductInfo
              product={product}
              isWishlisted={isWishlisted}
              onWishlistToggle={toggleWishlist}
              wishlistLoading={wishlistLoading}
            />

            <PriceSection product={product} />

            <AttributeSelector
              attributes={product.attributes}
              selectedAttributes={selectedAttributes}
              onAttributeChange={handleAttributeChange}
            />

            <QuantitySelector
              quantity={quantity}
              onQuantityChange={handleQuantityChange}
              maxQuantity={maxQuantity}
              onAddToCart={handleAddToCart}
              isAdding={isAdding}
              stockAvailable={stockInfo?.available}
            />

            <ProductFeatures />
          </div>
        </div>

        {/* Product Details Tabs */}
        <ProductTabs
          product={product}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>
    </div>
  );
};

export default ProductDetailPage;
