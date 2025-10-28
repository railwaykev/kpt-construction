import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
// Project thumbnails
import bathThumb from "@/assets/bath/bath1.jpg";
import bedroomThumb from "@/assets/bedroom/br1.jpg";
import deckThumb from "@/assets/deck/deck1.jpg";
import fenceThumb from "@/assets/fence/fence1.jpg";
import floorThumb from "@/assets/floor/floor1.jpg";
import kitchenThumb from "@/assets/kitchen/kitchen1.jpg";
import porchThumb from "@/assets/porch/porch1.jpg";
import roofThumb from "@/assets/roof/roof1.jpg";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Bathroom Renovations",
      type: "Bathroom",
      image: bathThumb,
      description: "Transform your bathroom into a luxurious retreat with our expert renovation services.",
      projectType: "Residential & Commercial"
    },
    {
      id: 2,
      title: "Bedroom Remodeling",
      type: "Bedroom",
      image: bedroomThumb,
      description: "Create your perfect sanctuary with our custom bedroom remodeling solutions.",
      projectType: "Residential"
    },
    {
      id: 3,
      title: "Deck Construction",
      type: "Deck",
      image: deckThumb,
      description: "Enhance your outdoor living space with our custom deck building services.",
      projectType: "Residential"
    },
    {
      id: 4,
      title: "Fence Installation",
      type: "Fence",
      image: fenceThumb,
      description: "Quality fencing solutions for privacy, security, and aesthetic appeal.",
      projectType: "Residential & Commercial"
    },
    {
      id: 5,
      title: "Flooring Solutions",
      type: "Floor",
      image: floorThumb,
      description: "Transform your space with our professional flooring installation services.",
      projectType: "Residential & Commercial"
    },
    {
      id: 6,
      title: "Kitchen Remodeling",
      type: "Kitchen",
      image: kitchenThumb,
      description: "Modern and functional kitchen designs tailored to your lifestyle.",
      projectType: "Residential & Commercial"
    },
    {
      id: 7,
      title: "Porch Construction",
      type: "Porch",
      image: porchThumb,
      description: "Beautiful and durable porch additions to enhance your home's curb appeal.",
      projectType: "Residential"
    },
    {
      id: 8,
      title: "Roofing Services",
      type: "Roof",
      image: roofThumb,
      description: "Professional roofing solutions to protect and beautify your home.",
      projectType: "Residential & Commercial"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-construction-blue to-accent py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Projects
          </h1>
          <p className="text-xl text-hero-foreground/90 max-w-3xl mx-auto">
            Explore our portfolio of completed projects showcasing quality craftsmanship and attention to detail
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-construction transition-all duration-300 group">
                <div className="relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-construction-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-construction-dark mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.type} • {project.projectType}
                  </p>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  
                  <Link 
                    to={`/project/${project.id}`}
                    className="inline-flex items-center text-construction-blue hover:text-accent transition-colors font-medium"
                  >
                    View Gallery
                    <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-background to-construction-cream">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-construction-dark mb-4">
              Have a Project in Mind?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring your vision to life with our expert construction services.
            </p>
            <Link 
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-construction-blue text-white rounded-md hover:bg-accent transition-colors font-medium"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;