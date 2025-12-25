import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import logo from "@/assets/logo.png";
import rs7Hero from "@/assets/rs7-hero.jpg";
import { useLanguage } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";

const Footer = () => {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Successfully subscribed to newsletter!");
      setEmail("");
    }
  };

  return (
    <footer className="bg-black text-white">
      {/* Newsletter Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="z-10">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold italic leading-tight mb-8">
              {t.footerSection.newsletterTitle || "What will you discover?"}
            </h2>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md">
              <Input
                type="email"
                placeholder={t.footer.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-white/30 text-white placeholder:text-white/50 focus:border-primary"
                required
              />
              <Button type="submit" variant="outline" className="border-white text-white hover:bg-white hover:text-black whitespace-nowrap">
                {t.footer.subscribe}
              </Button>
            </form>
          </div>

          {/* Right Image */}
          <div className="relative h-64 lg:h-96">
            <img
              src={rs7Hero}
              alt="RST7 Edition"
              className="absolute inset-0 w-full h-full object-cover object-center rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
            {/* Logo & Contact */}
            <div className="col-span-2 md:col-span-1">
              <img src={logo} alt="RST Performance" className="h-8 mb-6 brightness-0 invert" />
              <div className="space-y-2 text-sm text-white/60">
                <p className="text-xs border border-green-500 text-green-500 px-2 py-1 rounded inline-block">
                  ● {t.footerSection.openNow || "Open Now"}
                </p>
                <p className="mt-3">📞 {t.contact.phone}</p>
              </div>
            </div>

            {/* Cars */}
            <div>
              <h4 className="text-sm font-bold uppercase text-white mb-4">
                {t.footerSection.cars}
              </h4>
              <ul className="space-y-2">
                <li><a href="/models" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.specialEditions}</a></li>
                <li><a href="/models" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.models}</a></li>
                <li><a href="/collections" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.products}</a></li>
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4 className="text-sm font-bold uppercase text-white mb-4">
                {t.footerSection.products}
              </h4>
              <ul className="space-y-2">
                <li><a href="/collections" className="text-white/60 text-sm hover:text-white transition-colors">{t.menu.wheels}</a></li>
                <li><a href="/collections" className="text-white/60 text-sm hover:text-white transition-colors">{t.menu.carplay}</a></li>
                <li><a href="/collections" className="text-white/60 text-sm hover:text-white transition-colors">{t.menu.headlights}</a></li>
                <li><a href="/collections" className="text-white/60 text-sm hover:text-white transition-colors">{t.menu.exhaust}</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-bold uppercase text-white mb-4">
                {t.footerSection.company}
              </h4>
              <ul className="space-y-2">
                <li><a href="/about" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.aboutUs}</a></li>
                <li><a href="/blog" className="text-white/60 text-sm hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.careers}</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-sm font-bold uppercase text-white mb-4">
                {t.footerSection.support}
              </h4>
              <ul className="space-y-2">
                <li><a href="/contact" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.contact}</a></li>
                <li><a href="#" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.faq}</a></li>
                <li><a href="#" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.dealers}</a></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-sm font-bold uppercase text-white mb-4">
                {t.footerSection.legal}
              </h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.privacyPolicy}</a></li>
                <li><a href="#" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.termsOfService}</a></li>
                <li><a href="#" className="text-white/60 text-sm hover:text-white transition-colors">{t.footerSection.imprint}</a></li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
            <p className="text-white/40 text-xs mb-4 md:mb-0">
              {t.footerSection.copyright}
            </p>
            
            {/* Social icons */}
            <div className="flex gap-4">
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
