import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/i18n/LanguageContext";

const Collections = () => {
  const scrollRef = useScrollAnimation();
  const { t } = useLanguage();

  const collections = [
    {
      titleKey: "wheels" as const,
      descKey: "wheelsDesc" as const,
      image: "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=800&q=80",
      query: "wheels",
    },
    {
      titleKey: "interior" as const,
      descKey: "interiorDesc" as const,
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
      query: "interior",
    },
    {
      titleKey: "exhaust" as const,
      descKey: "exhaustDesc" as const,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      query: "exhaust",
    },
    {
      titleKey: "electronics" as const,
      descKey: "electronicsDesc" as const,
      image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&q=80",
      query: "electronics",
    },
    {
      titleKey: "exterior" as const,
      descKey: "exteriorDesc" as const,
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
      query: "exterior",
    },
    {
      titleKey: "lighting" as const,
      descKey: "lightingDesc" as const,
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
      query: "lighting",
    },
  ];

  return (
    <div className="min-h-screen bg-background" ref={scrollRef}>
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t.collections.title}
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t.collections.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection, index) => (
              <Link
                key={collection.query}
                to={`/shop?collection=${collection.query}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg animate-on-scroll"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={collection.image}
                  alt={t.collections[collection.titleKey]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {t.collections[collection.titleKey]}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {t.collections[collection.descKey]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Collections;
