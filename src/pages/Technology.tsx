import { Bot, LineChart, Thermometer, HeartPulse, Cpu } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import SEO from "@/components/SEO";
import techAutomation from "@/assets/tech-automation.jpg";
import techAnalytics from "@/assets/tech-analytics.jpg";
import techSensors from "@/assets/tech-sensors.jpg";
import techMonitoring from "@/assets/tech-monitoring.jpg";

const Technology = () => {
  const technologies = [
    {
      title: "Automation & Robotics",
      description: "Advanced rig automation systems reduce human error and increase operational consistency.",
      icon: Bot,
      image: techAutomation,
      features: [
        "Automated pipe handling systems",
        "Robotic drilling control",
        "Remote operations capability",
        "Reduced personnel risk exposure"
      ]
    },
    {
      title: "Real-Time Data & Optimization",
      description: "Live data analytics enable instant decision-making and continuous performance improvement.",
      icon: LineChart,
      image: techAnalytics,
      features: [
        "Real-time rig monitoring dashboards",
        "Predictive performance analytics",
        "Automated drilling parameter optimization",
        "Historical comparison and benchmarking"
      ]
    },
    {
      title: "High-Temperature MWD Systems",
      description: "Proven measurement-while-drilling tools for HPHT and geothermal applications.",
      icon: Thermometer,
      image: techSensors,
      features: [
        "Rated for 150–200°C operations",
        "Real-time directional and formation data",
        "Pressure and temperature sensors",
        "Geothermal and deep well capable"
      ]
    },
    {
      title: "Rig Health Monitoring",
      description: "Predictive maintenance systems that detect issues before they cause downtime.",
      icon: HeartPulse,
      image: techMonitoring,
      features: [
        "Continuous equipment health tracking",
        "Vibration and wear pattern analysis",
        "Predictive failure warnings",
        "Extended equipment lifespan"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-24">
      <SEO 
        title="Technology | Advanced Drilling Innovations"
        description="Discover the cutting-edge technologies driving Tarcad Energy's drilling precision — including real-time analytics, automation, and high-performance downhole tools."
        keywords="drilling automation, rig automation, high temperature MWD, drilling analytics, rig health monitoring, predictive maintenance, drilling optimization"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Technology", url: "/technology" }
        ]}
      />
      {/* Hero */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-up">
            Technology & Innovation
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-4xl mx-auto animate-fade-in">
            Automation, analytics, and rig health analytics that cut cycle time and increase 
            ROP — transition-ready for geothermal.
          </p>
        </div>
      </section>

      {/* Technology Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {technologies.map((tech, index) => (
              <ServiceCard
                key={index}
                title={tech.title}
                description={tech.description}
                icon={tech.icon}
                image={tech.image}
                features={tech.features}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Transition Ready */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <Cpu className="h-16 w-16 text-accent" />
            </div>
            <h2 className="font-heading text-4xl font-bold text-center mb-8">
              Transition-Ready Technology
            </h2>
            <p className="text-xl text-muted-foreground text-center mb-8">
              Our drilling technology isn't just for oil and gas. Every system we've built — 
              automation, high-temp MWD, analytics, rig health — is proven and ready for 
              geothermal energy applications.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-industrial p-6">
                <h3 className="font-heading text-xl font-bold mb-3 text-accent">
                  Oil & Gas Precision
                </h3>
                <p className="text-muted-foreground text-sm">
                  Decades of experience drilling HPHT wells, complex trajectories, and 
                  challenging formations.
                </p>
              </div>
              <div className="card-industrial p-6">
                <h3 className="font-heading text-xl font-bold mb-3 text-accent">
                  Geothermal Application
                </h3>
                <p className="text-muted-foreground text-sm">
                  The same tools and expertise now applied to geothermal reservoir access, 
                  EGS development, and renewable energy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation Pipeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            Continuous Innovation
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4">
                Learning Loops & Data Feedback
              </h3>
              <p className="text-muted-foreground">
                Every well we drill generates data that improves the next. Our analytics systems 
                capture lessons learned and automatically optimize drilling parameters for 
                future operations.
              </p>
            </div>
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4">
                R&D Partnerships
              </h3>
              <p className="text-muted-foreground">
                We collaborate with technology providers, research institutions, and energy operators 
                to stay at the forefront of drilling innovation — from AI-driven optimization to 
                advanced materials science.
              </p>
            </div>
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4">
                Field Testing & Validation
              </h3>
              <p className="text-muted-foreground">
                New technologies are rigorously tested in controlled environments before field 
                deployment, ensuring reliability and safety when it matters most.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technology;
