import { useLanguage } from "@/i18n/LanguageContext";

const AboutSection = () => {
  const { t } = useLanguage();

  const tabs = [
    t.homepage.tabSpecialEditions,
    t.homepage.tabModels,
    t.homepage.tabProducts,
  ];

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="animate-on-scroll font-heading text-3xl md:text-5xl font-bold italic uppercase text-foreground mb-8">
          {t.homepage.aboutTitle}
        </h2>
        <p className="animate-on-scroll text-muted-foreground text-base md:text-lg leading-relaxed">
          {t.homepage.aboutDesc}
        </p>
      </div>

      {/* Navigation tabs */}
      <div className="flex justify-center gap-8 mt-16">
        {tabs.map((tab, index) => (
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
