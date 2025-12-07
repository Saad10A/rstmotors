const AboutSection = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="animate-on-scroll font-heading text-3xl md:text-5xl font-bold italic uppercase text-foreground mb-8">
          Vehicle Refinement and Tuning at the Highest Level
        </h2>
        <p className="animate-on-scroll text-muted-foreground text-base md:text-lg leading-relaxed">
          Racing experience brought to the road, in the highest quality, tested and with a guarantee - that is 
          RST Tuning. From performance upgrades to the Legacy Edition, our products are manufactured with 
          passion and the comprehensive expertise of our racing engineers.
        </p>
      </div>

      {/* Navigation tabs */}
      <div className="flex justify-center gap-8 mt-16">
        {["SPECIAL EDITIONS", "MODELS", "PRODUCTS"].map((tab, index) => (
          <button
            key={tab}
            className="animate-on-scroll font-heading text-sm font-semibold tracking-wider text-muted-foreground hover:text-foreground transition-colors border-b-2 border-transparent hover:border-primary pb-2"
            style={{ transitionDelay: `${index * 0.1}s` }}
          >
            {tab}
          </button>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;
