import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductGrid from "@/components/ProductGrid";
import { useLanguage } from "@/i18n/LanguageContext";

const carModels = [
  { id: 1, name: "AUDI RS7", subtitle: "2020-PRESENT", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80" },
  { id: 2, name: "BMW M4", subtitle: "2021-PRESENT", image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80" },
  { id: 3, name: "MERCEDES AMG GT", subtitle: "2019-PRESENT", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80" },
  { id: 4, name: "PORSCHE 911", subtitle: "2022-PRESENT", image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f373e?w=800&q=80" },
  { id: 5, name: "LAMBORGHINI URUS", subtitle: "2018-PRESENT", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80" },
];

const Shop = () => {
  const [modelIndex, setModelIndex] = useState(0);
  const [wheelIndex, setWheelIndex] = useState(0);
  const { t } = useLanguage();

  const wheels = [
    { id: 1, brand: "AUDI", subtitle: t.shop.shopWheels, image: "https://images.unsplash.com/photo-1611566026373-c6c8da0ea861?w=600&q=80" },
    { id: 2, brand: "BMW", subtitle: t.shop.shopWheels, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
    { id: 3, brand: "MERCEDES", subtitle: t.shop.shopWheels, image: "https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=600&q=80" },
    { id: 4, brand: "PORSCHE", subtitle: t.shop.shopWheels, image: "https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=600&q=80" },
    { id: 5, brand: "LAMBORGHINI", subtitle: t.shop.shopWheels, image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80" },
  ];

  const nextModels = () => setModelIndex((prev) => Math.min(prev + 1, carModels.length - 4));
  const prevModels = () => setModelIndex((prev) => Math.max(prev - 1, 0));
  const nextWheels = () => setWheelIndex((prev) => Math.min(prev + 1, wheels.length - 4));
  const prevWheels = () => setWheelIndex((prev) => Math.max(prev - 1, 0));

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] md:min-h-screen">
        {/* Full background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1920&q=80"
            alt="RST Performance Vehicle"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        {/* Content overlay */}
        <div className="relative z-10 min-h-[70vh] md:min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-8 md:px-16 w-full">
            <div className="max-w-2xl">
              <p className="text-primary text-sm tracking-widest mb-4 uppercase">RST Performance®</p>
              <p className="text-muted-foreground text-base mb-2">
                {t.shop.heroSubtitle}
              </p>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold italic uppercase text-foreground leading-[0.9] mb-8">
                {t.shop.heroTitle1}
                <br />
                <span className="text-primary">{t.shop.heroTitle2}</span>
              </h1>
              <div className="mt-12">
                <p className="text-muted-foreground text-sm italic mb-3">
                  {t.shop.heroPresented}
                </p>
                <div className="w-24 h-px bg-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="font-heading text-4xl md:text-5xl font-bold italic text-foreground mb-4">
              {t.shop.productsTitle}
            </h2>
            <p className="text-muted-foreground max-w-2xl">
              {t.shop.productsSubtitle}
            </p>
          </div>
          
          <ProductGrid limit={12} />
        </div>
      </section>

      {/* Shop by Model Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold italic text-foreground mb-4">
                {t.shop.shopByModel}
              </h2>
              <p className="text-muted-foreground max-w-md">
                {t.shop.shopByModelDesc}
              </p>
            </div>
            <div className="hidden md:flex gap-2">
              <button
                onClick={prevModels}
                disabled={modelIndex === 0}
                className="w-10 h-10 border border-border flex items-center justify-center hover:bg-card transition-colors disabled:opacity-30"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextModels}
                disabled={modelIndex >= carModels.length - 4}
                className="w-10 h-10 border border-border flex items-center justify-center hover:bg-card transition-colors disabled:opacity-30"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Models Carousel */}
          <div className="relative overflow-hidden">
            <div
              className="flex gap-4 transition-transform duration-500"
              style={{ transform: `translateX(-${modelIndex * 25}%)` }}
            >
              {carModels.map((model) => (
                <div key={model.id} className="min-w-[280px] md:min-w-[calc(25%-12px)] group cursor-pointer">
                  <div className="aspect-[4/3] overflow-hidden mb-4">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-foreground text-center">{model.name}</h3>
                  <p className="text-muted-foreground text-xs text-center tracking-wider">{model.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Split Sections - Vehicles & Builds */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        {/* Vehicles for Sale */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-card flex flex-col justify-center p-12 md:p-16">
            <p className="text-muted-foreground text-sm mb-4 max-w-xs">
              {t.shop.vehiclesDesc}
            </p>
            <h3 className="font-heading text-3xl md:text-4xl font-bold italic uppercase text-foreground leading-tight">
              RST®
              <br />
              {t.menu.vehiclesForSale.split(' ').slice(0, 1).join(' ')}
              <br />
              {t.menu.vehiclesForSale.split(' ').slice(1).join(' ')}
            </h3>
            <Link to="/configurator" className="mt-8 text-primary text-sm tracking-wider hover:underline inline-flex items-center gap-2">
              {t.shop.explore} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="h-64 md:h-auto">
            <img
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80"
              alt="RST Vehicle"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Previous Builds */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-background flex flex-col justify-center p-12 md:p-16 order-2 md:order-1">
            <div className="w-12 h-px bg-primary mb-6" />
            <p className="text-muted-foreground text-sm mb-4 max-w-xs">
              {t.shop.buildsDesc}
            </p>
            <h3 className="font-heading text-3xl md:text-4xl font-bold italic uppercase text-foreground leading-tight">
              {t.shop.previousBuilds.split(' ')[0]}
              <br />
              <span className="text-primary">{t.shop.previousBuilds.split(' ').slice(1).join(' ')}</span>
            </h3>
            <Link to="/" className="mt-8 text-primary text-sm tracking-wider hover:underline inline-flex items-center gap-2">
              {t.shop.viewGallery} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="h-64 md:h-auto order-1 md:order-2">
            <img
              src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80"
              alt="Previous Build"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Wheels Section */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold italic text-foreground">
              {t.shop.wheelsTitle}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={prevWheels}
                disabled={wheelIndex === 0}
                className="w-10 h-10 border border-border flex items-center justify-center hover:bg-background transition-colors disabled:opacity-30"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextWheels}
                disabled={wheelIndex >= wheels.length - 4}
                className="w-10 h-10 border border-border flex items-center justify-center hover:bg-background transition-colors disabled:opacity-30"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Wheels Carousel */}
          <div className="relative overflow-hidden">
            <div
              className="flex gap-4 transition-transform duration-500"
              style={{ transform: `translateX(-${wheelIndex * 25}%)` }}
            >
              {wheels.map((wheel) => (
                <div key={wheel.id} className="min-w-[200px] md:min-w-[calc(25%-12px)] group cursor-pointer">
                  <div className="aspect-square bg-muted/20 overflow-hidden mb-4 flex items-center justify-center">
                    <img
                      src={wheel.image}
                      alt={wheel.brand}
                      className="w-3/4 h-3/4 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
                    />
                  </div>
                  <h3 className="font-heading text-base font-bold text-foreground text-center">{wheel.brand}</h3>
                  <p className="text-muted-foreground text-xs text-center tracking-wider">{wheel.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clothing Collection Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-background">
        <div className="bg-card/50 flex flex-col justify-center items-center p-16 text-center">
          <p className="text-muted-foreground text-sm mb-4">{t.shop.clothingSubtitle}</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold italic uppercase text-foreground">
            {t.shop.clothingTitle.split(' ')[0]}
            <br />
            {t.shop.clothingTitle.split(' ').slice(1).join(' ')}
          </h2>
          <Link to="/" className="mt-8 px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors text-sm tracking-wider">
            {t.common.shopNow.toUpperCase()}
          </Link>
        </div>
        <div className="grid grid-cols-3 h-64 lg:h-auto">
          <div className="bg-background/50">
            <img
              src="https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=400&q=80"
              alt="RST Cap"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-background/30">
            <img
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80"
              alt="RST Shirt"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-background/50">
            <img
              src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&q=80"
              alt="RST Hoodie"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Shop;