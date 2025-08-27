import React from "react";
import { Truck, Shield, RefreshCw } from "lucide-react";
import { FEATURES } from "../../utils/constants";

const iconMap = {
  Truck,
  Shield,
  RefreshCw,
};

export const ProductFeatures = ({ features = FEATURES }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {features.map((feature, index) => {
        const IconComponent = iconMap[feature.icon];

        return (
          <div
            key={index}
            className="text-center p-4 bg-white dark:bg-gray-900 rounded-xl shadow-sm"
          >
            {IconComponent && (
              <IconComponent className="w-6 h-6 mx-auto mb-2 text-violet-600" />
            )}
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {feature.title}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {feature.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
};
