import { apiClient } from "./apiClient";
import { PRODUCTS_DATA } from "../configs/products"; // Fallback data

class ProductService {
  async getProduct(productId) {
    try {
      // Try WooCommerce API first
      if (process.env.NEXT_PUBLIC_WOOCOMMERCE_API_URL) {
        return await this.getProductFromWooCommerce(productId);
      }

      // Fallback to hardcoded data
      return this.getProductFromHardcoded(productId);
    } catch (error) {
      console.error("Product service error:", error);
      // Fallback to hardcoded data on API failure
      return this.getProductFromHardcoded(productId);
    }
  }

  async getProductFromWooCommerce(productId) {
    const response = await apiClient.get(`/products/${productId}`);
    return this.normalizeWooCommerceProduct(response.data);
  }

  getProductFromHardcoded(productId) {
    const product = PRODUCTS_DATA.find((p) => p.id === parseInt(productId));
    if (!product) {
      throw new Error("Product not found");
    }
    return product;
  }

  normalizeWooCommerceProduct(wooProduct) {
    return {
      id: wooProduct.id,
      name: wooProduct.name,
      slug: wooProduct.slug,
      short_description: wooProduct.short_description,
      description: wooProduct.description,
      sku: wooProduct.sku,
      price: parseFloat(wooProduct.price),
      regular_price: parseFloat(wooProduct.regular_price),
      sale_price: wooProduct.sale_price
        ? parseFloat(wooProduct.sale_price)
        : null,
      on_sale: wooProduct.on_sale,
      stock_status: wooProduct.stock_status,
      stock_quantity: wooProduct.stock_quantity,
      manage_stock: wooProduct.manage_stock,
      weight: wooProduct.weight,
      dimensions: wooProduct.dimensions,
      shipping_class: wooProduct.shipping_class,
      images:
        wooProduct.images?.map((img) => ({
          id: img.id,
          src: img.src,
          alt: img.alt || wooProduct.name,
        })) || [],
      categories: wooProduct.categories || [],
      attributes:
        wooProduct.attributes?.map((attr) => ({
          id: attr.id,
          name: attr.name,
          options: attr.options || [],
        })) || [],
      rating: parseFloat(wooProduct.average_rating) || 0,
      rating_count: wooProduct.rating_count || 0,
      featured: wooProduct.featured || false,
      currency: "USD", // This should come from WooCommerce settings
    };
  }
}

export const productService = new ProductService();
