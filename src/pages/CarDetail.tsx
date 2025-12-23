import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Share2, Heart, Phone, MapPin, Grid, ChevronRight, ChevronLeft, User, Key, FileText, Check, Car, Fuel, Calendar, Settings, DoorOpen, Users, Palette, Gauge, Shield, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Sample car data - in a real app this would come from an API
const sampleCar = {
  id: "1",
  title: "BMW M8 Competition",
  subtitle: "4.4 V8 Twin-Turbo 2dr",
  price: 89999,
  images: [
    "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80",
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
    "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80",
    "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&q=80",
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
  ],
  seller: {
    name: "RST Performance",
    location: "Manchester",
    distance: "12 miles away",
    phone: "+44 161 555 0123",
  },
  specs: {
    mileage: "15,420 miles",
    registration: "2022 (72 reg)",
    fuelType: "Petrol",
    bodyType: "Coupe",
    engine: "4.4L V8",
    gearbox: "Automatic",
    doors: 2,
    seats: 4,
    emissionClass: "Euro 6",
    bodyColour: "Black Sapphire",
    power: "625 bhp",
    acceleration: "3.2s 0-62mph",
  },
  description: `Here we have an absolutely stunning BMW M8 Competition in pristine condition. This incredible machine produces 625bhp from its 4.4L Twin-Turbo V8 engine, delivering breathtaking performance with a 0-62mph time of just 3.2 seconds.

The car comes with a full BMW service history, has covered only 15,420 miles, and is finished in the gorgeous Black Sapphire metallic paint with a Merino Leather interior.

Features include: M Carbon Exterior Package, Laser Headlights, M Carbon Ceramic Brakes, Head-Up Display, Harman Kardon Surround Sound, 360° Camera System, Comfort Access, and much more.

12 months warranty available. Part exchange welcome. Finance options available.`,
  history: {
    owners: 2,
    keys: 2,
    serviceHistory: "Full BMW Service History",
    motValid: "12/2025",
    checks: [
      { label: "Not recorded as stolen", passed: true },
      { label: "Not recorded as scrapped", passed: true },
      { label: "Not imported from another country", passed: true },
      { label: "Not exported out of the UK", passed: true },
      { label: "Never been written off", passed: true },
    ],
  },
  runningCosts: {
    co2Emissions: "224 g/km",
    insuranceGroup: "50",
    taxPerYear: "£580",
  },
};

const CarDetail = () => {
  const { id } = useParams();
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const car = sampleCar; // In real app, fetch by id

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % car.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + car.images.length) % car.images.length);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Back Navigation */}
      <div className="pt-20 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
        <div className="flex items-center justify-between py-4">
          <Link to="/shop" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to results</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsLiked(!isLiked)}
              className="hover:bg-primary/10"
            >
              <Heart className={`w-5 h-5 ${isLiked ? "fill-primary text-primary" : ""}`} />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-primary/10">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 md:px-8 lg:px-16 max-w-7xl mx-auto pb-20">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Gallery & Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {/* Main Image */}
              <div 
                className="col-span-4 md:col-span-2 row-span-2 relative cursor-pointer group"
                onClick={() => setIsGalleryOpen(true)}
              >
                <img
                  src={car.images[selectedImage]}
                  alt={car.title}
                  className="w-full h-[300px] md:h-[400px] object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <Button variant="secondary" className="gap-2 bg-background/90 hover:bg-background">
                    <Grid className="w-4 h-4" />
                    <span>Gallery</span>
                  </Button>
                </div>
                <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              {/* Thumbnail Grid */}
              {car.images.slice(1, 5).map((img, idx) => (
                <div 
                  key={idx}
                  className={`relative cursor-pointer ${idx >= 2 ? 'hidden md:block' : ''}`}
                  onClick={() => setSelectedImage(idx + 1)}
                >
                  <img
                    src={img}
                    alt={`${car.title} view ${idx + 2}`}
                    className={`w-full h-[96px] md:h-[196px] object-cover transition-opacity ${selectedImage === idx + 1 ? 'ring-2 ring-primary' : 'hover:opacity-80'}`}
                  />
                  {idx === 3 && car.images.length > 5 && (
                    <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                      <div className="flex items-center gap-1 text-foreground">
                        <Grid className="w-4 h-4" />
                        <span className="font-bold">{car.images.length}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Seller Info */}
            <div className="bg-card border border-border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">From {car.seller.name}</p>
                  <p className="text-muted-foreground text-sm">{car.seller.location} • {car.seller.distance}</p>
                </div>
                <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
                  <Grid className="w-4 h-4" />
                  <span>More seller information</span>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Title & Price */}
            <div className="bg-card border border-border p-6">
              <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground">{car.title}</h1>
              <p className="text-muted-foreground">{car.subtitle}</p>
              <p className="text-3xl font-bold text-primary mt-4">£{car.price.toLocaleString()}</p>
            </div>

            {/* Overview Section */}
            <div className="bg-card border border-border p-6 space-y-6">
              <h2 className="font-heading text-xl font-bold text-foreground">Overview</h2>
              
              {/* Highlight */}
              <div className="flex items-center justify-between p-4 bg-secondary/50 border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/20 flex items-center justify-center">
                    <Gauge className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">High Performance Vehicle</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
              
              {/* Specs Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <Gauge className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Mileage</p>
                    <p className="font-medium text-foreground">{car.specs.mileage}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Registration</p>
                    <p className="font-medium text-foreground">{car.specs.registration}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Fuel className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Fuel type</p>
                    <p className="font-medium text-foreground">{car.specs.fuelType}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Body type</p>
                    <p className="font-medium text-foreground">{car.specs.bodyType}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Settings className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Engine</p>
                    <p className="font-medium text-foreground">{car.specs.engine}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Settings className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Gearbox</p>
                    <p className="font-medium text-foreground">{car.specs.gearbox}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <DoorOpen className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Doors</p>
                    <p className="font-medium text-foreground">{car.specs.doors}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Seats</p>
                    <p className="font-medium text-foreground">{car.specs.seats}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Palette className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Body colour</p>
                    <p className="font-medium text-foreground">{car.specs.bodyColour}</p>
                  </div>
                </div>
              </div>

              <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors w-full pt-4 border-t border-border">
                <FileText className="w-4 h-4" />
                <span>View all spec and features</span>
                <ChevronRight className="w-4 h-4 ml-auto" />
              </button>
            </div>

            {/* Description Section */}
            <div className="bg-card border border-border p-6 space-y-4">
              <h2 className="font-heading text-xl font-bold text-foreground">Description</h2>
              <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                {car.description}
              </p>
              <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors w-full pt-4 border-t border-border">
                <FileText className="w-4 h-4" />
                <span>Read full description</span>
                <ChevronRight className="w-4 h-4 ml-auto" />
              </button>
            </div>

            {/* Running Costs Section */}
            <div className="bg-card border border-border p-6 space-y-4">
              <h2 className="font-heading text-xl font-bold text-foreground">Running costs</h2>
              
              <div className="flex items-center justify-between p-4 bg-secondary/50 border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">Premium insurance bracket</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>

              <div className="grid grid-cols-3 gap-6 pt-4">
                <div>
                  <p className="text-sm text-muted-foreground">CO₂ emissions</p>
                  <p className="font-medium text-foreground">{car.runningCosts.co2Emissions}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Insurance group</p>
                  <p className="font-medium text-foreground">{car.runningCosts.insuranceGroup}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tax per year</p>
                  <p className="font-medium text-foreground">{car.runningCosts.taxPerYear}</p>
                </div>
              </div>
            </div>

            {/* Vehicle History Section */}
            <div className="bg-card border border-border p-6 space-y-6">
              <h2 className="font-heading text-xl font-bold text-foreground">This vehicle's history</h2>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Owners</p>
                    <p className="font-medium text-foreground">{car.history.owners}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Key className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Keys</p>
                    <p className="font-medium text-foreground">{car.history.keys}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Service history</p>
                    <p className="font-medium text-foreground">Full History</p>
                  </div>
                </div>
              </div>

              {/* History Info */}
              <div className="space-y-2 pt-4 border-t border-border">
                <div>
                  <p className="text-sm text-muted-foreground">Basic history check</p>
                  <p className="text-primary font-medium">{car.history.checks.length} checks passed</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">MOT Information</p>
                  <p className="text-primary font-medium">Current MOT valid until {car.history.motValid}</p>
                </div>
              </div>

              {/* History Checks */}
              <div className="space-y-3 pt-4 border-t border-border">
                {car.history.checks.map((check, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-foreground">{check.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                ))}
              </div>

              <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors w-full pt-4 border-t border-border">
                <FileText className="w-4 h-4" />
                <span>View all checks and history</span>
                <ChevronRight className="w-4 h-4 ml-auto" />
              </button>
            </div>

            {/* Meet the Seller Section */}
            <div className="bg-card border border-border p-6 space-y-4">
              <h2 className="font-heading text-xl font-bold text-foreground">Meet the seller</h2>
              <div>
                <p className="font-bold text-foreground text-lg">{car.seller.name}</p>
                <p className="text-muted-foreground">{car.seller.location} • {car.seller.distance}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Contact */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-card border border-border p-6 space-y-4">
              <h3 className="font-heading text-xl font-bold text-foreground">Contact seller</h3>
              <p className="text-muted-foreground flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {car.seller.location} - {car.seller.distance}
              </p>
              <Button className="w-full gap-2" size="lg">
                <Phone className="w-4 h-4" />
                <span>{car.seller.phone}</span>
              </Button>
              <Button variant="outline" className="w-full" size="lg">
                Request a callback
              </Button>
              <Button variant="outline" className="w-full" size="lg">
                Send a message
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Gallery Modal */}
      {isGalleryOpen && (
        <div className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center">
          <button
            onClick={() => setIsGalleryOpen(false)}
            className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <button
            onClick={prevImage}
            className="absolute left-4 p-2 hover:bg-secondary rounded-full transition-colors"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          
          <img
            src={car.images[selectedImage]}
            alt={car.title}
            className="max-w-full max-h-[80vh] object-contain"
          />
          
          <button
            onClick={nextImage}
            className="absolute right-4 p-2 hover:bg-secondary rounded-full transition-colors"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          
          <div className="absolute bottom-8 flex gap-2">
            {car.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  selectedImage === idx ? "bg-primary" : "bg-muted-foreground"
                }`}
              />
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default CarDetail;
