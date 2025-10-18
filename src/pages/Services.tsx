import ServiceCard from "@/components/ServiceCard";
import SEO from "@/components/SEO";
import { Factory, Compass, Activity, Wrench, Gauge, Database } from "lucide-react";
import servicesHero from "@/assets/services-hero.jpg";

const Services = () => {
  const services = [
    {
      title: "Contract Drilling",
      description: "Full-service drilling operations with experienced crews, modern rigs, and proven processes for on-time, on-budget well delivery.",
      icon: Factory,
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

  const faqData = [
    {
      question: "What drilling services does Tarcad Energy provide?",
      answer: "Tarcad Energy provides comprehensive drilling services including contract drilling, directional drilling with MWD/LWD, managed pressure drilling (MPD), well services and completions, rig automation and robotics, and data systems and analytics for both oil & gas and geothermal projects."
    },
    {
      question: "Do you offer geothermal drilling services?",
      answer: "Yes, our proven oil & gas drilling technology is fully capable for geothermal applications. We provide high-temperature MWD/LWD, directional drilling, and managed pressure drilling services for geothermal energy projects worldwide."
    },
    {
      question: "What is Managed Pressure Drilling (MPD)?",
      answer: "Managed Pressure Drilling (MPD) uses advanced well control techniques and automated pressure management systems to safely drill wells with narrow mud weight windows and challenging pressure environments, reducing non-productive time and improving wellbore stability."
    },
    {
      question: "How does rig automation improve drilling operations?",
      answer: "Our rig automation and robotics systems reduce human error, increase operational consistency, enable remote operations capability, and improve safety by minimizing personnel risk exposure through automated pipe handling and robotic drilling control systems."
    },
    {
      question: "Where does Tarcad Energy operate?",
      answer: "Tarcad Energy operates globally through direct operations and strategic regional partnerships, delivering drilling services across Canada and international markets with flexible engagement models tailored to local requirements."
    }
  ];

  return (
    <div className="min-h-screen">
      <SEO 
        title="Drilling Services | Oil & Gas and Geothermal Solutions"
        description="Explore our full range of drilling and directional services for oil & gas and geothermal wells — engineered for precision and safety."
        keywords="contract drilling, directional drilling, MWD, LWD, geothermal drilling, drilling contractors"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" }
        ]}
        faqSchema={faqData}
      />
      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={servicesHero}
            alt="Modern drilling rig operations at dusk"
            className="w-full h-full object-cover"
          />
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.50) 50%, rgba(0,0,0,0.75) 100%)'
            }}
          />
        </div>
        <div className="relative z-10 container mx-auto px-6 sm:px-8 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-2xl animate-fade-in-up">
            Our Services
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-white/95 max-w-4xl mx-auto animate-fade-in drop-shadow-lg">
            Comprehensive drilling and well construction services powered by automation, 
            analytics, and decades of expertise.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 sm:py-28 md:py-32">
        <div className="container mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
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
