import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import rst7Image from "@/assets/rst7.jpg";
import carplayInteriorImage from "@/assets/carplay-interior.png";
import customHeadlightsImage from "@/assets/custom-headlights.jpg";

const slides = [
  {
    id: 1,
    title: "RST7 Edition",
    subtitle: "The top level in its class",
    image: rst7Image,
    buttonText: "Learn More",
    buttonLink: "/configurator",
  },
  {
    id: 2,
    title: "Carplay Installation",
    subtitle: "Seamless integration for your vehicle",
    image: carplayInteriorImage,
    buttonText: "Shop Now",
    buttonLink: "/shop",
  },
  {
    id: 3,
    title: "Custom Headlights",
    subtitle: "Illuminate your style",
    image: customHeadlightsImage,
    buttonText: "Shop Now",
    buttonLink: "/shop",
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

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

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

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-background/20 backdrop-blur-sm border border-foreground/20 hover:bg-primary hover:border-primary transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-foreground group-hover:text-primary-foreground transition-colors" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-background/20 backdrop-blur-sm border border-foreground/20 hover:bg-primary hover:border-primary transition-all duration-300 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-foreground group-hover:text-primary-foreground transition-colors" />
      </button>

      {/* Content */}
      <div className="absolute bottom-24 left-0 right-0 text-center">
        <h2 className="font-heading text-5xl md:text-6xl font-bold italic text-foreground mb-2 animate-fade-in">
          {slides[currentSlide].title}
        </h2>
        <p className="text-muted-foreground text-lg mb-6">
          {slides[currentSlide].subtitle}
        </p>
        <Link
          to={slides[currentSlide].buttonLink}
          className="inline-block px-8 py-3 bg-primary text-primary-foreground font-semibold tracking-wider hover:bg-primary/90 transition-colors duration-300"
        >
          {slides[currentSlide].buttonText}
        </Link>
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
