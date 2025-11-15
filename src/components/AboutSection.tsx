import { Card } from "@/components/ui/card";
import { Home, Sparkles, Target } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-text-display mb-6">
            The Concept
          </h2>
          <p className="text-xl text-text-body max-w-3xl mx-auto">
            Small-space elegant styling is the art of maximizing limited square footage while maintaining sophistication, comfort, and personal style
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Home className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold text-text-heading mb-4">Smart Living</h3>
            <p className="text-text-body">
              Every piece serves multiple purposes, every inch has intentional design
            </p>
          </Card>

          <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-semibold text-text-heading mb-4">Elegant Simplicity</h3>
            <p className="text-text-body">
              Less clutter, more character. Quality over quantity in every detail
            </p>
          </Card>

          <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8 text-text-heading" />
            </div>
            <h3 className="text-2xl font-semibold text-text-heading mb-4">Budget-Conscious</h3>
            <p className="text-text-body">
              Achieve luxury aesthetics without luxury prices through smart choices
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
