import { useState, useEffect } from "react";
import rst7Image from "@/assets/rst7.jpg";
import carplayInteriorImage from "@/assets/carplay-interior.png";
import customHeadlightsImage from "@/assets/custom-headlights.jpg";

const slides = [
  {
    id: 1,
    title: "RST7 Edition",
    subtitle: "The top level in its class",
    image: rst7Image,
  },
  {
    id: 2,
    title: "Carplay Installation",
    subtitle: "Seamless integration for your vehicle",
    image: carplayInteriorImage,
  },
  {
    id: 3,
    title: "Custom Headlights",
    subtitle: "Illuminate your style",
    image: customHeadlightsImage,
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
