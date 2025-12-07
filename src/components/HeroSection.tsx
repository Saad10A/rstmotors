import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    title: "APEX RS7",
    subtitle: "The top level in its class",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=80",
  },
  {
    id: 2,
    title: "APEX Q8",
    subtitle: "The allrounder",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1920&q=80",
  },
  {
    id: 3,
    title: "APEX RS6",
    subtitle: "Pure performance",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="absolute bottom-24 left-0 right-0 text-center">
        <h2 className="font-heading text-5xl md:text-6xl font-bold italic text-foreground mb-2 animate-fade-in">
          {slides[currentSlide].title}
        </h2>
        <p className="text-muted-foreground text-lg">
          {slides[currentSlide].subtitle}
        </p>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1 transition-all duration-300 ${
              index === currentSlide
                ? "w-8 bg-primary"
                : "w-4 bg-muted-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
