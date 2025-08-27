export default function ProductsHeader({ totalProducts }) {
  return (
    <div className="relative bg-gradient-to-r from-violet-600 via-teal-600 to-cyan-600 text-white py-20 overflow-hidden mt-8">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative container mx-auto px-6 text-center">
        <h1 className="text-6xl font-black mb-6 bg-gradient-to-r from-white to-violet-100 bg-clip-text text-transparent">
          Premium Products
        </h1>
        <p className="text-xl text-violet-100 mb-8 max-w-2xl mx-auto">
          Discover our curated collection of premium products with cutting-edge
          technology and exceptional quality
        </p>

        <div className="flex justify-center space-x-4 text-sm">
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            ✨ {totalProducts} Products
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            🚚 Free Shipping
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
            ⭐ Premium Quality
          </div>
        </div>
      </div>
    </div>
  );
}
