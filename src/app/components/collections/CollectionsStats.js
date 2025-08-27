import { motion } from "framer-motion";
import { Package, Star, Tag, TrendingUp } from "lucide-react";

export default function CollectionsStats({ collections }) {
  const totalProducts = collections.reduce((sum, c) => sum + c.productCount, 0);
  const totalValue = collections.reduce((sum, c) => sum + c.totalValue, 0);
  const avgRating =
    collections.reduce((sum, c) => {
      const rating = parseFloat(c.stats?.avgRating || 0);
      return sum + rating;
    }, 0) / collections.length;
  const saleCollections = collections.filter((c) => c.id === "sale").length;

  const stats = [
    {
      icon: Package,
      value: collections.length,
      label: "Collections",
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      icon: TrendingUp,
      value: totalProducts,
      label: "Products",
      color: "text-emerald-600",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/20",
    },
    {
      icon: Star,
      value: avgRating.toFixed(1),
      label: "Avg Rating",
      color: "text-yellow-600",
      bgColor: "bg-yellow-100 dark:bg-yellow-900/20",
    },
    {
      icon: Tag,
      value: `$${totalValue.toLocaleString()}`,
      label: "Total Value",
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-12 sm:mb-16 md:mb-20"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start sm:space-x-3 md:space-x-4 text-center sm:text-left">
              <div
                className={`p-2 sm:p-3 rounded-lg sm:rounded-xl ${stat.bgColor} mb-2 sm:mb-0 flex-shrink-0`}
              >
                <stat.icon
                  className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 ${stat.color}`}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className={`text-lg sm:text-xl md:text-2xl font-black ${stat.color} leading-tight break-words`}
                >
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
