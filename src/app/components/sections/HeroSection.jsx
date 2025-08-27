import { Button } from "@/app/components/ui/Button";
import HeroIcons from "@/app/components/sections/HeroIcons";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="pt-20 pb-16 bg-gradient-to-br from-violet-50 via-purple-50 to-cyan-50 dark:from-gray-900 dark:via-violet-900/20 dark:to-purple-900/20 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Discover
              <span className="block bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                Luxury
              </span>
              Redefined
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg">
              Experience premium quality products curated for the modern
              lifestyle. From fashion to tech, we bring you the best.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/collections" className="inline-block">
                <Button
                  size="large"
                  className="group flex items-center justify-center hover:shadow-2xl hover:-translate-y-1 w-full"
                >
                  Explore Collection
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/products" className="inline-block">
                <Button variant="outline" size="large" className="w-full">
                  View Products
                </Button>
              </Link>
            </div>
          </div>

          <HeroIcons />
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
