import { TrendingUp, Gauge, Target, Activity } from "lucide-react";
import SEO from "@/components/SEO";

const CaseStudies = () => {
  const cases = [
    {
      title: "HPHT Well Optimization",
      challenge: "Drilling a high-pressure, high-temperature exploration well with narrow mud weight windows and challenging geology.",
      solution: "Deployed Managed Pressure Drilling (MPD) system with real-time formation pressure monitoring and automated pressure control.",
      results: [
        "Zero lost-circulation events",
        "15% faster drilling time vs. offset wells",
        "No unplanned pressure events",
        "Successfully reached TD with stable wellbore"
      ],
      icon: Gauge,
      metrics: {
        timeReduction: "15%",
        incidents: "0",
        savings: "Significant"
      }
    },
    {
      title: "Horizontal Efficiency Gain",
      challenge: "Extended-reach horizontal well in unconventional shale formation. Previous operator took 45 days to complete lateral section.",
      solution: "Integrated directional drilling, rotary steerable system, and real-time geosteering with analytics-driven ROP optimization.",
      results: [
        "Lateral section completed in 36 days",
        "20% time savings compared to offset",
        "+12% average ROP improvement",
        "Wellbore placement within 2m of target zone"
      ],
      icon: TrendingUp,
      metrics: {
        timeReduction: "20%",
        ropImprovement: "+12%",
        accuracy: "±2m"
      }
    },
    {
      title: "MPD in Narrow Pressure Windows",
      challenge: "Deepwater well with extremely narrow margin between pore pressure and fracture gradient. Conventional drilling had failed twice.",
      solution: "Continuous-circulation MPD system with automated back-pressure control and real-time hydraulics modeling.",
      results: [
        "Maintained wellbore pressure within ±0.1 ppg",
        "Zero kicks or losses",
        "Successfully drilled through problem zone",
        "Enabled well completion on third attempt"
      ],
      icon: Target,
      metrics: {
        pressureControl: "±0.1 ppg",
        incidents: "0",
        successRate: "100%"
      }
    },
    {
      title: "Rig Health Program Results",
      challenge: "Client's aging rig fleet experiencing frequent unplanned downtime and high maintenance costs.",
      solution: "Implemented comprehensive rig health monitoring system with predictive analytics and maintenance scheduling.",
      results: [
        "35% reduction in unplanned downtime",
        "22% decrease in maintenance costs",
        "Extended equipment lifespan by 18 months",
        "Improved operational uptime to 94%"
      ],
      icon: Activity,
      metrics: {
        downtimeReduction: "35%",
        costSavings: "22%",
        uptime: "94%"
      }
    }
  ];

  return (
    <div className="min-h-screen pt-24">
      <SEO 
        title="Case Studies"
        description="Real-world drilling performance results: HPHT optimization, horizontal efficiency gains, MPD success, and rig health improvements."
        keywords="drilling case studies, HPHT drilling, horizontal drilling, MPD case studies, rig efficiency, drilling performance, oil and gas case studies"
      />
      {/* Hero */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-up">
            Case Studies
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-4xl mx-auto animate-fade-in">
            Real-world results from capability-based, anonymized drilling operations. 
            Performance metrics that demonstrate our technology's impact.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-12 max-w-6xl mx-auto">
            {cases.map((caseStudy, index) => {
              const Icon = caseStudy.icon;
              return (
                <div key={index} className="card-industrial p-8">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="p-4 bg-accent/10 rounded-lg">
                        <Icon className="h-12 w-12 text-accent" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading text-3xl font-bold mb-4">
                        {caseStudy.title}
                      </h3>
                      
                      <div className="mb-6">
                        <h4 className="font-heading text-lg font-semibold text-accent mb-2">
                          Challenge
                        </h4>
                        <p className="text-muted-foreground">
                          {caseStudy.challenge}
                        </p>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-heading text-lg font-semibold text-accent mb-2">
                          Solution
                        </h4>
                        <p className="text-muted-foreground">
                          {caseStudy.solution}
                        </p>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-heading text-lg font-semibold text-accent mb-3">
                          Results
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {caseStudy.results.map((result, idx) => (
                            <div key={idx} className="flex items-start space-x-2">
                              <span className="text-accent mt-1">▸</span>
                              <span className="text-muted-foreground text-sm">{result}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 pt-4 border-t border-border/50">
                        {Object.entries(caseStudy.metrics).map(([key, value]) => (
                          <div key={key} className="bg-accent/5 px-4 py-2 rounded-lg">
                            <div className="text-accent font-bold text-xl">{value}</div>
                            <div className="text-xs text-muted-foreground capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto card-industrial p-8">
            <h3 className="font-heading text-2xl font-bold mb-4 text-center">
              About These Case Studies
            </h3>
            <p className="text-muted-foreground text-center">
              All case studies are capability-based and anonymized to protect client confidentiality. 
              Metrics represent actual performance improvements achieved using Tarcad technology and 
              expertise. Specific results vary by geological conditions, well design, and operational context.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
