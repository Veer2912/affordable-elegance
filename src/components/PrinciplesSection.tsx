import { Card } from "@/components/ui/card";
import { Minimize2, Package, Palette, Lightbulb } from "lucide-react";

const PrinciplesSection = () => {
  const principles = [
    {
      icon: Minimize2,
      title: "Simplicity",
      description: "Clean lines, uncluttered surfaces, and intentional minimalism create visual breathing room",
      color: "primary"
    },
    {
      icon: Package,
      title: "Functionality",
      description: "Multi-purpose furniture and clever storage solutions maximize every square foot",
      color: "accent"
    },
    {
      icon: Palette,
      title: "Color Harmony",
      description: "Cohesive color palettes with light, neutral tones make spaces feel larger and more open",
      color: "secondary"
    },
    {
      icon: Lightbulb,
      title: "Strategic Lighting",
      description: "Layered lighting from natural, ambient, and task sources enhances depth and warmth",
      color: "primary"
    }
  ];

  return (
    <section id="principles" className="py-24 px-4 bg-hero-gradient">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-text-display mb-6">
            Core Principles
          </h2>
          <p className="text-xl text-text-body max-w-3xl mx-auto">
            Four fundamental elements that transform small spaces into elegant havens
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {principles.map((principle, index) => (
            <Card 
              key={index}
              className="p-8 hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start gap-6">
                <div className={`w-14 h-14 bg-${principle.color}/10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <principle.icon className={`w-7 h-7 text-${principle.color}`} />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-text-heading mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-text-body leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PrinciplesSection;
