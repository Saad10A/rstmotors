import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SpecialEditionsSection from "@/components/SpecialEditionsSection";
import ConfigureSection from "@/components/ConfigureSection";
import FeaturedCarsSection from "@/components/FeaturedCarsSection";
import ProductsSection from "@/components/ProductsSection";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Index = () => {
  const scrollRef = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background" ref={scrollRef}>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <SpecialEditionsSection />
        <ConfigureSection />
        <FeaturedCarsSection />
        <ProductsSection />
        <NewsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
