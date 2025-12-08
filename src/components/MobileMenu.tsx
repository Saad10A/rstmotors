import { useState } from "react";
import { X, Search } from "lucide-react";
import { Link } from "react-router-dom";
import rst7Image from "@/assets/rst7.jpg";
import headlightImage from "@/assets/headlight.jpg";
import interiorImage from "@/assets/interior.jpg";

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
  { title: "VEHICLES FOR SALE", image: rst7Image, link: "/shop" },
  { title: "LATEST", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&q=80", link: "/shop" },
  { title: "PREVIOUS BUILDS", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&q=80", link: "/" },
  { title: "SHOP BY MODEL", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&q=80", link: "/shop" },
  { title: "WHEELS", image: "https://images.unsplash.com/photo-1611566026373-c6c8da0ea861?w=400&q=80", link: "/shop" },
  { title: "INTERIOR", image: interiorImage, link: "/configurator" },
  { title: "HEADLIGHTS", image: headlightImage, link: "/shop" },
  { title: "GALLERY", image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=80", link: "/" },
  { title: "ABOUT US", image: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=400&q=80", link: "/" },
];

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex">
      {/* Left side - Menu Panel */}
      <div 
        className="w-[300px] md:w-[320px] h-full bg-white flex flex-col animate-slide-in-left shadow-2xl"
        style={{ animationDuration: "0.3s" }}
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
              <li key={item.title}>
                <Link
                  to={item.link}
                  onClick={onClose}
                  onMouseEnter={() => setHoveredItem(index)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`flex items-center justify-between border-l-4 bg-gray-100 transition-all duration-200 ${
                    hoveredItem === index
                      ? "border-primary bg-gray-200"
                      : "border-primary/70 hover:border-primary hover:bg-gray-200"
                  }`}
                >
                  {/* Text */}
                  <span className="py-3 px-4 font-semibold text-sm text-gray-900 tracking-wide">
                    {item.title}
                  </span>
                  
                  {/* Preview Image */}
                  <div className="w-24 h-16 flex-shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom bar */}
        <div className="border-t border-gray-200">
          <Link
            to="/shop"
            onClick={onClose}
            className="block w-full py-4 px-4 text-sm font-semibold text-white bg-primary hover:bg-primary/90 transition-colors text-center tracking-wider"
          >
            RST® SHOP
          </Link>
        </div>
      </div>

      {/* Right side - Overlay to close */}
      <div 
        className="flex-1 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Close button in header area */}
      <button
        onClick={onClose}
        className="absolute top-3 left-3 w-10 h-10 flex items-center justify-center z-50 text-gray-900 hover:text-primary transition-colors"
      >
        <X size={24} />
      </button>
    </div>
  );
};

export default MobileMenu;
