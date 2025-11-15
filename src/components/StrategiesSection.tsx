import { Card } from "@/components/ui/card";
import { Sofa, Frame, Archive, Grid3x3 } from "lucide-react";

const StrategiesSection = () => {
  const strategies = [
    {
      icon: Sofa,
      title: "Furniture Selection",
      tips: [
        "Choose pieces with visible legs to create visual space",
        "Invest in convertible furniture (sofa beds, expandable tables)",
        "Scale appropriately - avoid oversized pieces",
        "Select transparent or reflective materials"
      ]
    },
    {
      icon: Frame,
      title: "Décor Elements",
      tips: [
        "Use mirrors strategically to amplify light and space",
        "Vertical artwork draws the eye upward",
        "Limit decorative items to curated favorites",
        "Incorporate plants for life and freshness"
      ]
    },
    {
      icon: Archive,
      title: "Storage Solutions",
      tips: [
        "Utilize vertical space with tall shelving units",
        "Hidden storage in ottomans and bed frames",
        "Floating shelves instead of bulky cabinets",
        "Over-door organizers for additional space"
      ]
    },
    {
      icon: Grid3x3,
      title: "Layout Optimization",
      tips: [
        "Define zones with rugs and lighting",
        "Float furniture away from walls when possible",
        "Create clear pathways throughout",
        "Use corners effectively with angular pieces"
      ]
    }
  ];

  return (
    <section id="strategies" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-text-display mb-6">
            Design Strategies
          </h2>
          <p className="text-xl text-text-body max-w-3xl mx-auto">
            Practical approaches to maximize style and functionality in compact spaces
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {strategies.map((strategy, index) => (
            <Card 
              key={index}
              className="p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <strategy.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold text-text-heading">
                  {strategy.title}
                </h3>
              </div>
              <ul className="space-y-3">
                {strategy.tips.map((tip, tipIndex) => (
                  <li key={tipIndex} className="flex items-start gap-3 text-text-body">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StrategiesSection;
