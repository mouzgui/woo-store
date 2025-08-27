"use client";
import { useState } from "react";
import { Logo } from "@/app/components/ui/logo";
import { DesktopNav } from "@/app/components/navigations/DesktopNav";
import { MobileNav } from "@/app/components/navigations/MobileNav";
import { Menu, X } from "lucide-react";
import Link from "next/link";
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/">
            <Logo />
          </Link>
          <DesktopNav />

          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      <MobileNav isOpen={isMenuOpen} />
    </header>
  );
};
export default Header;
