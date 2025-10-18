import { Handshake, Globe2, FileCheck, TrendingUp } from "lucide-react";
import SEO from "@/components/SEO";

const Partnerships = () => {
  return (
    <div className="min-h-screen pt-24">
      <SEO 
        title="Partnerships & Regional Models"
        description="Flexible collaboration models: direct operations, regional partnerships, and joint ventures for local value creation in drilling services."
        keywords="drilling partnerships, joint ventures, regional drilling operations, technology partnerships, local content drilling, collaboration models"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Partnerships", url: "/partnerships" }
        ]}
      />
      {/* Hero */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-up">
            Partnerships & Regional Models
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-4xl mx-auto animate-fade-in">
            Flexible collaboration models tailored to regional requirements — direct operations, 
            structured partnerships, and joint ventures for local value creation.
          </p>
        </div>
      </section>

      {/* Partnership Models */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            How We Work With You
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="card-industrial p-8">
              <Handshake className="h-12 w-12 text-accent mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Direct Operations</h3>
              <p className="text-muted-foreground mb-4">
                In established markets, we operate directly with our own rigs, crews, and equipment. 
                This model provides maximum control, efficiency, and technology deployment.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Full Tarcad operational control</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Rapid technology deployment</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Standardized procedures & safety</span>
                </li>
              </ul>
            </div>

            <div className="card-industrial p-8">
              <Globe2 className="h-12 w-12 text-accent mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Regional Partnerships</h3>
              <p className="text-muted-foreground mb-4">
                Structured collaborations with local operators or service companies that combine our 
                technology and expertise with regional knowledge and relationships.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Technology licensing or transfer</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Joint operational planning</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Training & competency development</span>
                </li>
              </ul>
            </div>

            <div className="card-industrial p-8">
              <FileCheck className="h-12 w-12 text-accent mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Joint Ventures</h3>
              <p className="text-muted-foreground mb-4">
                In select markets where local ownership is beneficial or required, we establish joint 
                ventures that emphasize governance, transparency, and local value creation.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Shared ownership & governance</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Local employment & procurement focus</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Transparent reporting & compliance</span>
                </li>
              </ul>
            </div>

            <div className="card-industrial p-8">
              <TrendingUp className="h-12 w-12 text-accent mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Technology Partners</h3>
              <p className="text-muted-foreground mb-4">
                Collaborations with equipment manufacturers, software providers, and research 
                institutions to advance drilling technology and bring innovations to market.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Co-development of new tools</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Field testing & validation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-accent mt-1">▸</span>
                  <span className="text-sm text-muted-foreground">Integration with existing systems</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What We Look For */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            What We Look For in Partners
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                Shared Values
              </h3>
              <p className="text-muted-foreground">
                Safety-first culture, commitment to operational excellence, and integrity in all 
                business dealings. We partner with organizations that share our standards.
              </p>
            </div>

            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                Local Expertise
              </h3>
              <p className="text-muted-foreground">
                Deep understanding of regional regulations, geology, market conditions, and stakeholder 
                relationships. Local knowledge complements our technical capabilities.
              </p>
            </div>

            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                Governance & Transparency
              </h3>
              <p className="text-muted-foreground">
                Clear contractual frameworks, well-defined roles and responsibilities, and transparent 
                financial reporting. Good governance protects all parties and ensures project success.
              </p>
            </div>

            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">
                Long-Term Commitment
              </h3>
              <p className="text-muted-foreground">
                We seek partnerships built for the long haul. Multi-year relationships allow us to invest 
                in training, infrastructure, and continuous improvement together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="card-industrial p-12 text-center max-w-4xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Interested in Partnering With Tarcad?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Whether you're an operator, service company, or technology provider, we're open to 
              discussions about how we can work together.
            </p>
            <a href="/contact">
              <button className="btn-hero px-8 py-4 text-lg font-semibold rounded-lg">
                Start a Conversation
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partnerships;
