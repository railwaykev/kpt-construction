import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const ProjectGallery = () => {
  const { id } = useParams();
  
  const projectData = {
    "1": {
      title: "Modern Family Home",
      address: "123 Maple Street, Toronto, ON M5V 2H1",
      description: "A beautiful modern family home featuring contemporary design elements and sustainable construction practices. This project showcased our expertise in residential construction with attention to every detail.",
      images: [project1, project1, project1, project1], // Using same image multiple times for demo
      details: {
        "Project Duration": "8 months",
        "Square Footage": "3,200 sq ft",
        "Completion Date": "June 2023",
        "Project Type": "New Construction"
      }
    },
    "2": {
      title: "Commercial Building Renovation",
      address: "456 Business Park Drive, Mississauga, ON L5R 3E2",
      description: "Complete renovation of a commercial building, transforming it into a modern office space. This project required careful planning to minimize disruption to neighboring businesses.",
      images: [project2, project2, project2, project2],
      details: {
        "Project Duration": "6 months",
        "Square Footage": "15,000 sq ft",
        "Completion Date": "August 2023",
        "Project Type": "Commercial Renovation"
      }
    },
    "3": {
      title: "Luxury Kitchen Renovation",
      address: "789 Oak Avenue, Oakville, ON L6J 4A3",
      description: "High-end kitchen renovation featuring custom cabinetry and premium finishes. This project transformed an outdated kitchen into a modern culinary masterpiece.",
      images: [project3, project3, project3, project3],
      details: {
        "Project Duration": "3 months",
        "Square Footage": "450 sq ft",
        "Completion Date": "September 2023",
        "Project Type": "Interior Renovation"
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
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {project.title}
          </h1>
          <p className="text-xl text-hero-foreground/90">
            {project.address}
          </p>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-construction-dark mb-4">
                Project Overview
              </h2>
              <p className="text-lg text-muted-foreground">
                {project.description}
              </p>
            </div>
            
            <div className="bg-construction-cream p-6 rounded-lg">
              <h3 className="text-xl font-bold text-construction-dark mb-4">
                Project Details
              </h3>
              <div className="space-y-3">
                {Object.entries(project.details).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="font-medium">{key}:</span>
                    <span className="text-construction-blue">{value}</span>
                  </div>
                ))}
              </div>
            </div>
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