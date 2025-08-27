import BRAND_CONFIG from "@/app/configs/brandConfig";
import { ShoppingBag } from "lucide-react";
// import Link from "next/link";

export const Logo = ({ size = "default", className = "" }) => {
  const sizes = {
    small: { container: "w-8 h-8", icon: "w-4 h-4", text: "text-lg" },
    default: { container: "w-10 h-10", icon: "w-6 h-6", text: "text-2xl" },
    large: { container: "w-12 h-12", icon: "w-8 h-8", text: "text-3xl" },
  };

  const currentSize = sizes[size];

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* <Link href="/"> */}
      <div
        className={`bg-gradient-to-r ${BRAND_CONFIG.colors.primary} rounded-xl flex items-center justify-center ${currentSize.container}`}
      >
        <ShoppingBag className={`text-white ${currentSize.icon}`} />
      </div>
      <span
        className={`font-bold bg-gradient-to-r ${BRAND_CONFIG.colors.gradientText} bg-clip-text text-transparent ${currentSize.text}`}
      >
        {BRAND_CONFIG.name}
      </span>
      {/* </Link> */}
    </div>
  );
};
