import { Users, TrendingUp, Award, MapPin } from "lucide-react";
import SEO from "@/components/SEO";

const Careers = () => {
  const roles = [
    {
      title: "Rig Crews",
      description: "Drillers, derrickhands, floorhands, and support personnel",
      locations: "Various field locations"
    },
    {
      title: "Directional Drillers",
      description: "MWD/LWD operators and directional drilling specialists",
      locations: "Global operations"
    },
    {
      title: "HSE Professionals",
      description: "Safety officers, HSE coordinators, and training specialists",
      locations: "Calgary HQ and field sites"
    },
    {
      title: "Field Technicians",
      description: "Equipment maintenance, instrumentation, and technical support",
      locations: "Regional operations"
    },
    {
      title: "Data & Automation Engineers",
      description: "Analytics, software, and automation system specialists",
      locations: "Calgary HQ and remote"
    },
    {
      title: "Operations Management",
      description: "Rig supervisors, project managers, and operations coordinators",
      locations: "Regional and HQ"
    }
  ];

  return (
    <div className="min-h-screen pt-24">
      <SEO 
        title="Careers"
        description="Join Tarcad Energy Services. Careers in drilling operations, directional drilling, HSE, field services, data analytics, and drilling automation."
        keywords="drilling careers, oil and gas jobs, directional drilling jobs, HSE careers, drilling technology jobs, Calgary energy jobs, field operations careers"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Careers", url: "/careers" }
        ]}
      />
      {/* Hero */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-up">
            Careers at Tarcad
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-4xl mx-auto animate-fade-in">
            Join a team that's shaping the future of drilling technology. We're looking for talented 
            people who value safety, innovation, and continuous improvement.
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            Why Work With Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="card-industrial p-8 text-center">
              <TrendingUp className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Career Growth</h3>
              <p className="text-muted-foreground">
                Clear career paths, mentorship programs, and opportunities to advance within 
                a growing technology company.
              </p>
            </div>
            <div className="card-industrial p-8 text-center">
              <Award className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Skills Development</h3>
              <p className="text-muted-foreground">
                Continuous training, certifications, and hands-on experience with cutting-edge 
                drilling technology and automation systems.
              </p>
            </div>
            <div className="card-industrial p-8 text-center">
              <Users className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Safety Culture</h3>
              <p className="text-muted-foreground">
                Work in an environment where safety is truly first — not just a slogan, but a 
                daily practice supported by technology and leadership.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            Open Positions
          </h2>
          <div className="max-w-4xl mx-auto space-y-4">
            {roles.map((role, index) => (
              <div key={index} className="card-industrial p-6 flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-heading text-xl font-bold mb-2">{role.title}</h3>
                  <p className="text-muted-foreground text-sm mb-2">{role.description}</p>
                  <div className="flex items-center space-x-2 text-accent text-sm">
                    <MapPin size={16} />
                    <span>{role.locations}</span>
                  </div>
                </div>
                <a href="/contact">
                  <button className="btn-secondary px-6 py-2 text-sm font-semibold rounded-lg ml-4">
                    Apply
                  </button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">
            What We Value
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">Safety First</h3>
              <p className="text-muted-foreground">
                Every team member has stop-work authority. If something doesn't feel safe, we stop, 
                assess, and fix it. No exceptions.
              </p>
            </div>
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">Continuous Learning</h3>
              <p className="text-muted-foreground">
                The drilling industry evolves constantly. We invest in training, certifications, and 
                professional development to keep our teams ahead.
              </p>
            </div>
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">Teamwork</h3>
              <p className="text-muted-foreground">
                Drilling operations require coordination across roles and disciplines. We succeed 
                together through clear communication and mutual respect.
              </p>
            </div>
            <div className="card-industrial p-8">
              <h3 className="font-heading text-2xl font-bold mb-4 text-accent">Innovation</h3>
              <p className="text-muted-foreground">
                We encourage new ideas, challenge the status quo, and reward creative problem-solving. 
                Your voice matters here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="card-industrial p-12 text-center max-w-4xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Ready to Join Our Team?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Send us your resume and tell us why you want to work with Tarcad. We're always 
              looking for talented people who share our values.
            </p>
            <a href="/contact">
              <button className="btn-hero px-8 py-4 text-lg font-semibold rounded-lg">
                Apply Now
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
