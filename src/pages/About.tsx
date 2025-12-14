import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const About = () => {
  const scrollRef = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background" ref={scrollRef}>
      <Header />
      
      <main className="pt-24 pb-20">
        {/* Hero Section */}
        <section className="relative h-[50vh] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80"
            alt="RST Performance Workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-6 w-full">
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground animate-fade-in">
                ABOUT RST
              </h1>
              <p className="text-xl text-primary mt-4 animate-slide-left">
                Performance Beyond Limits
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
                OUR STORY
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Founded by automotive enthusiasts, RST Performance has been pushing the boundaries of 
                vehicle customization since 2010. What started as a passion project in a small garage 
                has grown into one of the most respected tuning companies in Europe.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our team of expert engineers and designers share a common goal: to transform 
                exceptional vehicles into extraordinary driving experiences. Every modification 
                we make is crafted with precision and purpose.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From performance upgrades to aesthetic enhancements, we believe that every detail 
                matters. That's why we only use the finest materials and cutting-edge technology 
                in all our projects.
              </p>
            </div>
            <div className="animate-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80"
                alt="RST Workshop"
                className="w-full rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-card py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12 animate-on-scroll">
              OUR VALUES
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "PRECISION", description: "Every component is engineered and installed with meticulous attention to detail." },
                { title: "INNOVATION", description: "We constantly push boundaries with cutting-edge technology and techniques." },
                { title: "PASSION", description: "Our love for automotive excellence drives everything we do." },
              ].map((value, index) => (
                <div 
                  key={value.title} 
                  className="text-center p-8 border border-border rounded-lg animate-on-scroll"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h3 className="font-heading text-xl font-bold text-primary mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground text-center mb-12 animate-on-scroll">
            THE TEAM
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Marcus Weber", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
              { name: "Elena Schmidt", role: "Head of Design", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
              { name: "Thomas Müller", role: "Lead Engineer", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
            ].map((member, index) => (
              <div 
                key={member.name} 
                className="text-center animate-on-scroll"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-48 h-48 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-heading text-xl font-bold text-foreground">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
