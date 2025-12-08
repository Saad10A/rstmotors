import { useState, useEffect } from "react";
import { Menu, X, Search, Globe, Send, ShoppingBag } from "lucide-react";
import MobileMenu from "./MobileMenu";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isScrolled ? "bg-background" : ""}`}>
        <div className="flex items-center justify-between h-12 md:h-14">
          {/* Left side - Menu button with diagonal accent (mobile only) */}
          <div className="relative md:hidden">
            <div className="diagonal-accent bg-primary w-16 h-12 flex items-center justify-start pl-3">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-primary-foreground hover:opacity-80 transition-opacity"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
          {/* Desktop spacer */}
          <div className="hidden md:block w-24" />

          {/* Center - Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <img src={logo} alt="RST Performance" className="h-5 md:h-7" />
          </div>

          {/* Right side - Icons */}
          <div className="flex items-center gap-2 md:gap-4 pr-3 md:pr-6">
            <button className="text-foreground hover:text-primary transition-colors">
              <Search size={16} className="md:w-5 md:h-5" />
            </button>
            <button className="hidden sm:block text-foreground hover:text-primary transition-colors">
              <Globe size={16} className="md:w-5 md:h-5" />
            </button>
            <button className="hidden sm:block text-foreground hover:text-primary transition-colors">
              <Send size={16} className="md:w-5 md:h-5" />
            </button>
            <button className="text-foreground hover:text-primary transition-colors">
              <ShoppingBag size={16} className="md:w-5 md:h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Header;
