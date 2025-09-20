import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-construction.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-construction-blue/80 to-construction-blue/60" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Building Your Dreams
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-hero-foreground/90">
            Professional construction services with over 20 years of experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-hero-foreground text-construction-blue hover:bg-hero-foreground/90">
              <Link to="/contact">Get Free Quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-hero-foreground text-hero-foreground hover:bg-hero-foreground hover:text-construction-blue">
              <Link to="/projects">View Projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gradient-to-b from-background to-construction-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-construction-dark mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From concept to completion, we provide comprehensive construction solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "General Contracting",
                description: "Complete project management from start to finish"
              },
              {
                title: "Project Management",
                description: "Expert coordination and timeline management"
              },
              {
                title: "Design & Build",
                description: "Integrated design and construction services"
              },
              {
                title: "Renovations",
                description: "Transform your existing space with quality craftsmanship"
              }
            ].map((service, index) => (
              <Card key={index} className="text-center hover:shadow-construction transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-construction-dark mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-construction-blue hover:bg-accent">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-construction-dark mb-6">
                Why Choose KPT Construction?
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                With over two decades of experience in the construction industry, 
                KPT Construction has built a reputation for excellence, reliability, 
                and exceptional craftsmanship.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-construction-blue rounded-full mr-3"></span>
                  Licensed and Insured
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-construction-blue rounded-full mr-3"></span>
                  20+ Years Experience
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-construction-blue rounded-full mr-3"></span>
                  Quality Guarantee
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-construction-blue rounded-full mr-3"></span>
                  On-Time Delivery
                </li>
              </ul>
              <Button asChild size="lg" variant="outline" className="border-construction-blue text-construction-blue hover:bg-construction-blue hover:text-white">
                <Link to="/about">Learn More About Us</Link>
              </Button>
            </div>
            <div className="lg:order-first">
              <div className="bg-construction-cream p-8 rounded-lg">
                <div className="text-center">
                  <div className="text-4xl font-bold text-construction-blue mb-2">500+</div>
                  <div className="text-muted-foreground mb-6">Projects Completed</div>
                  <div className="text-4xl font-bold text-construction-blue mb-2">20+</div>
                  <div className="text-muted-foreground mb-6">Years Experience</div>
                  <div className="text-4xl font-bold text-construction-blue mb-2">100%</div>
                  <div className="text-muted-foreground">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;