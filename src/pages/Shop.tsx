import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductGrid from "@/components/ProductGrid";
import { useLanguage } from "@/i18n/LanguageContext";
import SEO from "@/components/SEO";
import urusHeroImage from "@/assets/urus-back.jpg";

const Shop = () => {
  const { t } = useLanguage();

  const categories = [
    { key: "carplay", title: "CarPlay", query: "title:carplay OR tag:carplay" },
    { key: "alloy-wheels", title: "Cerchi in Lega", query: "title:cerchi OR title:wheels OR tag:wheels" },
    { key: "led-lights", title: "Luci LED", query: "title:LED OR tag:LED OR tag:lights" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Shop"
        description="Shop premium performance parts, wheels, exhaust systems, and tuning accessories at RST Motors. Quality automotive upgrades for your vehicle."
        keywords="car parts shop, performance wheels, exhaust systems, tuning parts, automotive accessories, RST Motors shop"
        url="/shop"
      />
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[40vh] md:min-h-[50vh]">
        <div className="absolute inset-0">
          <img
            src={urusHeroImage}
            alt="RST Performance Vehicle"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="relative z-10 min-h-[40vh] md:min-h-[50vh] flex items-center">
          <div className="max-w-7xl mx-auto px-8 md:px-16 w-full">
            <div className="max-w-2xl">
              <p className="text-primary text-sm tracking-widest mb-2 uppercase">RST Performance®</p>
              <p className="text-muted-foreground text-base mb-2">
                {t.shop.heroSubtitle}
              </p>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold italic uppercase text-foreground leading-[0.9] mb-4">
                {t.shop.heroTitle1}
                <br />
                <span className="text-primary">{t.shop.heroTitle2}</span>
              </h1>
              <div className="mt-6">
                <div className="w-24 h-px bg-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products by Category */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          {categories.map((category, index) => (
            <div key={category.key} className={index > 0 ? "mt-16" : ""}>
              <div className="flex justify-between items-center mb-8">
                <h2 className="font-heading text-2xl md:text-3xl font-bold italic text-foreground">
                  {category.title}
                </h2>
                <Link 
                  to={`/collections/${category.key}`}
                  className="text-primary text-sm tracking-wider hover:underline inline-flex items-center gap-2"
                >
                  {t.common.viewAll} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <ProductGrid query={category.query} limit={4} columns={4} />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Shop;