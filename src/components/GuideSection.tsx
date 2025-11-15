import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const GuideSection = () => {
  const steps = [
    {
      title: "Assess Your Space",
      actions: [
        "Measure room dimensions and doorways",
        "Identify natural light sources",
        "Note existing storage areas",
        "List what you truly need vs want"
      ]
    },
    {
      title: "Create Your Vision",
      actions: [
        "Browse inspiration on Pinterest/Instagram",
        "Choose a cohesive color palette (3-4 colors max)",
        "Decide on your style aesthetic",
        "Make a mood board with favorite elements"
      ]
    },
    {
      title: "Plan & Budget",
      actions: [
        "List essential furniture pieces first",
        "Set a realistic budget for each category",
        "Research affordable alternatives",
        "Plan a timeline for implementation"
      ]
    },
    {
      title: "Execute Strategically",
      actions: [
        "Start with largest furniture pieces",
        "Declutter and organize as you go",
        "Add storage solutions before décor",
        "Layer in accessories gradually"
      ]
    }
  ];

  return (
    <section id="guide" className="py-24 px-4 bg-hero-gradient">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-text-display mb-6">
            Your Action Guide
          </h2>
          <p className="text-xl text-text-body max-w-3xl mx-auto">
            Four practical steps to transform your small space
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mb-4">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold text-text-heading mb-4">
                {step.title}
              </h3>
              <ul className="space-y-2">
                {step.actions.map((action, actionIndex) => (
                  <li key={actionIndex} className="flex items-start gap-2 text-sm text-text-body">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <div className="mt-12 bg-card rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-semibold text-text-heading mb-4 text-center">
            Student-Specific Tips
          </h3>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="text-center">
              <p className="font-semibold text-primary mb-2">Dorm Rooms</p>
              <p className="text-sm text-text-body">Use removable adhesive hooks, under-bed storage, and portable lighting</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-accent mb-2">Shared Spaces</p>
              <p className="text-sm text-text-body">Define personal zones with rugs, coordinate with roommates on colors</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-primary mb-2">Rentals</p>
              <p className="text-sm text-text-body">Focus on furniture and removable updates, avoid permanent changes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuideSection;
