import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronDown } from "lucide-react";
import rstCar from "@/assets/rst7.jpg";
import logo from "@/assets/logo.png";

const Configurator = () => {
  const [selectedColor, setSelectedColor] = useState("black");
  const [selectedPackage, setSelectedPackage] = useState("performance");

  const colors = [
    { id: "black", name: "Stealth Black", hex: "#0a0a0a" },
    { id: "white", name: "Glacier White", hex: "#f5f5f5" },
    { id: "blue", name: "RST Blue", hex: "#1b54dd" },
    { id: "red", name: "Racing Red", hex: "#cc0000" },
    { id: "grey", name: "Nardo Grey", hex: "#6b6b6b" },
  ];

  const packages = [
    { id: "performance", name: "RST Performance", price: "2,499" },
    { id: "sport", name: "RST Sport+", price: "3,299" },
    { id: "ultimate", name: "RST Ultimate", price: "4,999" },
  ];

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 flex items-center justify-between px-6 md:px-12 py-3 bg-background border-b border-border/20">
        <Link to="/" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="font-heading text-xs tracking-wider hidden md:inline">BACK</span>
        </Link>
        <Link to="/">
          <img src={logo} alt="RST Performance" className="h-5 md:h-6" />
        </Link>
        <div className="w-16" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Car Display - Left Side */}
        <div className="lg:w-[65%] xl:w-[70%] relative flex items-center justify-center p-6 lg:p-12 flex-shrink-0 h-[40vh] lg:h-full">
          {/* Diagonal accent line */}
          <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-primary via-primary/50 to-transparent hidden lg:block" />
          
          {/* Car Image */}
          <div className="relative w-full max-w-3xl">
            <div className="absolute -inset-4 bg-primary/5 blur-3xl rounded-full" />
            <img
              src={rstCar}
              alt="RST7 Edition"
              className="relative w-full h-auto object-contain"
            />
          </div>

          {/* Specs Bar */}
          <div className="absolute bottom-4 lg:bottom-8 left-8 right-8 lg:left-16 lg:right-auto flex gap-8 md:gap-12">
            <div className="text-center">
              <p className="font-heading text-2xl md:text-3xl font-bold text-foreground">750</p>
              <p className="text-xs text-muted-foreground tracking-wider">HP</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-2xl md:text-3xl font-bold text-foreground">3.2</p>
              <p className="text-xs text-muted-foreground tracking-wider">0-100 KM/H</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-2xl md:text-3xl font-bold text-foreground">320</p>
              <p className="text-xs text-muted-foreground tracking-wider">TOP SPEED</p>
            </div>
          </div>
        </div>

        {/* Configuration Panel - Right Side */}
        {/* Configuration Panel - Right Side */}
        <div className="lg:w-[35%] xl:w-[30%] bg-card/50 backdrop-blur-sm p-6 lg:p-8 flex flex-col overflow-y-auto flex-1 lg:flex-none lg:h-full">
          {/* Model Title */}
          <div className="mb-8">
            <p className="text-primary text-sm tracking-widest mb-2">CONFIGURE YOUR</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold italic text-foreground">
              RST7 EDITION
            </h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              Unleash the beast. Maximum performance, aggressive styling, and uncompromising power.
            </p>
          </div>

          {/* Base Model Selector */}
          <div className="mb-8">
            <label className="text-xs text-muted-foreground tracking-wider mb-2 block">BASE MODEL</label>
            <button className="w-full flex items-center justify-between px-4 py-3 border border-border hover:border-primary transition-colors">
              <span className="font-heading text-foreground">Audi RS7 Sportback</span>
              <ChevronDown className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          {/* Package Selection */}
          <div className="mb-8">
            <label className="text-xs text-muted-foreground tracking-wider mb-3 block">PERFORMANCE PACKAGE</label>
            <div className="space-y-3">
              {packages.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`w-full flex items-center justify-between px-4 py-4 border transition-all ${
                    selectedPackage === pkg.id
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <span className="font-heading text-foreground">{pkg.name}</span>
                  <span className="text-primary font-bold">€{pkg.price}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mb-8">
            <label className="text-xs text-muted-foreground tracking-wider mb-3 block">EXTERIOR COLOR</label>
            <div className="flex gap-3 mb-3">
              {colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  className={`w-10 h-10 rounded-full transition-all ${
                    selectedColor === color.id
                      ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110"
                      : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
            <p className="text-sm text-foreground">
              {colors.find((c) => c.id === selectedColor)?.name}
            </p>
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Price & CTA */}
          <div className="border-t border-border pt-6">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-xs text-muted-foreground tracking-wider">STARTING FROM</p>
                <p className="font-heading text-3xl font-bold text-foreground">
                  €{packages.find((p) => p.id === selectedPackage)?.price}
                  <span className="text-sm text-muted-foreground font-normal">/month</span>
                </p>
              </div>
              <p className="text-xs text-muted-foreground">or €89,990 full price</p>
            </div>
            <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-heading text-sm tracking-wider py-4 transition-colors">
              REQUEST A QUOTE
            </button>
            <button className="w-full border border-foreground text-foreground font-heading text-sm tracking-wider py-4 mt-3 hover:bg-foreground hover:text-background transition-colors">
              SCHEDULE TEST DRIVE
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Configurator;
