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
    <div className="h-screen overflow-hidden bg-background flex flex-col">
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

      {/* Main Content */}
      <div className="flex-1 pt-16 flex flex-col lg:flex-row">
        {/* Left Side - Car Image */}
        <div className="lg:flex-1 relative flex flex-col">
          <div className="flex-1 relative">
            <img
              src={rstCar}
              alt="RST7 Edition"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Blue Section under image */}
          <div className="bg-[#0066ff] py-6 px-8">
            <div className="flex flex-wrap justify-center gap-6 lg:gap-12">
              <div className="text-center">
                <p className="font-heading text-2xl lg:text-3xl font-bold text-white">{packages.find(p => p.id === selectedPackage)?.hp}</p>
                <p className="text-[10px] text-white/70 tracking-wider">HORSEPOWER</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-2xl lg:text-3xl font-bold text-white">3.2</p>
                <p className="text-[10px] text-white/70 tracking-wider">0-100 KM/H</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-2xl lg:text-3xl font-bold text-white">320</p>
                <p className="text-[10px] text-white/70 tracking-wider">TOP SPEED</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-2xl lg:text-3xl font-bold text-white">V8</p>
                <p className="text-[10px] text-white/70 tracking-wider">TWIN TURBO</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Configuration Panel */}
        <div className="lg:w-[35%] xl:w-[30%] bg-card/50 border-l border-border/20 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Title */}
            <div>
              <p className="text-primary text-xs tracking-widest mb-1">CONFIGURE YOUR</p>
              <h2 className="font-heading text-2xl font-bold italic text-foreground">RST7 EDITION</h2>
            </div>

            {/* Performance Package */}
            <div>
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
                        {selectedPackage === pkg.id && <Check className="w-2.5 h-2.5 text-primary" />}
                      </div>
                      <div className="text-left">
                        <p className="font-heading font-bold text-xs">{pkg.name}</p>
                        <p className="text-[10px] opacity-70">{pkg.hp} HP</p>
                      </div>
                    </div>
                    <span className="transform skew-x-6 font-bold text-xs">€{pkg.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Wheels */}
            <div>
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
                        {selectedWheels === wheel.id && <Check className="w-2.5 h-2.5 text-primary" />}
                      </div>
                      <span className="font-heading font-bold text-xs">{wheel.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold text-xs">€{wheel.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Exhaust */}
            <div>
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
                        {selectedExhaust === exhaust.id && <Check className="w-2.5 h-2.5 text-primary" />}
                      </div>
                      <span className="font-heading font-bold text-xs">{exhaust.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold text-xs">€{exhaust.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Suspension */}
            <div>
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
                        {selectedSuspension === suspension.id && <Check className="w-2.5 h-2.5 text-primary" />}
                      </div>
                      <span className="font-heading font-bold text-xs">{suspension.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold text-xs">€{suspension.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Interior */}
            <div>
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
                        {selectedInterior === interior.id && <Check className="w-2.5 h-2.5 text-primary" />}
                      </div>
                      <span className="font-heading font-bold text-xs">{interior.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold text-xs">{interior.price === "0" ? "Included" : `€${interior.price}`}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brakes */}
            <div>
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
                        {selectedBrakes === brake.id && <Check className="w-2.5 h-2.5 text-primary" />}
                      </div>
                      <span className="font-heading font-bold text-xs">{brake.name}</span>
                    </div>
                    <span className="transform skew-x-6 font-bold text-xs">€{brake.price}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Exterior Color */}
            <div>
              <h3 className="font-heading text-sm font-bold text-foreground mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-primary"></span>
                EXTERIOR COLOR
              </h3>
              <div className="flex flex-wrap gap-3 items-center">
                {colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color.id)}
                    className={`w-8 h-8 transform -skew-x-6 transition-all ${
                      selectedColor === color.id
                        ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110"
                        : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {colors.find((c) => c.id === selectedColor)?.name}
              </p>
            </div>

            {/* Summary & CTA */}
            <div className="bg-[#0066ff] p-4 -mx-6 mt-6">
              <div className="px-6">
                <p className="text-white/70 text-xs tracking-wider">TOTAL CONFIGURATION</p>
                <p className="font-heading text-3xl font-bold text-white">€{calculateTotal()}</p>
                <p className="text-white/70 text-[10px] mb-4">*Excludes base vehicle price</p>
                <div className="space-y-2">
                  <button className="w-full transform -skew-x-6 bg-white hover:bg-white/90 text-[#0066ff] font-heading font-bold py-3 px-4 transition-all">
                    <span className="transform skew-x-6 block text-sm">REQUEST A QUOTE</span>
                  </button>
                  <button className="w-full transform -skew-x-6 bg-transparent border-2 border-white hover:bg-white/10 text-white font-heading font-bold py-3 px-4 transition-all">
                    <span className="transform skew-x-6 block text-sm">SCHEDULE TEST DRIVE</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Configurator;
