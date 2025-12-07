import { X } from "lucide-react";
import logo from "@/assets/logo.png";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    title: "CARS",
    submenu: ["SPECIAL EDITIONS", "MODELS", "PRODUCTS", "CARS FOR SALE"],
  },
  { title: "MOTORSPORT", submenu: [] },
  { title: "PROJECTS", submenu: [] },
  { title: "COMPANY", submenu: [] },
];

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-background/90" onClick={onClose} />
      
      {/* Menu content */}
      <div className="relative h-full flex">
        {/* Diagonal blue section */}
        <div className="diagonal-menu bg-primary w-[45%] h-full flex flex-col pt-24 pl-8">
          <img src={logo} alt="RST Performance" className="h-6 mb-8" />
          <nav className="space-y-2">
            {menuItems.map((item, index) => (
              <div key={item.title} className="animate-slide-in-left" style={{ animationDelay: `${index * 0.1}s` }}>
                <button className="font-heading text-2xl font-bold italic text-primary-foreground hover:opacity-80 transition-opacity">
                  {item.title}
                </button>
                {item.submenu.length > 0 && (
                  <div className="mt-2 space-y-1 ml-1">
                    {item.submenu.map((sub) => (
                      <button
                        key={sub}
                        className="block text-sm font-body text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* Close button area */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-primary-foreground hover:opacity-80 transition-opacity z-50"
        >
          <X size={24} />
        </button>
      </div>
    </div>
  );
};

export default MobileMenu;
