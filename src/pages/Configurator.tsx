import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import rstCar from "@/assets/rst7-configurator.jpg";
import logo from "@/assets/logo.png";

const Configurator = () => {
  const [selectedColor, setSelectedColor] = useState("grey");
  const [selectedPackage, setSelectedPackage] = useState("performance");
  const [selectedWheels, setSelectedWheels] = useState("21-sport");
  const [selectedExhaust, setSelectedExhaust] = useState("sport");
  const [selectedSuspension, setSelectedSuspension] = useState("sport");
  const [selectedInterior, setSelectedInterior] = useState("black-leather");
  const [selectedBrakes, setSelectedBrakes] = useState("ceramic");

  const colors = [
    { id: "grey", name: "Daytona Grey", hex: "#5a5a5a" },
    { id: "black", name: "Mythos Black", hex: "#0a0a0a" },
    { id: "white", name: "Glacier White", hex: "#f5f5f5" },
    { id: "blue", name: "RST Blue", hex: "#0066ff" },
    { id: "red", name: "Tango Red", hex: "#cc0000" },
    { id: "green", name: "Goodwood Green", hex: "#2d5a27" },
  ];

  const packages = [
    { id: "performance", name: "RST Performance", price: "12,499", hp: "680", description: "Stage 1 ECU tune, sport air filter" },
    { id: "sport", name: "RST Sport+", price: "18,999", hp: "750", description: "Stage 2 tune, downpipes, intercooler" },
    { id: "ultimate", name: "RST Ultimate", price: "32,999", hp: "850", description: "Full race spec, turbo upgrade, exhaust" },
  ];

  const wheels = [
    { id: "21-sport", name: '21" RST Sport', price: "3,499" },
    { id: "22-forged", name: '22" RST Forged', price: "5,999" },
    { id: "22-carbon", name: '22" Carbon Fiber', price: "8,999" },
  ];

  const exhausts = [
    { id: "sport", name: "RST Sport Exhaust", price: "2,999" },
    { id: "race", name: "RST Race System", price: "4,499" },
    { id: "titanium", name: "Titanium Race", price: "7,999" },
  ];

  const suspensions = [
    { id: "sport", name: "Sport Suspension -25mm", price: "1,999" },
    { id: "coilover", name: "RST Coilover Kit", price: "3,499" },
    { id: "air", name: "Air Suspension Module", price: "2,499" },
  ];

  const interiors = [
    { id: "black-leather", name: "Black Nappa Leather", price: "0" },
    { id: "red-leather", name: "Red/Black Leather", price: "1,999" },
    { id: "alcantara", name: "Alcantara Sport Pack", price: "3,499" },
    { id: "carbon", name: "Carbon Fiber Trim", price: "4,999" },
  ];

  const brakes = [
    { id: "sport", name: "Sport Brake Pads", price: "899" },
    { id: "ceramic", name: "Ceramic Brake Kit", price: "8,999" },
    { id: "carbon-ceramic", name: "Carbon Ceramic", price: "14,999" },
  ];

  const calculateTotal = () => {
    const pkgPrice = parseInt(packages.find(p => p.id === selectedPackage)?.price.replace(",", "") || "0");
    const wheelPrice = parseInt(wheels.find(w => w.id === selectedWheels)?.price.replace(",", "") || "0");
    const exhaustPrice = parseInt(exhausts.find(e => e.id === selectedExhaust)?.price.replace(",", "") || "0");
    const suspensionPrice = parseInt(suspensions.find(s => s.id === selectedSuspension)?.price.replace(",", "") || "0");
    const interiorPrice = parseInt(interiors.find(i => i.id === selectedInterior)?.price.replace(",", "") || "0");
    const brakePrice = parseInt(brakes.find(b => b.id === selectedBrakes)?.price.replace(",", "") || "0");
    return (pkgPrice + wheelPrice + exhaustPrice + suspensionPrice + interiorPrice + brakePrice).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 bg-background/80 backdrop-blur-md border-b border-border/20">
        <Link to="/" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
          <div className="transform -skew-x-12 bg-foreground/10 hover:bg-primary/20 px-4 py-2 transition-colors">
            <div className="transform skew-x-12 flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              <span className="font-heading text-xs tracking-wider hidden md:inline">BACK</span>
            </div>
          </div>
        </Link>
        <Link to="/">
          <img src={logo} alt="RST Performance" className="h-5 md:h-6" />
        </Link>
        <div className="w-24" />
      </header>

      {/* Hero Image - Full Width */}
      <div className="w-full pt-16">
        <img
          src={rstCar}
          alt="RST7 Edition"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Blue Section with Configuration */}
      <div className="bg-[#0066ff] w-full">
        {/* Specs Bar */}
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 lg:gap-24">
            <div className="text-center">
              <p className="font-heading text-4xl md:text-5xl font-bold text-white">{packages.find(p => p.id === selectedPackage)?.hp}</p>
              <p className="text-xs text-white/70 tracking-wider mt-1">HORSEPOWER</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-4xl md:text-5xl font-bold text-white">3.2</p>
              <p className="text-xs text-white/70 tracking-wider mt-1">0-100 KM/H</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-4xl md:text-5xl font-bold text-white">320</p>
              <p className="text-xs text-white/70 tracking-wider mt-1">TOP SPEED KM/H</p>
            </div>
            <div className="text-center">
              <p className="font-heading text-4xl md:text-5xl font-bold text-white">V8</p>
              <p className="text-xs text-white/70 tracking-wider mt-1">TWIN TURBO</p>
            </div>
          </div>
        </div>
      </div>

      {/* Configuration Sections */}
      <div className="bg-background py-16">
        <div className="container mx-auto px-6">
          {/* Section Title */}
          <div className="text-center mb-12">
            <p className="text-primary text-sm tracking-widest mb-2">CONFIGURE YOUR</p>
            <h2 className="font-heading text-4xl md:text-6xl font-bold italic text-foreground">
              RST7 EDITION
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Performance Package */}
            <div className="bg-card/30 border border-border p-6">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary"></span>
                PERFORMANCE PACKAGE
              </h3>
              <div className="space-y-3">
                {packages.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`w-full flex items-center justify-between px-4 py-4 transform -skew-x-6 transition-all ${
                      selectedPackage === pkg.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-3">
                      <div className={`w-5 h-5 border-2 flex items-center justify-center ${
                        selectedPackage === pkg.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedPackage === pkg.id && <Check className="w-3 h-3 text-primary" />}
                      </div>
                      <div className="text-left">
                        <p className="font-heading font-bold">{pkg.name}</p>
                        <p className="text-xs opacity-70">{pkg.description}</p>
                      </div>
                    </div>
                    <span className="transform skew-x-6 font-bold">€{pkg.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Wheels */}
            <div className="bg-card/30 border border-border p-6">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary"></span>
                WHEELS
              </h3>
              <div className="space-y-3">
                {wheels.map((wheel) => (
                  <button
                    key={wheel.id}
                    onClick={() => setSelectedWheels(wheel.id)}
                    className={`w-full flex items-center justify-between px-4 py-4 transform -skew-x-6 transition-all ${
                      selectedWheels === wheel.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-3">
                      <div className={`w-5 h-5 border-2 flex items-center justify-center ${
                        selectedWheels === wheel.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedWheels === wheel.id && <Check className="w-3 h-3 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{wheel.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">€{wheel.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Exhaust */}
            <div className="bg-card/30 border border-border p-6">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary"></span>
                EXHAUST SYSTEM
              </h3>
              <div className="space-y-3">
                {exhausts.map((exhaust) => (
                  <button
                    key={exhaust.id}
                    onClick={() => setSelectedExhaust(exhaust.id)}
                    className={`w-full flex items-center justify-between px-4 py-4 transform -skew-x-6 transition-all ${
                      selectedExhaust === exhaust.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-3">
                      <div className={`w-5 h-5 border-2 flex items-center justify-center ${
                        selectedExhaust === exhaust.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedExhaust === exhaust.id && <Check className="w-3 h-3 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{exhaust.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">€{exhaust.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Suspension */}
            <div className="bg-card/30 border border-border p-6">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary"></span>
                SUSPENSION
              </h3>
              <div className="space-y-3">
                {suspensions.map((suspension) => (
                  <button
                    key={suspension.id}
                    onClick={() => setSelectedSuspension(suspension.id)}
                    className={`w-full flex items-center justify-between px-4 py-4 transform -skew-x-6 transition-all ${
                      selectedSuspension === suspension.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-3">
                      <div className={`w-5 h-5 border-2 flex items-center justify-center ${
                        selectedSuspension === suspension.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedSuspension === suspension.id && <Check className="w-3 h-3 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{suspension.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">€{suspension.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Interior */}
            <div className="bg-card/30 border border-border p-6">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary"></span>
                INTERIOR
              </h3>
              <div className="space-y-3">
                {interiors.map((interior) => (
                  <button
                    key={interior.id}
                    onClick={() => setSelectedInterior(interior.id)}
                    className={`w-full flex items-center justify-between px-4 py-4 transform -skew-x-6 transition-all ${
                      selectedInterior === interior.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-3">
                      <div className={`w-5 h-5 border-2 flex items-center justify-center ${
                        selectedInterior === interior.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedInterior === interior.id && <Check className="w-3 h-3 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{interior.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">{interior.price === "0" ? "Included" : `€${interior.price}`}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brakes */}
            <div className="bg-card/30 border border-border p-6">
              <h3 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-primary"></span>
                BRAKE SYSTEM
              </h3>
              <div className="space-y-3">
                {brakes.map((brake) => (
                  <button
                    key={brake.id}
                    onClick={() => setSelectedBrakes(brake.id)}
                    className={`w-full flex items-center justify-between px-4 py-4 transform -skew-x-6 transition-all ${
                      selectedBrakes === brake.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-3">
                      <div className={`w-5 h-5 border-2 flex items-center justify-center ${
                        selectedBrakes === brake.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedBrakes === brake.id && <Check className="w-3 h-3 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{brake.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">€{brake.price}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Color Selection - Full Width */}
          <div className="max-w-6xl mx-auto mt-8 bg-card/30 border border-border p-6">
            <h3 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary"></span>
              EXTERIOR COLOR
            </h3>
            <div className="flex flex-wrap gap-4 items-center">
              {colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color.id)}
                  className={`w-12 h-12 transform -skew-x-6 transition-all ${
                    selectedColor === color.id
                      ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110"
                      : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              <span className="ml-4 font-heading text-foreground">
                {colors.find((c) => c.id === selectedColor)?.name}
              </span>
            </div>
          </div>

          {/* Summary & CTA */}
          <div className="max-w-6xl mx-auto mt-12 bg-[#0066ff] p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-white/70 text-sm tracking-wider">TOTAL CONFIGURATION PRICE</p>
                <p className="font-heading text-4xl md:text-5xl font-bold text-white">
                  €{calculateTotal()}
                </p>
                <p className="text-white/70 text-sm mt-1">*Excludes base vehicle price</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="transform -skew-x-6 bg-white hover:bg-white/90 text-[#0066ff] font-heading text-sm tracking-wider px-8 py-4 transition-colors">
                  <span className="transform skew-x-6 inline-block">REQUEST A QUOTE</span>
                </button>
                <button className="transform -skew-x-6 border-2 border-white text-white font-heading text-sm tracking-wider px-8 py-4 hover:bg-white hover:text-[#0066ff] transition-colors">
                  <span className="transform skew-x-6 inline-block">SCHEDULE TEST DRIVE</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Configurator;
