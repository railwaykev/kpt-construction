import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      title: "General Contracting",
      description: "Complete project management from conception to completion. We handle all aspects of your construction project, ensuring quality workmanship and timely delivery.",
      features: [
        "Project planning and scheduling",
        "Budget management and cost control", 
        "Quality assurance and safety compliance",
        "Coordination of all trades and suppliers",
        "Final inspections and warranty support"
      ]
    },
    {
      title: "Project Management",
      description: "Expert coordination and oversight to keep your project on track, on time, and within budget. Our experienced project managers ensure seamless execution.",
      features: [
        "Timeline development and monitoring",
        "Resource allocation and optimization",
        "Risk assessment and mitigation",
        "Regular progress reporting",
        "Change order management"
      ]
    },
    {
      title: "Design and Build Services",
      description: "Integrated design and construction services that streamline the building process, reduce costs, and ensure your vision becomes reality.",
      features: [
        "Architectural design consultation",
        "3D visualization and modeling",
        "Permit acquisition assistance",
        "Value engineering solutions",
        "Single-point responsibility"
      ]
    },
    {
      title: "General Renovations",
      description: "Transform your existing space with our comprehensive renovation services. From minor updates to major overhauls, we bring new life to your property.",
      features: [
        "Kitchen and bathroom renovations",
        "Basement finishing and conversions",
        "Room additions and extensions",
        "Flooring and interior upgrades",
        "Exterior improvements and landscaping"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-construction-blue to-accent py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Services
          </h1>
          <p className="text-xl text-hero-foreground/90 max-w-3xl mx-auto">
            Comprehensive construction solutions tailored to meet your specific needs and exceed your expectations
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-construction transition-all duration-300">
                <div className={`grid lg:grid-cols-2 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  <CardHeader className="p-8 lg:p-12">
                    <CardTitle className="text-2xl md:text-3xl font-bold text-construction-dark mb-4">
                      {service.title}
                    </CardTitle>
                    <p className="text-lg text-muted-foreground mb-6">
                      {service.description}
                    </p>
                    <Button asChild className="bg-construction-blue hover:bg-accent w-fit">
                      <Link to="/contact">Get Quote</Link>
                    </Button>
                  </CardHeader>
                  
                  <CardContent className={`bg-construction-cream p-8 lg:p-12 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                    <h4 className="text-xl font-semibold text-construction-dark mb-6">
                      What's Included:
                    </h4>
                    <ul className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-construction-blue rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-background to-construction-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-construction-dark mb-4">
              Why Choose KPT Construction?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We bring decades of experience and a commitment to excellence to every project
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Licensed & Insured",
                description: "Fully licensed contractors with comprehensive insurance coverage for your peace of mind."
              },
              {
                title: "Quality Materials",
                description: "We use only premium materials from trusted suppliers to ensure lasting results."
              },
              {
                title: "Experienced Team", 
                description: "Our skilled craftsmen and project managers bring years of expertise to every job."
              },
              {
                title: "Competitive Pricing",
                description: "Fair, transparent pricing with detailed estimates and no hidden costs."
              },
              {
                title: "Timely Completion",
                description: "We respect your schedule and work diligently to complete projects on time."
              },
              {
                title: "Warranty Support",
                description: "We stand behind our work with comprehensive warranties and ongoing support."
              }
            ].map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-construction transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-construction-dark mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-construction-blue rounded-lg p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-hero-foreground/90 mb-8 max-w-2xl mx-auto">
              Contact us today for a free consultation and detailed quote for your construction project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-hero-foreground text-construction-blue hover:bg-hero-foreground/90">
                <Link to="/contact">Get Free Quote</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-hero-foreground text-hero-foreground hover:bg-hero-foreground hover:text-construction-blue">
                <Link to="/projects">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;