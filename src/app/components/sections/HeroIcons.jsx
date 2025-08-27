import { ShoppingBag, Star, Truck, Shield } from "lucide-react";

const HeroIcons = () => {
  const icons = [
    { Icon: ShoppingBag, gradient: "from-violet-400 to-purple-500" },
    { Icon: Star, gradient: "from-purple-400 to-cyan-500" },
    { Icon: Truck, gradient: "from-cyan-400 to-blue-500" },
    { Icon: Shield, gradient: "from-green-400 to-violet-500" },
  ];

  return (
    <div className="relative">
      <div className="relative z-10 bg-gradient-to-br from-white to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
        <div className="grid grid-cols-2 gap-4">
          {icons.map(({ Icon, gradient }, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${gradient} rounded-2xl h-32 flex items-center justify-center`}
            >
              <Icon className="w-12 h-12 text-white" />
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl blur-3xl opacity-20 transform scale-105"></div>
    </div>
  );
};

export default HeroIcons;
