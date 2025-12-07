import { useState } from "react";
import { X } from "lucide-react";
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
}

interface CategoryData {
  [key: string]: MenuItem[];
}

const categoryItems: CategoryData = {
  CARS: [
    { title: "RST7 Edition", image: rst7Image },
    { title: "RSTQ8 Edition", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1920&q=80" },
    { title: "M4 RST Edition", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1920&q=80" },
    { title: "M5 RST Edition", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&q=80" },
  ],
  WHEELS: [
    { title: "Forged Wheels", image: "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=1920&q=80" },
    { title: "Alloy Wheels", image: "https://images.unsplash.com/photo-1600706432502-77a0e2e32431?w=1920&q=80" },
  ],
  INFOTAINMENT: [
    { title: "CarPlay for BMW", image: interiorImage },
    { title: "CarPlay for Mercedes Benz", image: interiorImage },
    { title: "CarPlay for Audi", image: interiorImage },
    { title: "CarPlay for Alfa Romeo", image: interiorImage },
  ],
  HEADLIGHTS: [
    { title: "Custom Headlights", image: headlightImage },
  ],
  ACCESSORIES: [
    { title: "Ambient Light", image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1920&q=80" },
    { title: "Custom Steering Wheel", image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1920&q=80" },
    { title: "Body Kit", image: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=1920&q=80" },
  ],
};

const categories = ["CARS", "WHEELS", "INFOTAINMENT", "HEADLIGHTS", "ACCESSORIES"];

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState("CARS");

  if (!isOpen) return null;

  const menuItems = categoryItems[activeCategory] || [];
  const currentImage = hoveredItem !== null && menuItems[hoveredItem] 
    ? menuItems[hoveredItem].image 
    : menuItems[0]?.image;

  return (
    <div className="fixed inset-0 z-40 flex animate-fade-in">
      {/* Left side - Menu */}
      <div className="w-full md:w-[40%] h-full bg-card flex flex-col animate-slide-in-left">
        {/* Category tabs */}
        <div className="flex flex-wrap gap-4 px-8 pt-20 pb-6 border-b border-border">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setHoveredItem(0);
              }}
              className={`text-xs font-semibold tracking-wider transition-colors ${
                activeCategory === cat
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu items */}
        <nav className="flex-1 px-8 py-8 overflow-y-auto">
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li key={item.title}>
                <button
                  onMouseEnter={() => setHoveredItem(index)}
                  className={`font-heading text-2xl md:text-3xl font-bold tracking-wide transition-colors ${
                    hoveredItem === index
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Bottom bar with close button */}
        <div className="flex border-t border-border">
          <button 
            onClick={onClose}
            className="flex-1 py-4 px-6 text-sm font-semibold text-primary-foreground bg-primary hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
          >
            <X size={18} />
            CLOSE MENU
          </button>
          <button className="flex-1 py-4 px-6 text-sm font-semibold text-foreground bg-secondary hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2">
            SHOPPING TOOLS
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="hidden md:block w-[60%] h-full relative">
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-500"
          style={{ backgroundImage: `url(${currentImage})` }}
        />

        {/* Car info overlay */}
        {hoveredItem !== null && activeCategory === "CARS" && (
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-background/80 to-transparent">
            <p className="font-heading text-3xl italic text-foreground mb-4">
              Everyday Exceptional
            </p>
            <div className="flex items-center gap-8">
              <div>
                <p className="text-muted-foreground text-sm">Max Speed</p>
                <p className="text-foreground text-2xl font-bold">280 <span className="text-sm font-normal">km/h</span></p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Acceleration</p>
                <p className="text-foreground text-2xl font-bold">3.6 <span className="text-sm font-normal">sec</span></p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Power</p>
                <p className="text-foreground text-2xl font-bold">600 <span className="text-sm font-normal">HP</span></p>
              </div>
              <button className="ml-auto border border-primary bg-primary/10 text-foreground px-6 py-3 font-heading text-sm tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors">
                CONFIGURE →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile close button */}
      <button
        onClick={onClose}
        className="md:hidden absolute top-4 right-4 w-10 h-10 bg-primary rounded-full flex items-center justify-center z-50"
      >
        <X size={20} className="text-primary-foreground" />
      </button>
    </div>
  );
};

export default MobileMenu;
