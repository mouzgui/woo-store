import NAVIGATION_ITEMS from "@/app/configs/navigation";
import { ThemeToggle } from "../ui/ThemeToggle";
import { Button } from "../ui/Button";
import Link from "next/link";
export const MobileNav = ({ isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <nav className="px-4 py-4 space-y-4">
        {NAVIGATION_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="block text-gray-700 dark:text-gray-300 hover:text-violet-600 dark:hover:text-violet-400"
          >
            {item.label}
          </a>
        ))}
        <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-300">
          <ThemeToggle />
          <span>Toggle Theme</span>
        </div>
        <Link href="/products">
          <Button className="w-full">Shop Now</Button>
        </Link>
      </nav>
    </div>
  );
};
