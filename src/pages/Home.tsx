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
            Professional construction services with over 25 years of experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-hero-foreground text-construction-blue hover:bg-hero-foreground/90">
              <Link to="/contact">Get Free Quote</Link>
            </Button>
            <Button asChild size="lg" className="bg-hero-foreground text-construction-blue hover:bg-hero-foreground/90">
              <Link to="/projects">View Projects</Link>
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;