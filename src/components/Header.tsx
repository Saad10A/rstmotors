import { useState } from "react";
import { Menu, X, Search, Globe, Send, ShoppingBag } from "lucide-react";
import MobileMenu from "./MobileMenu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between h-14">
          {/* Left side - Menu button with diagonal accent */}
          <div className="relative">
            <div className="diagonal-accent bg-primary w-24 h-14 flex items-center justify-start pl-4">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-primary-foreground hover:opacity-80 transition-opacity"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Center - Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <h1 className="font-heading text-2xl font-bold italic tracking-wider text-foreground">
              APEX
            </h1>
          </div>

          {/* Right side - Icons */}
          <div className="flex items-center gap-4 pr-6">
            <button className="text-foreground hover:text-primary transition-colors">
              <Search size={20} />
            </button>
            <button className="text-foreground hover:text-primary transition-colors">
              <Globe size={20} />
            </button>
            <button className="text-foreground hover:text-primary transition-colors">
              <Send size={20} />
            </button>
            <button className="text-foreground hover:text-primary transition-colors">
              <ShoppingBag size={20} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Header;
