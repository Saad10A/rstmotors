import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ConfigureSection = () => {
  return (
    <section className="relative min-h-[80vh] flex flex-col lg:flex-row">
      {/* Car image */}
      <div className="lg:w-2/3 h-[50vh] lg:h-auto relative">
        <img
          src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&q=80"
          alt="Configure Vehicle"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/80 lg:block hidden" />
      </div>

      {/* Content */}
      <div className="lg:w-1/3 bg-background flex items-center justify-center p-8 lg:p-16">
        <div className="max-w-md">
          <h2 className="animate-slide-right font-heading text-3xl md:text-4xl font-bold italic uppercase text-foreground mb-6">
            Configure Vehicle
          </h2>
          <p className="animate-slide-right text-muted-foreground mb-8 leading-relaxed">
            Performance upgrades, sports suspension, interior, rims and more - find the right RST products 
            for your standard vehicle here and configure your individual appearance!
          </p>
          <Button variant="rhombus-outline" size="lg" className="animate-slide-right" asChild>
            <Link to="/configurator">To the models</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ConfigureSection;
