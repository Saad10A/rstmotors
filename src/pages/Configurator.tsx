import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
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
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const lastX = useRef(0);

  const colors = [
    { id: "grey", name: "Daytona Grey", hex: "#5a5a5a", overlay: "rgba(90, 90, 90, 0.3)" },
    { id: "black", name: "Mythos Black", hex: "#0a0a0a", overlay: "rgba(10, 10, 10, 0.4)" },
    { id: "white", name: "Glacier White", hex: "#f5f5f5", overlay: "rgba(245, 245, 245, 0.2)" },
    { id: "blue", name: "RST Blue", hex: "#0066ff", overlay: "rgba(0, 102, 255, 0.25)" },
    { id: "red", name: "Tango Red", hex: "#cc0000", overlay: "rgba(204, 0, 0, 0.25)" },
    { id: "green", name: "Goodwood Green", hex: "#2d5a27", overlay: "rgba(45, 90, 39, 0.3)" },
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

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    lastX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - lastX.current;
    setRotation(prev => prev + delta * 0.5);
    lastX.current = e.clientX;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    lastX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const delta = e.touches[0].clientX - lastX.current;
    setRotation(prev => prev + delta * 0.5);
    lastX.current = e.touches[0].clientX;
  };

  const rotateLeft = () => setRotation(prev => prev - 45);
  const rotateRight = () => setRotation(prev => prev + 45);
  const resetRotation = () => setRotation(0);

  const currentColor = colors.find(c => c.id === selectedColor);

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 flex items-center justify-between px-6 md:px-12 py-3 bg-background border-b border-border/20 z-50">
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

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Car Viewer - Left Side */}
        <div className="lg:w-[60%] xl:w-[65%] relative flex flex-col h-[45vh] lg:h-full">
          {/* 360 Viewer */}
          <div 
            className="flex-1 relative cursor-grab active:cursor-grabbing overflow-hidden"
            style={{ backgroundColor: "#000" }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
          >
            {/* Car Image with rotation and color overlay */}
            <div 
              className="absolute inset-0 flex items-center justify-center transition-transform duration-100"
              style={{ transform: `perspective(1000px) rotateY(${rotation}deg)` }}
            >
              <img
                src={rstCar}
                alt="RST7 Edition"
                className="w-full h-full object-cover"
                draggable={false}
              />
              {/* Color overlay */}
              <div 
                className="absolute inset-0 mix-blend-multiply transition-colors duration-500"
                style={{ backgroundColor: currentColor?.overlay }}
              />
            </div>

            {/* Rotation Controls */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
              <button 
                onClick={rotateLeft}
                className="transform -skew-x-6 bg-black/50 hover:bg-primary/80 text-white p-3 transition-colors backdrop-blur-sm"
              >
                <ChevronLeft className="w-5 h-5 transform skew-x-6" />
              </button>
              <button 
                onClick={resetRotation}
                className="transform -skew-x-6 bg-black/50 hover:bg-primary/80 text-white p-3 transition-colors backdrop-blur-sm"
              >
                <RotateCcw className="w-5 h-5 transform skew-x-6" />
              </button>
              <button 
                onClick={rotateRight}
                className="transform -skew-x-6 bg-black/50 hover:bg-primary/80 text-white p-3 transition-colors backdrop-blur-sm"
              >
                <ChevronRight className="w-5 h-5 transform skew-x-6" />
              </button>
            </div>

            {/* Drag instruction */}
            <p className="absolute top-4 left-1/2 -translate-x-1/2 text-white/50 text-xs tracking-wider">
              DRAG TO ROTATE • 360° VIEW
            </p>

            {/* Selected Color Badge */}
            <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm px-4 py-2 transform -skew-x-6">
              <div 
                className="w-4 h-4 transform skew-x-6" 
                style={{ backgroundColor: currentColor?.hex }}
              />
              <span className="text-white text-sm font-heading transform skew-x-6">{currentColor?.name}</span>
            </div>
          </div>

          {/* Blue Section with Specs */}
          <div className="bg-[#0066ff] px-6 py-6 lg:py-8">
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 lg:gap-16">
              <div className="text-center">
                <p className="font-heading text-3xl md:text-4xl font-bold text-white">{packages.find(p => p.id === selectedPackage)?.hp}</p>
                <p className="text-xs text-white/70 tracking-wider mt-1">HP</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-3xl md:text-4xl font-bold text-white">3.2</p>
                <p className="text-xs text-white/70 tracking-wider mt-1">0-100 KM/H</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-3xl md:text-4xl font-bold text-white">320</p>
                <p className="text-xs text-white/70 tracking-wider mt-1">TOP SPEED</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-3xl md:text-4xl font-bold text-white">V8</p>
                <p className="text-xs text-white/70 tracking-wider mt-1">TWIN TURBO</p>
              </div>
            </div>
          </div>
        </div>

        {/* Configuration Panel - Right Side */}
        <div className="lg:w-[40%] xl:w-[35%] bg-card/50 backdrop-blur-sm flex flex-col overflow-y-auto flex-1 lg:flex-none lg:h-full">
          <div className="p-6 lg:p-8">
            {/* Model Title */}
            <div className="mb-6">
              <p className="text-primary text-sm tracking-widest mb-2">CONFIGURE YOUR</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold italic text-foreground">
                RST7 EDITION
              </h2>
            </div>

            {/* Color Selection */}
            <div className="mb-6 pb-6 border-b border-border">
              <h3 className="font-heading text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-primary"></span>
                EXTERIOR COLOR
              </h3>
              <div className="flex flex-wrap gap-3">
                {colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color.id)}
                    className={`w-10 h-10 transform -skew-x-6 transition-all ${
                      selectedColor === color.id
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Performance Package */}
            <div className="mb-6">
              <h3 className="font-heading text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-primary"></span>
                PERFORMANCE PACKAGE
              </h3>
              <div className="space-y-2">
                {packages.map((pkg) => (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`w-full flex items-center justify-between px-3 py-3 transform -skew-x-6 transition-all text-sm ${
                      selectedPackage === pkg.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-2">
                      <div className={`w-4 h-4 border-2 flex items-center justify-center ${
                        selectedPackage === pkg.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedPackage === pkg.id && <Check className="w-2 h-2 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{pkg.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">€{pkg.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Wheels */}
            <div className="mb-6">
              <h3 className="font-heading text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-primary"></span>
                WHEELS
              </h3>
              <div className="space-y-2">
                {wheels.map((wheel) => (
                  <button
                    key={wheel.id}
                    onClick={() => setSelectedWheels(wheel.id)}
                    className={`w-full flex items-center justify-between px-3 py-3 transform -skew-x-6 transition-all text-sm ${
                      selectedWheels === wheel.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-2">
                      <div className={`w-4 h-4 border-2 flex items-center justify-center ${
                        selectedWheels === wheel.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedWheels === wheel.id && <Check className="w-2 h-2 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{wheel.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">€{wheel.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Exhaust */}
            <div className="mb-6">
              <h3 className="font-heading text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-primary"></span>
                EXHAUST SYSTEM
              </h3>
              <div className="space-y-2">
                {exhausts.map((exhaust) => (
                  <button
                    key={exhaust.id}
                    onClick={() => setSelectedExhaust(exhaust.id)}
                    className={`w-full flex items-center justify-between px-3 py-3 transform -skew-x-6 transition-all text-sm ${
                      selectedExhaust === exhaust.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-2">
                      <div className={`w-4 h-4 border-2 flex items-center justify-center ${
                        selectedExhaust === exhaust.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedExhaust === exhaust.id && <Check className="w-2 h-2 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{exhaust.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">€{exhaust.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Suspension */}
            <div className="mb-6">
              <h3 className="font-heading text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-primary"></span>
                SUSPENSION
              </h3>
              <div className="space-y-2">
                {suspensions.map((suspension) => (
                  <button
                    key={suspension.id}
                    onClick={() => setSelectedSuspension(suspension.id)}
                    className={`w-full flex items-center justify-between px-3 py-3 transform -skew-x-6 transition-all text-sm ${
                      selectedSuspension === suspension.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-2">
                      <div className={`w-4 h-4 border-2 flex items-center justify-center ${
                        selectedSuspension === suspension.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedSuspension === suspension.id && <Check className="w-2 h-2 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{suspension.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">€{suspension.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Interior */}
            <div className="mb-6">
              <h3 className="font-heading text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-primary"></span>
                INTERIOR
              </h3>
              <div className="space-y-2">
                {interiors.map((interior) => (
                  <button
                    key={interior.id}
                    onClick={() => setSelectedInterior(interior.id)}
                    className={`w-full flex items-center justify-between px-3 py-3 transform -skew-x-6 transition-all text-sm ${
                      selectedInterior === interior.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-2">
                      <div className={`w-4 h-4 border-2 flex items-center justify-center ${
                        selectedInterior === interior.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedInterior === interior.id && <Check className="w-2 h-2 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{interior.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">{interior.price === "0" ? "Included" : `€${interior.price}`}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brakes */}
            <div className="mb-6">
              <h3 className="font-heading text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-primary"></span>
                BRAKE SYSTEM
              </h3>
              <div className="space-y-2">
                {brakes.map((brake) => (
                  <button
                    key={brake.id}
                    onClick={() => setSelectedBrakes(brake.id)}
                    className={`w-full flex items-center justify-between px-3 py-3 transform -skew-x-6 transition-all text-sm ${
                      selectedBrakes === brake.id
                        ? "bg-primary text-white"
                        : "bg-muted/30 hover:bg-muted/50 text-foreground"
                    }`}
                  >
                    <div className="transform skew-x-6 flex items-center gap-2">
                      <div className={`w-4 h-4 border-2 flex items-center justify-center ${
                        selectedBrakes === brake.id ? "border-white bg-white" : "border-current"
                      }`}>
                        {selectedBrakes === brake.id && <Check className="w-2 h-2 text-primary" />}
                      </div>
                      <span className="font-heading font-bold">{brake.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold">€{brake.price}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Footer with Price & CTA */}
          <div className="mt-auto border-t border-border bg-background p-6">
            <div className="flex items-end justify-between mb-4">
              <div>
                <p className="text-xs text-muted-foreground tracking-wider">TOTAL UPGRADES</p>
                <p className="font-heading text-2xl font-bold text-foreground">
                  €{calculateTotal()}
                </p>
              </div>
              <p className="text-xs text-muted-foreground">*Excludes base vehicle</p>
            </div>
            <button className="w-full transform -skew-x-6 bg-[#0066ff] hover:bg-[#0066ff]/90 text-white font-heading text-sm tracking-wider py-4 transition-colors mb-3">
              <span className="transform skew-x-6 inline-block">REQUEST A QUOTE</span>
            </button>
            <button className="w-full transform -skew-x-6 border border-foreground text-foreground font-heading text-sm tracking-wider py-4 hover:bg-foreground hover:text-background transition-colors">
              <span className="transform skew-x-6 inline-block">SCHEDULE TEST DRIVE</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Configurator;
