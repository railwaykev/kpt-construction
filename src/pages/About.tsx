import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-construction-blue to-accent py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About KPT Construction
          </h1>
          <p className="text-xl text-hero-foreground/90 max-w-3xl mx-auto">
            Building excellence since 2003, we are your trusted partner for all construction needs
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-construction-dark mb-6">
                Our Story
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Founded in 2003 by Khai Tran, KPT Construction began as a small family-owned 
                business with a simple mission: to provide exceptional construction services 
                with integrity, quality, and customer satisfaction at the forefront.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Over the past two decades, we have grown from a local contractor to a 
                respected construction company serving the Greater Toronto Area. Our success 
                is built on strong relationships with our clients, subcontractors, and suppliers.
              </p>
              <p className="text-lg text-muted-foreground">
                Today, KPT Construction continues to uphold the same values that founded 
                our company: delivering projects on time, within budget, and exceeding 
                our clients' expectations.
              </p>
            </div>
            <div className="bg-construction-cream p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-construction-dark mb-6">
                Company Highlights
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="font-medium">Founded</span>
                  <span className="text-construction-blue font-semibold">2003</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Projects Completed</span>
                  <span className="text-construction-blue font-semibold">500+</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Team Members</span>
                  <span className="text-construction-blue font-semibold">25+</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Service Area</span>
                  <span className="text-construction-blue font-semibold">GTA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-gradient-to-b from-background to-construction-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-construction-dark mb-4">
              Our Mission & Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We are committed to excellence in every aspect of our business
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Quality Craftsmanship",
                description: "We take pride in delivering superior workmanship that stands the test of time. Every project reflects our commitment to excellence."
              },
              {
                title: "Integrity",
                description: "Honest communication, transparent pricing, and ethical business practices are the foundation of our relationships with clients."
              },
              {
                title: "Innovation",
                description: "We embrace new technologies and construction methods to deliver efficient, sustainable, and cost-effective solutions."
              },
              {
                title: "Safety First",
                description: "The safety of our workers and clients is our top priority. We maintain the highest safety standards on every job site."
              },
              {
                title: "Customer Satisfaction",
                description: "Your vision becomes our mission. We work closely with clients to ensure their expectations are not just met, but exceeded."
              },
              {
                title: "Community",
                description: "As a local business, we are committed to contributing to the growth and development of our community."
              }
            ].map((value, index) => (
              <Card key={index} className="hover:shadow-construction transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-construction-dark mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-construction-dark mb-4">
              Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground">
              Meet the experienced professionals leading KPT Construction
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <Card className="text-center hover:shadow-construction transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-24 h-24 bg-construction-blue rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">KT</span>
                </div>
                <h3 className="text-2xl font-bold text-construction-dark mb-2">
                  Khai Tran
                </h3>
                <p className="text-construction-blue font-semibold mb-4">
                  General Manager & Founder
                </p>
                <p className="text-muted-foreground">
                  With over 20 years of experience in the construction industry, 
                  Khai founded KPT Construction with a vision to provide exceptional 
                  construction services. His hands-on approach and commitment to 
                  quality have been the driving force behind the company's success.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;