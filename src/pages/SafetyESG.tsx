import { Shield, Users, Leaf, TrendingUp, BookOpen, FileCheck } from "lucide-react";
import SEO from "@/components/SEO";
import esgSafety from "@/assets/esg-safety.jpg";
import esgEnvironment from "@/assets/esg-environment.jpg";
import esgSocial from "@/assets/esg-social.jpg";
import esgIntegrity from "@/assets/esg-integrity.jpg";

const SafetyESG = () => {
  return (
    <div className="min-h-screen pt-24">
      <SEO 
        title="Safety & ESG | Committed to Responsible Operations"
        description="Our Safety and ESG commitment ensures environmental responsibility, workplace safety, and social accountability across every project."
        keywords="HSE management, drilling safety, environmental stewardship, ESG reporting, emissions management, safety culture, competency training"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Safety & ESG", url: "/safety-esg" }
        ]}
      />
      {/* Hero */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-up">
            Safety & ESG
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-4xl mx-auto animate-fade-in">
            HSE management, competency development, environmental stewardship, and transparent 
            reporting built into every operation.
          </p>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="card-industrial overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={esgSafety}
                  alt="Safety workers in high-visibility gear reviewing protocols at industrial worksite"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-8 text-center">
                <Shield className="h-16 w-16 text-accent mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold mb-4">Safety</h3>
                <p className="text-muted-foreground">
                  Zero incidents is our standard. Rigorous protocols, continuous training, 
                  and a culture where everyone has stop-work authority.
                </p>
              </div>
            </div>
            <div className="card-industrial overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={esgEnvironment}
                  alt="Environmental monitoring at drilling site with green vegetation and emissions sensors"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-8 text-center">
                <Leaf className="h-16 w-16 text-accent mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold mb-4">Environment</h3>
                <p className="text-muted-foreground">
                  Minimizing emissions, managing waste responsibly, and protecting ecosystems 
                  around every drilling site.
                </p>
              </div>
            </div>
            <div className="card-industrial overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={esgSocial}
                  alt="Diverse team in workforce training session learning technical procedures together"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-8 text-center">
                <Users className="h-16 w-16 text-accent mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold mb-4">Social</h3>
                <p className="text-muted-foreground">
                  Respecting communities, developing local talent, and maintaining transparent 
                  stakeholder relationships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HSE Management */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            HSE Management System
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="card-industrial p-8">
              <div className="flex items-center space-x-4 mb-4">
                <Shield className="h-10 w-10 text-accent" />
                <h3 className="font-heading text-2xl font-bold">Risk Assessment & Control</h3>
              </div>
              <p className="text-muted-foreground">
                Every operation begins with comprehensive risk identification, evaluation, and 
                mitigation. Job Safety Analysis (JSA) and Task Risk Assessment (TRA) are standard 
                practice for all field activities.
              </p>
            </div>

            <div className="card-industrial p-8">
              <div className="flex items-center space-x-4 mb-4">
                <BookOpen className="h-10 w-10 text-accent" />
                <h3 className="font-heading text-2xl font-bold">Competency & Training</h3>
              </div>
              <p className="text-muted-foreground">
                Continuous skills development ensures our teams are qualified, current, and capable. 
                Competency verification programs, simulator training, and regular refresher courses 
                maintain operational excellence.
              </p>
            </div>

            <div className="card-industrial p-8">
              <div className="flex items-center space-x-4 mb-4">
                <TrendingUp className="h-10 w-10 text-accent" />
                <h3 className="font-heading text-2xl font-bold">Learning Loops</h3>
              </div>
              <p className="text-muted-foreground">
                After every incident, near-miss, or operational challenge, we conduct thorough 
                investigations and share findings across the organization. Lessons learned drive 
                continuous improvement in safety procedures.
              </p>
            </div>

            <div className="card-industrial p-8">
              <div className="flex items-center space-x-4 mb-4">
                <FileCheck className="h-10 w-10 text-accent" />
                <h3 className="font-heading text-2xl font-bold">Transparent Reporting</h3>
              </div>
              <p className="text-muted-foreground">
                We track and report safety performance metrics openly. Total Recordable Incident 
                Rate (TRIR), Lost Time Incident Frequency (LTIF), and other KPIs are regularly 
                communicated to clients and stakeholders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Commitment */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            Environmental Stewardship
          </h2>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-industrial p-6">
                <h3 className="font-heading text-xl font-bold mb-3 text-accent">
                  Emissions Management
                </h3>
                <p className="text-muted-foreground text-sm">
                  Monitoring and reducing greenhouse gas emissions through equipment efficiency, 
                  fuel optimization, and where feasible, electrification of drilling operations.
                </p>
              </div>
              <div className="card-industrial p-6">
                <h3 className="font-heading text-xl font-bold mb-3 text-accent">
                  Waste Reduction
                </h3>
                <p className="text-muted-foreground text-sm">
                  Responsible management of drilling fluids, cuttings, and other waste streams. 
                  Recycling and reuse wherever possible, safe disposal when necessary.
                </p>
              </div>
              <div className="card-industrial p-6">
                <h3 className="font-heading text-xl font-bold mb-3 text-accent">
                  Water Management
                </h3>
                <p className="text-muted-foreground text-sm">
                  Minimizing freshwater use, treating and recycling produced water, and preventing 
                  contamination of local water sources.
                </p>
              </div>
              <div className="card-industrial p-6">
                <h3 className="font-heading text-xl font-bold mb-3 text-accent">
                  Biodiversity Protection
                </h3>
                <p className="text-muted-foreground text-sm">
                  Environmental impact assessments, habitat protection measures, and site restoration 
                  plans to minimize ecological disruption.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Responsibility */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            Social Responsibility
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4">
                Community Engagement
              </h3>
              <p className="text-muted-foreground">
                We consult with local communities before, during, and after projects. Understanding 
                concerns, addressing impacts, and contributing to local development are integral to 
                our social license to operate.
              </p>
            </div>
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4">
                Local Content & Employment
              </h3>
              <p className="text-muted-foreground">
                Where we operate through partnerships or joint ventures, we prioritize local hiring, 
                training, and procurement — creating lasting economic benefits in host communities.
              </p>
            </div>
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4">
                Diversity & Inclusion
              </h3>
              <p className="text-muted-foreground">
                Building diverse teams brings varied perspectives and better decision-making. We're 
                committed to creating inclusive work environments where all employees can thrive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Integrity & Trust */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="card-industrial overflow-hidden">
              <div className="relative h-96 overflow-hidden">
                <img
                  src={esgIntegrity}
                  alt="Diverse team of drilling engineers conducting collaborative equipment inspection at rig site"
                  className="w-full h-full object-cover"
                />
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0) 100%)'
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-center">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-white drop-shadow-lg">
                    Built on Integrity & Trust
                  </h2>
                  <p className="text-lg text-white/95 max-w-3xl mx-auto drop-shadow-md">
                    Every operation, every partnership, every decision reflects our commitment to 
                    doing what's right — for our people, our partners, and the planet.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SafetyESG;
