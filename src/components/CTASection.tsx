import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

const CTASection = () => {
  return (
    <section id="cta" className="py-24 px-4 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-6">
          Ready to Design Your Space?
        </h2>
        <p className="text-xl mb-12 opacity-90">
          You now have the knowledge and tools to transform your small space into an elegant, functional haven. Start with one room, one corner, or even one shelf—every small change contributes to the bigger picture.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button 
            size="lg"
            variant="secondary"
            className="text-lg px-8 py-6 hover:scale-105 transition-transform"
          >
            <Download className="w-5 h-5 mr-2" />
            Save This Guide
          </Button>
          <Button 
            size="lg"
            className="text-lg px-8 py-6 bg-accent text-accent-foreground hover:bg-accent/90 hover:scale-105 transition-transform"
          >
            Start Planning
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        <div className="border-t border-primary-foreground/20 pt-12">
          <h3 className="text-2xl font-semibold mb-8">Key Takeaways</h3>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
              <h4 className="font-semibold mb-2">Quality Over Quantity</h4>
              <p className="text-sm opacity-80">Choose fewer, better pieces that serve multiple purposes</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Light & Bright</h4>
              <p className="text-sm opacity-80">Maximize natural light and use strategic lighting layers</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Personal Style</h4>
              <p className="text-sm opacity-80">Let your personality shine through curated décor choices</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
