import { PRODUCTS_DATA } from "@/app/configs/products";
import ProductCard from "@/app/components/ui/ProductCard";

const ProductsSection = () => {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Discover our handpicked selection of premium products
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {PRODUCTS_DATA.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
export default ProductsSection;
