import { Mail, Calendar, User } from "lucide-react";
import vguLogo from "@/assets/vgu-logo.png";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-text-display mb-6">
          Seminar Details
        </h2>
        
        <div className="bg-card rounded-2xl p-12 shadow-lg mb-12">
          <div className="space-y-8">
            <div className="flex items-center justify-center gap-4 text-lg text-text-body">
              <Calendar className="w-6 h-6 text-primary" />
              <span>College Seminar Series</span>
            </div>
            
            <div className="flex items-center justify-center gap-4 text-lg text-text-body">
              <User className="w-6 h-6 text-primary" />
              <span>Presented by: Shruti Jha, Prachi Chauhan, Vishnu Meena</span>
            </div>
            
            <div className="flex items-center justify-center gap-4 text-lg text-text-body">
              <User className="w-6 h-6 text-primary" />
              <span>Supervisor: Dr. Sandeep Kumar Jain, Assistant Professor</span>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-12">
          <h3 className="text-2xl font-semibold text-text-heading mb-6">
            Resources & Credits
          </h3>
          <div className="text-text-body space-y-2">
            <p>Design principles adapted from interior design best practices</p>
            <p>Budget tips compiled from student housing resources</p>
            <p>All images and examples for educational purposes</p>
          </div>
          
          <div className="mt-12 pt-8 border-t border-border">
            <img 
              src={vguLogo} 
              alt="Vivekananda Global University, Jaipur - NAAC A+ Grade Accredited" 
              className="h-20 mx-auto mb-6"
            />
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Affordable Elegance: Small Space Styling
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
