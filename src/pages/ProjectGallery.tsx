import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
// Bathroom Images
import bath1 from "@/assets/bath/bath1.jpg";
import bath2 from "@/assets/bath/bath2.jpg";
import bath3 from "@/assets/bath/bath3.jpg";
import bath4 from "@/assets/bath/bath4.jpg";
import bath5 from "@/assets/bath/bath5.jpg";

// Bedroom Images
import br1 from "@/assets/bedroom/br1.jpg";
import br2 from "@/assets/bedroom/br2.jpg";
import br3 from "@/assets/bedroom/br3.jpg";
import br4 from "@/assets/bedroom/br4.jpg";
import br5 from "@/assets/bedroom/br5.jpg";
import br6 from "@/assets/bedroom/br6.jpg";

// Deck Images
import deck1 from "@/assets/deck/deck1.jpg";
import deck2 from "@/assets/deck/deck2.jpg";
import deck3 from "@/assets/deck/deck3.jpg";
import deck4 from "@/assets/deck/deck4.jpg";
import deck5 from "@/assets/deck/deck5.jpg";

// Fence Images
import fence1 from "@/assets/fence/fence1.jpg";
import fence2 from "@/assets/fence/fence2.jpg";
import fence3 from "@/assets/fence/fence3.jpg";

// Floor Images
import floor1 from "@/assets/floor/floor1.jpg";
import floor2 from "@/assets/floor/floor2.jpg";
import floor3 from "@/assets/floor/floor3.jpg";

// Kitchen Images
import kitchen1 from "@/assets/kitchen/kitchen1.jpg";
import kitchen2 from "@/assets/kitchen/kitchen2.jpg";

// Porch Images
import porch1 from "@/assets/porch/porch1.jpg";
import porch2 from "@/assets/porch/porch2.jpg";
import porch3 from "@/assets/porch/porch3.jpg";
import porch4 from "@/assets/porch/porch4.jpg";
import porch5 from "@/assets/porch/porch5.jpg";
import porch6 from "@/assets/porch/porch6.jpg";
import porch7 from "@/assets/porch/porch7.jpg";

// Roof Images
import roof1 from "@/assets/roof/roof1.jpg";
import roof2 from "@/assets/roof/roof2.jpg";
import roof3 from "@/assets/roof/roof3.jpg";
import roof4 from "@/assets/roof/roof4.jpg";

const ProjectGallery = () => {
  const { id } = useParams();
  
  const projectData = {
    "1": {
      title: "Bathroom Renovations",
      description: "Our bathroom renovation services transform ordinary spaces into luxurious retreats. We handle everything from design to installation, ensuring high-quality craftsmanship and attention to detail in every project.",
      images: [bath1, bath2, bath3, bath4, bath5],
      details: {
        "Services": "Full bathroom remodels, shower installations, tile work, plumbing, lighting",
        "Materials": "Porcelain, ceramic, natural stone, glass, custom cabinetry",
        "Timeline": "2-4 weeks",
        "Project Type": "Residential & Commercial"
      }
    },
    "2": {
      title: "Bedroom Remodeling",
      description: "Create your perfect sanctuary with our custom bedroom remodeling solutions. We specialize in space optimization, custom closets, and creating relaxing environments tailored to your style.",
      images: [br1, br2, br3, br4, br5, br6],
      details: {
        "Services": "Custom closets, built-ins, lighting, flooring, painting",
        "Materials": "Hardwood, carpet, custom millwork, designer finishes",
        "Timeline": "1-3 weeks",
        "Project Type": "Residential"
      }
    },
    "3": {
      title: "Deck Construction",
      description: "Enhance your outdoor living with our custom deck building services. We design and construct durable, beautiful decks that complement your home and lifestyle.",
      images: [deck1, deck2, deck3, deck4, deck5],
      details: {
        "Materials": "Pressure-treated wood, composite, PVC, cedar, redwood",
        "Features": "Built-in seating, lighting, railings, pergolas",
        "Timeline": "1-2 weeks",
        "Project Type": "Residential"
      }
    },
    "4": {
      title: "Fence Installation",
      description: "Quality fencing solutions that provide privacy, security, and aesthetic appeal for your property.",
      images: [fence1, fence2, fence3],
      details: {
        "Materials": "Wood, vinyl, aluminum, chain link",
        "Styles": "Privacy, picket, ranch rail, shadowbox",
        "Timeline": "2-5 days",
        "Warranty": "Varies by material"
      }
    },
    "5": {
      title: "Flooring Solutions",
      description: "Transform your space with our professional flooring installation services, offering a wide range of materials and styles.",
      images: [floor1, floor2, floor3],
      details: {
        "Materials": "Hardwood, laminate, vinyl, tile, carpet",
        "Services": "Installation, refinishing, repairs, subfloor preparation",
        "Timeline": "1-3 days per room",
        "Warranty": "Varies by product"
      }
    },
    "6": {
      title: "Kitchen Remodeling",
      description: "Modern and functional kitchen designs that combine style with practicality, tailored to your cooking and entertaining needs.",
      images: [kitchen1, kitchen2],
      details: {
        "Services": "Custom cabinetry, countertops, backsplashes, lighting",
        "Materials": "Quartz, granite, marble, stainless steel",
        "Timeline": "3-6 weeks",
        "Project Type": "Residential & Commercial"
      }
    },
    "7": {
      title: "Porch Construction",
      description: "Beautiful and durable porch additions that enhance your home's curb appeal and provide additional outdoor living space.",
      images: [porch1, porch2, porch3, porch4, porch5, porch6, porch7],
      details: {
        "Styles": "Front porch, wrap-around, screened, 3-season",
        "Materials": "Wood, composite, vinyl, stone",
        "Timeline": "2-4 weeks",
        "Features": "Ceiling fans, lighting, railings, skirting"
      }
    },
    "8": {
      title: "Roofing Services",
      description: "Professional roofing solutions to protect your home from the elements while enhancing its appearance and value.",
      images: [roof1, roof2, roof3, roof4],
      details: {
        "Services": "Installation, repairs, inspections, maintenance",
        "Materials": "Asphalt shingles, metal, tile, slate",
        "Timeline": "1-3 days",
        "Warranty": "Up to 50 years"
      }
    }
  };

  const project = projectData[id as keyof typeof projectData];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-construction-dark mb-4">Project Not Found</h1>
          <Link to="/projects" className="text-construction-blue hover:underline">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-construction-blue to-accent py-20">
        <div className="container mx-auto px-4">
          <Link 
            to="/projects" 
            className="inline-flex items-center text-hero-foreground hover:text-hero-foreground/80 transition-colors mb-6"
          >
            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </Link>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Project Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-construction-dark mb-4">
              Project Overview
            </h2>
            <p className="text-muted-foreground">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-construction-dark mb-8 text-center">
            Project Gallery
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {project.images.map((image, index) => (
              <div key={index} className="group overflow-hidden rounded-lg">
                <img 
                  src={image} 
                  alt={`${project.title} - Image ${index + 1}`}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-background to-construction-cream">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-construction-dark mb-4">
              Interested in a Similar Project?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contact us to discuss how we can bring your construction vision to life with the same level of quality and attention to detail.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-construction-blue hover:bg-accent">
                <Link to="/contact">Get Free Quote</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-construction-blue text-construction-blue hover:bg-construction-blue hover:text-white">
                <Link to="/projects">View More Projects</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectGallery;