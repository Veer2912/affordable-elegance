import before1 from "@/assets/before-1.jpg";
import after1 from "@/assets/after-1.jpg";
import before2 from "@/assets/before-2.jpg";
import after2 from "@/assets/after-2.jpg";

const GallerySection = () => {
  const transformations = [
    {
      before: before1,
      after: after1,
      title: "Studio Apartment",
      description: "From cluttered chaos to organized elegance"
    },
    {
      before: before2,
      after: after2,
      title: "Small Bedroom",
      description: "Cramped to cozy and functional"
    }
  ];

  return (
    <section id="gallery" className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-text-display mb-6">
            Transformation Gallery
          </h2>
          <p className="text-xl text-text-body max-w-3xl mx-auto">
            See the power of smart small-space styling
          </p>
        </div>

        <div className="space-y-16">
          {transformations.map((transformation, index) => (
            <div key={index} className="space-y-6">
              <h3 className="text-3xl font-semibold text-text-heading text-center">
                {transformation.title}
              </h3>
              <p className="text-center text-text-body mb-8">
                {transformation.description}
              </p>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                  <img 
                    src={transformation.before} 
                    alt="Before transformation"
                    className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-destructive/90 text-destructive-foreground px-4 py-2 rounded-full font-semibold">
                    Before
                  </div>
                </div>

                <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                  <img 
                    src={transformation.after} 
                    alt="After transformation"
                    className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-primary/90 text-primary-foreground px-4 py-2 rounded-full font-semibold">
                    After
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
