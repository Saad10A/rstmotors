import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const newsItems = [
  {
    id: 1,
    title: "MORE POWER, MORE CHARACTER: THE NEW RST SQ5",
    excerpt:
      "Driven by passion for technology and design, RST Tuning presents its customisation package for the latest Audi SQ5. Innovative performance...",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
  },
  {
    id: 2,
    title: "RST BRINGS TOUCH OF PURE DYNAMISM TO CUPRA FORMENTOR",
    excerpt:
      "The next level of a strong partnership. Together with CUPRA, RST Tuning has launched special editions of the two sporty bestsellers...",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
  },
  {
    id: 3,
    title: 'FOUR FIRST PLACES: RST SWEEPS THE BOARD AT "SPORT AUTO" AWARDS',
    excerpt:
      'RST Tuning won in no less than four categories in the reader poll conducted by the well-known German car magazine "sport auto". Last night, the...',
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
  },
];

const NewsSection = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h2 className="animate-on-scroll font-heading text-3xl md:text-4xl font-bold italic uppercase text-foreground text-center mb-16">
          Tuning News
        </h2>

        {/* News grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <article 
              key={item.id} 
              className="animate-on-scroll group cursor-pointer"
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className="overflow-hidden mb-6">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="font-heading text-base font-bold uppercase text-foreground mb-3 leading-tight">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {item.excerpt}
              </p>
              <button className="text-foreground text-sm font-semibold hover:text-primary transition-colors">
                continue reading
              </button>
            </article>
          ))}
        </div>

        {/* CTA button */}
        <div className="text-center mt-16">
          <Button variant="rhombus" size="lg" className="animate-on-scroll" asChild>
            <Link to="/blog">View all tuning news</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
