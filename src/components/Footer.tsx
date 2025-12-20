import { Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import logo from "@/assets/logo.png";
import { useLanguage } from "@/i18n/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-secondary py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Logo */}
        <div className="text-center mb-12">
          <img src={logo} alt="RST Performance" className="h-10 mx-auto" />
          <p className="text-muted-foreground text-sm mt-4 uppercase tracking-wider">
            {t.footerSection.performanceTuning}
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-heading text-sm font-bold uppercase text-foreground mb-4">
              {t.footerSection.cars}
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.specialEditions}</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.models}</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.products}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm font-bold uppercase text-foreground mb-4">
              {t.footerSection.company}
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.aboutUs}</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.history}</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.careers}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm font-bold uppercase text-foreground mb-4">
              {t.footerSection.support}
            </h4>
            <ul className="space-y-2">
              <li><a href="/contact" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.contact}</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.faq}</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.dealers}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading text-sm font-bold uppercase text-foreground mb-4">
              {t.footerSection.legal}
            </h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.privacyPolicy}</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.termsOfService}</a></li>
              <li><a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">{t.footerSection.imprint}</a></li>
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
            {t.footerSection.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
