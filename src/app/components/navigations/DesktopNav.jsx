import NAVIGATION_ITEMS from "@/app/configs/navigation";
import { Button } from "../ui/button";
import { ThemeToggle } from "../ui/ThemeToggle";
import Link from "next/link";
export const DesktopNav = () => {
  return (
    <nav className="hidden md:flex items-center space-x-8">
      {NAVIGATION_ITEMS.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="text-gray-700 dark:text-gray-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
        >
          {item.label}
        </a>
      ))}
      <ThemeToggle />
      <Link href="/products">
        <Button>Shop Now</Button>
      </Link>
    </nav>
  );
};
