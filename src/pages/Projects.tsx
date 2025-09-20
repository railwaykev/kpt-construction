import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Modern Family Home",
      address: "123 Maple Street, Toronto, ON M5V 2H1",
      image: project1,
      description: "A beautiful modern family home featuring contemporary design elements and sustainable construction practices."
    },
    {
      id: 2,
      title: "Commercial Building Renovation",
      address: "456 Business Park Drive, Mississauga, ON L5R 3E2",
      image: project2,
      description: "Complete renovation of a commercial building, transforming it into a modern office space."
    },
    {
      id: 3,
      title: "Luxury Kitchen Renovation",
      address: "789 Oak Avenue, Oakville, ON L6J 4A3",
      image: project3,
      description: "High-end kitchen renovation featuring custom cabinetry and premium finishes."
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
                  <p className="text-construction-blue font-medium mb-3">
                    {project.address}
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