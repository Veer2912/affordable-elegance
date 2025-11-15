import { ArrowDown } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const HeroSection = () => {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-bold text-text-display mb-6 animate-fade-in">
          Affordable Elegance
        </h1>
        <p className="text-2xl md:text-3xl text-text-heading mb-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Small Space Styling
        </p>
        <p className="text-lg md:text-xl text-text-body max-w-2xl mx-auto mb-12 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          Transform your compact living space into a sophisticated sanctuary with smart design solutions that won't break the bank
        </p>
        
        <button
          onClick={scrollToAbout}
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full hover:scale-105 transition-all duration-300 shadow-lg animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          Explore More
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
