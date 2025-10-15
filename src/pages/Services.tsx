import ServiceCard from "@/components/ServiceCard";
import SEO from "@/components/SEO";
import { Drill, Compass, Activity, Wrench, Gauge, Database } from "lucide-react";

const Services = () => {
  const services = [
    {
      title: "Contract Drilling",
      description: "Full-service drilling operations with experienced crews, modern rigs, and proven processes for on-time, on-budget well delivery.",
      icon: Drill,
      features: [
        "Land and offshore rig capabilities",
        "Vertical, directional, and horizontal drilling",
        "HPHT (High Pressure, High Temperature) expertise",
        "24/7 operations with experienced crews"
      ]
    },
    {
      title: "Directional Drilling & MWD/LWD",
      description: "Precision wellbore placement using advanced measurement-while-drilling and logging-while-drilling technology.",
      icon: Compass,
      features: [
        "Real-time directional control",
        "High-accuracy formation evaluation",
        "Extended reach and complex trajectory execution",
        "Integrated geosteering services"
      ]
    },
    {
      title: "Managed Pressure Drilling (MPD)",
      description: "Advanced well control techniques for narrow drilling windows and challenging pressure environments.",
      icon: Gauge,
      features: [
        "Automated pressure management systems",
        "Narrow mud weight window operations",
        "Reduced non-productive time",
        "Enhanced wellbore stability"
      ]
    },
    {
      title: "Well Services & Completions",
      description: "Comprehensive well services from initial drilling through production optimization and abandonment.",
      icon: Wrench,
      features: [
        "Casing and cementing services",
        "Wellhead installation",
        "Workover and intervention",
        "Plug and abandonment"
      ]
    },
    {
      title: "Rig Automation & Robotics",
      description: "State-of-the-art automation systems that reduce human error, increase consistency, and improve safety.",
      icon: Activity,
      features: [
        "Automated pipe handling",
        "Robotic drilling systems",
        "Remote operations capability",
        "Human error reduction"
      ]
    },
    {
      title: "Data Systems & Analytics",
      description: "Real-time data capture, analysis, and optimization to maximize drilling efficiency and performance.",
      icon: Database,
      features: [
        "Real-time rig monitoring",
        "Predictive analytics",
        "Performance dashboards",
        "Historical data analysis and optimization"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-24">
      <SEO 
        title="Services"
        description="Comprehensive drilling services including contract drilling, directional drilling, MWD/LWD, managed pressure drilling, rig automation, and real-time data analytics."
        keywords="contract drilling, directional drilling, MWD, LWD, managed pressure drilling, MPD, rig automation, drilling data analytics"
      />
      {/* Hero */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-up">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-4xl mx-auto animate-fade-in">
            Comprehensive drilling and well construction services powered by automation, 
            analytics, and decades of expertise.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                features={service.features}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Service Delivery */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading text-4xl font-bold mb-8 text-center">
              How We Deliver
            </h2>
            <div className="space-y-8">
              <div className="card-industrial p-8">
                <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                  Integrated Approach
                </h3>
                <p className="text-muted-foreground">
                  Our services work together as an integrated system. Data from MWD/LWD feeds 
                  real-time optimization, automation reduces risk, and analytics drive continuous 
                  improvement across all operations.
                </p>
              </div>
              <div className="card-industrial p-8">
                <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                  Flexible Engagement
                </h3>
                <p className="text-muted-foreground">
                  Whether you need a full turnkey drilling package, specific technical services, 
                  or technology partnerships, we adapt our delivery model to your project requirements 
                  and regional context.
                </p>
              </div>
              <div className="card-industrial p-8">
                <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                  Safety & Quality Assurance
                </h3>
                <p className="text-muted-foreground">
                  Every service includes rigorous HSE protocols, competency verification, and quality 
                  control processes. Our learning loops ensure that lessons from every operation improve 
                  the next.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
