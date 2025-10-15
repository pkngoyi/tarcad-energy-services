import { Globe, Target, Users } from "lucide-react";
import SEO from "@/components/SEO";
import aboutHero from "@/assets/about-hero.jpg";
import aboutTeam from "@/assets/about-team.jpg";
import aboutOperations from "@/assets/about-operations.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      <SEO 
        title="About Us"
        description="Global drilling technology company headquartered in Calgary, delivering precision well construction worldwide through direct operations and strategic partnerships."
        keywords="drilling company, Calgary energy services, global drilling operations, oil and gas technology, drilling partnerships"
      />
      {/* Hero Banner Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={aboutHero}
            alt="Modern offshore drilling rig at golden hour with advanced technology"
            className="w-full h-full object-cover"
          />
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.75) 100%)'
            }}
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 sm:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-white drop-shadow-2xl animate-fade-in-up">
            About Tarcad Energy
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/95 max-w-4xl mx-auto animate-fade-in drop-shadow-lg">
            A global drilling technology company headquartered in Calgary, delivering precision 
            well construction worldwide through direct operations and strategic partnerships.
          </p>
        </div>
      </section>

      {/* Image Showcase Section */}
      <section className="py-20 sm:py-28 md:py-32">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 max-w-6xl mx-auto">
            <div className="overflow-hidden rounded-2xl shadow-card">
              <img
                src={aboutTeam}
                alt="Diverse drilling engineering team collaborating in modern control room"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="overflow-hidden rounded-2xl shadow-card">
              <img
                src={aboutOperations}
                alt="Drilling operations with advanced automated equipment on site"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="card-industrial p-8 text-center">
              <Globe className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Global Reach</h3>
              <p className="text-muted-foreground">
                Operating across continents through direct services and regional partnerships, 
                bringing world-class drilling technology to local markets.
              </p>
            </div>
            <div className="card-industrial p-8 text-center">
              <Target className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground">
                To deliver the safest, most efficient, and technologically advanced drilling 
                solutions for the evolving energy landscape.
              </p>
            </div>
            <div className="card-industrial p-8 text-center">
              <Users className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Our People</h3>
              <p className="text-muted-foreground">
                Expert teams combining decades of drilling experience with cutting-edge 
                technical skills and safety-first culture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading text-4xl font-bold mb-8 text-center">Our Story</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Tarcad Energy Services was founded on the belief that drilling operations should be 
                safer, faster, and smarter. Based in Calgary, Alberta — the heart of Canada's energy 
                sector — we've built our reputation on innovation, reliability, and results.
              </p>
              <p>
                We operate directly in key markets and through carefully structured partnerships in 
                others, ensuring that our technology and expertise reach projects worldwide while 
                maintaining the highest standards of quality and safety.
              </p>
              <p>
                Our approach to regional models is flexible and pragmatic. In some markets, we work 
                through joint ventures that emphasize local value creation, governance, and transparency. 
                This ensures that our clients benefit from both global expertise and local knowledge.
              </p>
              <p>
                As the energy industry evolves, so do we. Our proven capabilities in oil and gas 
                drilling are now being applied to geothermal energy development, positioning us as a 
                technology partner for the energy transition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="card-industrial p-6">
              <div className="text-accent text-3xl font-bold mb-3">Safety First</div>
              <p className="text-muted-foreground">
                Zero incidents is not just a goal — it's our standard. Every decision starts with safety.
              </p>
            </div>
            <div className="card-industrial p-6">
              <div className="text-accent text-3xl font-bold mb-3">Innovation</div>
              <p className="text-muted-foreground">
                Continuously advancing technology to solve today's challenges and anticipate tomorrow's.
              </p>
            </div>
            <div className="card-industrial p-6">
              <div className="text-accent text-3xl font-bold mb-3">Integrity</div>
              <p className="text-muted-foreground">
                Transparent operations, clear contracts, and honest communication build lasting partnerships.
              </p>
            </div>
            <div className="card-industrial p-6">
              <div className="text-accent text-3xl font-bold mb-3">Excellence</div>
              <p className="text-muted-foreground">
                Delivering superior results through expertise, precision, and attention to detail.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
