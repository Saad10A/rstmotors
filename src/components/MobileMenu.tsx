import { useState, useEffect } from "react";
import { X, Search } from "lucide-react";
import { Link } from "react-router-dom";
import rs7Image from "@/assets/rs7.png";
import wheelsImage from "@/assets/wheels.png";
import carplayImage from "@/assets/carplay.png";
import headlightsImage from "@/assets/headlights.png";
import exhaustImage from "@/assets/exhaust.png";
import steeringwheelImage from "@/assets/steeringwheel.png";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MenuItem {
  title: string;
  image: string;
  link: string;
}

const menuItems: MenuItem[] = [
  { title: "VEHICLES FOR SALE", image: rs7Image, link: "/shop" },
  { title: "WHEELS", image: wheelsImage, link: "/shop" },
  { title: "CARPLAY", image: carplayImage, link: "/shop" },
  { title: "HEADLIGHTS", image: headlightsImage, link: "/shop" },
  { title: "EXHAUST", image: exhaustImage, link: "/shop" },
  { title: "STEERING WHEEL", image: steeringwheelImage, link: "/shop" },
  { title: "ABOUT US", image: rs7Image, link: "/" },
  { title: "CONFIGURATOR", image: rs7Image, link: "/configurator" },
];

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Small delay to trigger staggered animations after mount
      const timer = setTimeout(() => setIsAnimating(true), 50);
      return () => clearTimeout(timer);
    } else {
      setIsAnimating(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Dark overlay - only visible on desktop */}
      <div 
        className="hidden md:block fixed inset-0 bg-black/60 z-40 transition-opacity duration-300"
        onClick={onClose}
        style={{ opacity: isAnimating ? 1 : 0 }}
      />
      
      {/* Menu panel */}
      <div 
        className={`fixed inset-0 md:inset-y-0 md:left-0 md:right-auto md:w-[400px] z-50 bg-white flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header with close and search */}
        <div className="pt-16 pb-4 px-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-100 text-gray-900 placeholder-gray-500 py-3 px-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          </div>
        </div>

        {/* Menu items */}
        <nav className="flex-1 overflow-y-auto px-3 py-2">
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li 
                key={item.title} 
                className="overflow-hidden"
                style={{
                  opacity: isAnimating ? 1 : 0,
                  transform: isAnimating ? 'translateX(0)' : 'translateX(-20px)',
                  transition: `all 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.05}s`
                }}
              >
                <Link
                  to={item.link}
                  onClick={onClose}
                  onMouseEnter={() => setHoveredItem(index)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`group flex items-center justify-between border-l-4 bg-gray-100 transition-all duration-300 ease-out ${
                    hoveredItem === index
                      ? "border-primary bg-gray-200 translate-x-1"
                      : "border-primary/50 hover:border-primary hover:bg-gray-200 hover:translate-x-1"
                  }`}
                >
                  {/* Text */}
                  <span className={`py-3 px-4 font-semibold text-sm tracking-wide transition-all duration-300 ${
                    hoveredItem === index
                      ? "text-primary translate-x-1"
                      : "text-gray-900 group-hover:text-primary group-hover:translate-x-1"
                  }`}>
                    {item.title}
                  </span>
                  
                  {/* Preview Image */}
                  <div className="w-24 h-16 flex-shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`w-full h-full object-cover transition-all duration-500 ease-out ${
                        hoveredItem === index
                          ? "scale-110 brightness-110"
                          : "scale-100 brightness-100 group-hover:scale-110 group-hover:brightness-110"
                      }`}
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom bar */}
        <div 
          className="border-t border-gray-200"
          style={{
            opacity: isAnimating ? 1 : 0,
            transform: isAnimating ? 'translateY(0)' : 'translateY(10px)',
            transition: `all 0.4s cubic-bezier(0.4, 0, 0.2, 1) ${menuItems.length * 0.05 + 0.1}s`
          }}
        >
          <Link
            to="/shop"
            onClick={onClose}
            className="block w-full py-4 px-4 text-sm font-semibold text-white bg-primary hover:bg-primary/90 transition-colors text-center tracking-wider"
          >
            RST® SHOP
          </Link>
        </div>

        {/* Close button in header area */}
        <button
          onClick={onClose}
          className="absolute top-3 left-3 w-10 h-10 flex items-center justify-center z-50 text-gray-900 hover:text-primary transition-colors"
        >
          <X size={24} />
        </button>
      </div>
    </>
  );
};

export default MobileMenu;
