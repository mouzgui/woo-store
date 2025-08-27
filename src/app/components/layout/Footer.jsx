import BRAND_CONFIG from "@/app/configs/brandConfig";
import { FOOTER_LINKS } from "@/app/configs/footerLinks";
import { FooterSection } from "@/app/components/ui/FooterSection";
import { Logo } from "@/app/components/ui/Logo";

export const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="mb-6">
              <Logo />
            </div>
            <p className="text-gray-400 mb-6">{BRAND_CONFIG.tagline}</p>
          </div>

          <FooterSection title="Shop" links={FOOTER_LINKS.shop} />
          <FooterSection title="Support" links={FOOTER_LINKS.support} />
          <FooterSection title="Connect" links={FOOTER_LINKS.connect} />
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 {BRAND_CONFIG.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
