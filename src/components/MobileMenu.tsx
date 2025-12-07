import { useState } from "react";
import { X } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    title: "RS6 AVANT",
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1920&q=80",
  },
  {
    title: "RSQ8",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1920&q=80",
  },
  {
    title: "RS7 SPORTBACK",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1920&q=80",
  },
  {
    title: "S3 SEDAN",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&q=80",
  },
  {
    title: "RS5 COUPE",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=80",
  },
  {
    title: "A5 CABRIO",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80",
  },
  {
    title: "Q8 E-TRON",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80",
  },
];

const categories = ["VIEW ALL", "PERFORMANCE", "SPORT", "ELECTRIC"];

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState("VIEW ALL");

  if (!isOpen) return null;

  const currentImage = hoveredItem !== null ? menuItems[hoveredItem]?.image : menuItems[0]?.image;

  return (
    <div className="fixed inset-0 z-40 flex">
      {/* Left side - Menu */}
      <div className="w-full md:w-[40%] h-full bg-card flex flex-col">
        {/* Category tabs */}
        <div className="flex gap-6 px-8 pt-20 pb-6 border-b border-border">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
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

        {/* Bottom bar */}
        <div className="flex border-t border-border">
          <button className="flex-1 py-4 px-6 text-sm font-semibold text-foreground bg-primary hover:bg-primary/90 transition-colors">
            STAY IN TOUCH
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
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 bg-foreground rounded-full flex items-center justify-center hover:bg-foreground/80 transition-colors z-10"
        >
          <X size={20} className="text-background" />
        </button>

        {/* Car info overlay */}
        {hoveredItem !== null && (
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
        className="md:hidden absolute top-4 right-4 w-10 h-10 bg-foreground rounded-full flex items-center justify-center z-50"
      >
        <X size={20} className="text-background" />
      </button>
    </div>
  );
};

export default MobileMenu;
