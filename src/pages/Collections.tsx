import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const collections = [
  {
    title: "WHEELS",
    description: "Forged alloy and carbon fiber wheels",
    image: "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=800&q=80",
    query: "wheels",
  },
  {
    title: "INTERIOR",
    description: "Premium steering wheels and accessories",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    query: "interior",
  },
  {
    title: "EXHAUST",
    description: "Performance exhaust systems",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    query: "exhaust",
  },
  {
    title: "ELECTRONICS",
    description: "CarPlay systems and tech upgrades",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&q=80",
    query: "electronics",
  },
  {
    title: "EXTERIOR",
    description: "Body kits and aerodynamic parts",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
    query: "exterior",
  },
  {
    title: "LIGHTING",
    description: "LED headlights and lighting systems",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
    query: "lighting",
  },
];

const Collections = () => {
  const scrollRef = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background" ref={scrollRef}>
      <Header />
      
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              COLLECTIONS
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Explore our curated collections of premium performance parts and accessories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((collection, index) => (
              <Link
                key={collection.title}
                to={`/shop?collection=${collection.query}`}
                className="group relative aspect-[4/3] overflow-hidden rounded-lg animate-on-scroll"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-heading text-2xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {collection.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {collection.description}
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
