import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-12">
          <img src={logo} alt="RST Performance" className="h-10 mx-auto" />
          <p className="text-muted-foreground text-sm mt-4 uppercase tracking-wider">
            Performance Tuning
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-heading text-sm font-bold uppercase text-foreground mb-4">
              Cars
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Special Editions</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Models</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Products</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm font-bold uppercase text-foreground mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">About Us</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">History</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm font-bold uppercase text-foreground mb-4">
              Support
            </h4>
            <ul className="space-y-2">
              <li><a href="/contact" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Contact</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">FAQ</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Dealers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm font-bold uppercase text-foreground mb-4">
              Legal
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Imprint</a></li>
            </ul>
          </div>
        </div>

        {/* Social icons */}
        <div className="flex justify-center gap-6 mb-8">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Facebook size={20} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Instagram size={20} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Youtube size={20} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Twitter size={20} />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center border-t border-border pt-8">
          <p className="text-muted-foreground text-xs">
            © 2024 RST Performance Tuning. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
