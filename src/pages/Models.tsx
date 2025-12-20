import { Link } from "react-router-dom";
import { ArrowRight, Settings2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/i18n/LanguageContext";

const Models = () => {
  const { t } = useLanguage();

  const models = [
    {
      id: "rst7-edition",
      name: "RST7 Edition",
      subtitle: t.modelsPage.rst7Subtitle,
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
      specs: {
        power: "720 HP",
        acceleration: "3.2s",
        topSpeed: "305 km/h",
      },
      startingPrice: "€89,900",
    },
    {
      id: "rs6-le",
      name: "RST RS6-LE",
      subtitle: t.modelsPage.rs6Subtitle,
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
      specs: {
        power: "680 HP",
        acceleration: "3.4s",
        topSpeed: "300 km/h",
      },
      startingPrice: "€79,900",
    },
    {
      id: "rsq8-le",
      name: "RST RSQ8-LE",
      subtitle: t.modelsPage.rsq8Subtitle,
      image: "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&q=80",
      specs: {
        power: "740 HP",
        acceleration: "3.1s",
        topSpeed: "310 km/h",
      },
      startingPrice: "€99,900",
    },
    {
      id: "sq5-performance",
      name: "RST SQ5",
      subtitle: t.modelsPage.sq5Subtitle,
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80",
      specs: {
        power: "420 HP",
        acceleration: "4.2s",
        topSpeed: "270 km/h",
      },
      startingPrice: "€54,900",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=80"
            alt="Models Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading text-4xl md:text-6xl font-bold italic uppercase text-foreground mb-4">
            {t.modelsPage.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.modelsPage.subtitle}
          </p>
        </div>
      </section>

      {/* Models Grid */}
      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {models.map((model, index) => (
              <div
                key={model.id}
                className="group relative bg-card border border-border overflow-hidden hover:border-primary transition-all duration-500"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Image */}
                <div className="relative h-64 md:h-80 overflow-hidden">
                  <img
                    src={model.image}
                    alt={model.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 md:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-heading text-2xl md:text-3xl font-bold italic uppercase text-foreground mb-1">
                        {model.name}
                      </h3>
                      <p className="text-muted-foreground">{model.subtitle}</p>
                    </div>
                    <span className="text-primary font-bold text-lg">
                      {t.modelsPage.from} {model.startingPrice}
                    </span>
                  </div>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-y border-border">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">{model.specs.power}</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{t.modelsPage.power}</p>
                    </div>
                    <div className="text-center border-x border-border">
                      <p className="text-2xl font-bold text-foreground">{model.specs.acceleration}</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">0-100 km/h</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">{model.specs.topSpeed}</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{t.modelsPage.topSpeed}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4">
                    <Link
                      to="/configurator"
                      className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 px-4 font-semibold text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
                    >
                      <Settings2 size={16} />
                      {t.modelsPage.configure}
                    </Link>
                    <Link
                      to="/configurator"
                      className="flex items-center justify-center gap-2 border border-foreground text-foreground py-3 px-4 font-semibold text-sm uppercase tracking-wider hover:bg-foreground hover:text-background transition-colors"
                    >
                      {t.modelsPage.details}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold italic uppercase text-foreground mb-4">
            {t.modelsPage.ctaTitle}
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t.modelsPage.ctaSubtitle}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground py-4 px-8 font-semibold text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors"
          >
            {t.modelsPage.ctaButton}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Models;
