import HeroVideo from "@/components/HeroVideo";
import KPICard from "@/components/KPICard";
import SEO from "@/components/SEO";
import { TrendingDown, TrendingUp, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <SEO 
        title="Home"
        description="Advanced drilling services powered by automation, analytics, and HSE — delivering faster wells with lower risk. Oil & gas and geothermal."
        keywords="drilling services, oil and gas, geothermal energy, automation, directional drilling, MWD, LWD, drilling technology"
      />
      <HeroVideo
        title="Delivering Precision, Power, and Performance in Every Well"
        subtitle="Advanced drilling for oil & gas — and transition-ready capabilities for geothermal energy"
      />

      {/* About Section */}
      <section className="py-20 sm:py-28 md:py-32 bg-gradient-hero">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-8 animate-fade-in-up">
              Advanced Drilling Technology
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-in">
              Tarcad Energy Services is a Canadian-based drilling technology company delivering 
              advanced, automated, and data-driven drilling solutions worldwide. We operate directly 
              or via regional partnerships to deliver precision well construction with unmatched 
              safety and efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* KPI Section */}
      <section className="py-20 sm:py-28 md:py-32">
        <div className="container mx-auto px-6 sm:px-8">
          <h2 className="font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-16">
            Performance That Matters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 max-w-5xl mx-auto">
            <KPICard
              value="–25%"
              label="Cycle Time"
              icon={<TrendingDown size={40} />}
            />
            <KPICard
              value="+18%"
              label="ROP Improvement"
              icon={<TrendingUp size={40} />}
            />
            <KPICard
              value="0"
              label="Goal Incidents"
              icon={<Shield size={40} />}
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-28 md:py-32 bg-gradient-hero">
        <div className="container mx-auto px-6 sm:px-8">
          <h2 className="font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-16 sm:mb-20">
            Why Choose Tarcad
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 max-w-6xl mx-auto">
            <div className="card-industrial p-6 sm:p-8">
              <div className="text-accent text-3xl sm:text-4xl font-bold mb-4">01</div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold mb-4">Advanced Automation</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                State-of-the-art rig automation and robotics reduce human error, increase 
                consistency, and accelerate well delivery.
              </p>
            </div>
            <div className="card-industrial p-6 sm:p-8">
              <div className="text-accent text-3xl sm:text-4xl font-bold mb-4">02</div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold mb-4">Real-Time Intelligence</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Live data analytics and optimization systems provide instant insights for 
                better decision-making and drilling performance.
              </p>
            </div>
            <div className="card-industrial p-6 sm:p-8">
              <div className="text-accent text-3xl sm:text-4xl font-bold mb-4">03</div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold mb-4">Transition-Ready</h3>
              <p className="text-sm sm:text-base text-muted-foreground">
                Our technology and expertise are proven in oil & gas and ready for geothermal 
                energy applications — built for the energy transition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28 md:py-32">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="card-industrial p-8 sm:p-10 md:p-14 text-center max-w-4xl mx-auto">
            <h2 className="font-heading text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-8">
              Ready to Transform Your Drilling Operations?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-10">
              Let's discuss how our advanced technology can deliver measurable results for your projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link to="/contact" className="w-full sm:w-auto">
                <button className="btn-hero w-full sm:w-auto px-8 py-4 text-base sm:text-lg font-semibold rounded-lg">
                  Request a Quote
                </button>
              </Link>
              <Link to="/case-studies" className="w-full sm:w-auto">
                <button className="btn-secondary w-full sm:w-auto px-8 py-4 text-base sm:text-lg font-semibold rounded-lg">
                  View Case Studies
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
