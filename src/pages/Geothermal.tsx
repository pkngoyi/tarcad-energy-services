import { Thermometer, TrendingUp, Zap, Target } from "lucide-react";
import SEO from "@/components/SEO";

const Geothermal = () => {
  const faqData = [
    {
      question: "Can oil & gas drilling technology be used for geothermal energy?",
      answer: "Yes, oil & gas drilling technology is directly applicable to geothermal energy. Geothermal wells require the same precision directional drilling, high-temperature equipment, and automation capabilities proven in HPHT oil and gas operations."
    },
    {
      question: "What temperatures can your geothermal drilling equipment handle?",
      answer: "Our high-temperature MWD and LWD tools are rated for 150-200°C and higher, making them suitable for both conventional geothermal and Enhanced Geothermal Systems (EGS) applications with real-time formation evaluation capabilities."
    },
    {
      question: "What is Enhanced Geothermal Systems (EGS)?",
      answer: "Enhanced Geothermal Systems (EGS) create geothermal reservoirs in hot dry rock through hydraulic fracturing and multi-lateral wells — techniques proven in unconventional oil and gas that we apply to geothermal energy development."
    },
    {
      question: "How does geothermal drilling reduce costs compared to traditional methods?",
      answer: "By applying oil & gas efficiency techniques including faster rate of penetration (ROP), reduced non-productive time (NPT), real-time analytics, and automated drilling systems, we significantly lower the cost per geothermal megawatt installed."
    },
    {
      question: "Do you provide complete geothermal well services?",
      answer: "Yes, we offer turnkey geothermal drilling services including high-temperature directional drilling, real-time analytics and optimization, rig health monitoring, predictive maintenance, and full well construction from surface to total depth."
    }
  ];

  return (
    <div className="min-h-screen pt-24">
      <SEO 
        title="Geothermal Drilling | Clean Energy from the Earth"
        description="Bringing decades of oil & gas drilling experience to renewable energy. Tarcad Energy provides turnkey geothermal well services for sustainable power generation."
        keywords="geothermal drilling, geothermal energy, EGS, enhanced geothermal systems, high temperature drilling, geothermal wells, renewable energy drilling"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Geothermal", url: "/geothermal" }
        ]}
        faqSchema={faqData}
      />
      {/* Hero */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-up">
            Geothermal Energy Solutions
          </h1>
          <p className="text-xl md:text-2xl text-center max-w-4xl mx-auto mb-6 animate-fade-in">
            Applying Oil & Gas Drilling Precision to Geothermal Development
          </p>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto animate-fade-in">
            Decades of drilling expertise, proven high-temperature technology, and advanced 
            automation — now ready for the geothermal energy transition.
          </p>
        </div>
      </section>

      {/* Why Geothermal Needs Oil & Gas Expertise */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            Why Geothermal Needs Drilling Experts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="card-industrial p-8">
              <Thermometer className="h-12 w-12 text-accent mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">High-Temperature Environments</h3>
              <p className="text-muted-foreground">
                Geothermal wells operate at 150–200°C or higher. Our high-temp MWD/LWD tools 
                and drilling practices are proven in similar HPHT oil and gas conditions.
              </p>
            </div>
            <div className="card-industrial p-8">
              <Target className="h-12 w-12 text-accent mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Precision Wellbore Placement</h3>
              <p className="text-muted-foreground">
                Hitting geothermal reservoirs requires the same directional accuracy we use for 
                horizontal wells in tight oil formations — and we do it with real-time data.
              </p>
            </div>
            <div className="card-industrial p-8">
              <TrendingUp className="h-12 w-12 text-accent mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Cost Efficiency</h3>
              <p className="text-muted-foreground">
                Oil & gas drilling efficiency techniques — faster ROP, reduced NPT, better planning — 
                translate directly to lower costs per geothermal megawatt installed.
              </p>
            </div>
            <div className="card-industrial p-8">
              <Zap className="h-12 w-12 text-accent mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Proven Technology</h3>
              <p className="text-muted-foreground">
                We don't need to invent new tools. Our existing rig automation, MPD systems, 
                and analytics platforms work seamlessly for geothermal applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Geothermal Capabilities */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            Our Geothermal Capabilities
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                High-Temperature MWD & LWD (150–200°C+)
              </h3>
              <p className="text-muted-foreground mb-4">
                Real-time formation evaluation and wellbore positioning in geothermal conditions. 
                Our tools are field-tested in HPHT environments and ready for EGS (Enhanced Geothermal Systems).
              </p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Directional drilling in hard rock formations</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Gamma ray, resistivity, and seismic-while-drilling</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Pressure and temperature monitoring downhole</span>
                </li>
              </ul>
            </div>

            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                Real-Time Analytics & Optimization
              </h3>
              <p className="text-muted-foreground mb-4">
                Data-driven drilling decisions reduce time and cost. Our analytics platforms provide 
                instant insights on ROP, vibration, torque, and formation characteristics.
              </p>
            </div>

            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                Rig Health Monitoring & Predictive Maintenance
              </h3>
              <p className="text-muted-foreground mb-4">
                Geothermal projects often use repurposed oil & gas rigs. Our rig health systems detect 
                issues before they cause downtime, extending equipment life and improving reliability.
              </p>
            </div>

            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                EGS (Enhanced Geothermal Systems) Readiness
              </h3>
              <p className="text-muted-foreground">
                As geothermal expands beyond conventional hydrothermal resources, EGS projects will 
                require hydraulic fracturing and multi-lateral wells — exactly the skillset proven 
                in unconventional oil and gas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transition Ready */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-4xl font-bold mb-8">
              Transition-Ready Technology, Today
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              The same drilling precision that delivers oil and gas wells faster and safer 
              can do the same for geothermal energy. We're not just ready for the energy 
              transition — we're enabling it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact">
                <button className="btn-hero px-8 py-4 text-lg font-semibold rounded-lg">
                  Discuss Your Geothermal Project
                </button>
              </a>
              <a href="/technology">
                <button className="btn-secondary px-8 py-4 text-lg font-semibold rounded-lg">
                  Explore Our Technology
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Geothermal;
