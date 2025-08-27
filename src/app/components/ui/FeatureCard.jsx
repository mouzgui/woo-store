import { Truck, Shield, Star, Users } from "lucide-react";
export const FeatureCard = ({ feature }) => {
  const iconMap = {
    Truck: Truck,
    Shield: Shield,
    Users: Users,
    Star: Star,
  };

  const IconComponent = iconMap[feature.icon];

  return (
    <div className="group text-center p-8 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:bg-gradient-to-br hover:from-violet-50 hover:to-purple-50 dark:hover:from-violet-900/20 dark:hover:to-purple-900/20 transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl text-white mb-6 group-hover:scale-110 transition-transform duration-300">
        <IconComponent className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
        {feature.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
    </div>
  );
};
