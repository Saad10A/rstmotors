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
      {/* Background images with fade and scale transitions */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            index === currentSlide 
              ? "opacity-100 scale-100" 
              : "opacity-0 scale-105"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
              index === currentSlide ? "scale-110" : "scale-100"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        </div>
      ))}

      {/* Navigation Arrows - Rhombus style */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-background/20 backdrop-blur-sm border border-foreground/20 hover:bg-primary hover:border-primary transition-all duration-300 group -skew-x-12"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-foreground group-hover:text-primary-foreground transition-colors skew-x-12" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-background/20 backdrop-blur-sm border border-foreground/20 hover:bg-primary hover:border-primary transition-all duration-300 group -skew-x-12"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-foreground group-hover:text-primary-foreground transition-colors skew-x-12" />
      </button>

      {/* Content */}
      <div className="absolute bottom-24 left-0 right-0 text-center">
        <h2 
          key={`title-${currentSlide}`}
          className="font-heading text-5xl md:text-6xl font-bold italic text-foreground mb-2 animate-fade-in"
        >
          {slides[currentSlide].title}
        </h2>
        <p 
          key={`subtitle-${currentSlide}`}
          className="text-muted-foreground text-lg mb-6 animate-fade-in"
          style={{ animationDelay: '0.1s' }}
        >
          {slides[currentSlide].subtitle}
        </p>
        {/* Rhombus/Oblique Button */}
        <Link
          to={slides[currentSlide].buttonLink}
          className="inline-block -skew-x-12 bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105"
        >
          <span className="inline-block skew-x-12 px-10 py-3 text-primary-foreground font-semibold tracking-wider">
            {slides[currentSlide].buttonText}
          </span>
        </Link>
      </div>

      {/* Slide indicators - Rhombus style */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 -skew-x-12 transition-all duration-300 ${
              index === currentSlide
                ? "w-8 bg-primary"
                : "w-4 bg-muted-foreground/50 hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
