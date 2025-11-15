import { Card } from "@/components/ui/card";
import { ShoppingBag, Hammer, Leaf, Paintbrush } from "lucide-react";

const BudgetSection = () => {
  const tips = [
    {
      icon: ShoppingBag,
      title: "Thrift Shopping",
      description: "Discover unique furniture and décor at thrift stores, estate sales, and online marketplaces. Look for quality pieces with good bones that can be refreshed.",
      budget: "$10-100"
    },
    {
      icon: Hammer,
      title: "DIY Projects",
      description: "Transform IKEA basics with custom hardware, paint existing furniture, create your own art, or build simple shelving from budget materials.",
      budget: "$20-80"
    },
    {
      icon: Leaf,
      title: "Natural Materials",
      description: "Use affordable rattan, bamboo, jute, and natural textiles. These materials add warmth and elegance without premium price tags.",
      budget: "$15-60"
    },
    {
      icon: Paintbrush,
      title: "Accent Updates",
      description: "Refresh spaces with new throw pillows, curtains, or a feature wall paint. Small changes create big visual impact on a minimal budget.",
      budget: "$25-100"
    }
  ];

  return (
    <section id="budget" className="py-24 px-4 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-text-display mb-6">
            Budget-Friendly Tips
          </h2>
          <p className="text-xl text-text-body max-w-3xl mx-auto">
            Achieve elegant styling without the luxury price tag
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {tips.map((tip, index) => (
            <Card 
              key={index}
              className="p-8 hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start gap-6 mb-4">
                <div className="w-14 h-14 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <tip.icon className="w-7 h-7 text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-semibold text-text-heading">
                      {tip.title}
                    </h3>
                    <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {tip.budget}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-text-body leading-relaxed">
                {tip.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-text-body italic">
            "Elegance is not about being noticed, it's about being remembered"
          </p>
        </div>
      </div>
    </section>
  );
};

export default BudgetSection;
