import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { trackFormSubmission } from "@/lib/analytics";
import SEO from "@/components/SEO";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    region: "",
    projectType: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Track form submission with GA4
    trackFormSubmission('Contact Form', 'contact-form', true);
    
    toast({
      title: "Message Sent",
      description: "Thank you for contacting Tarcad. We'll be in touch soon.",
    });
    setFormData({
      name: "",
      company: "",
      email: "",
      region: "",
      projectType: "",
      message: ""
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen pt-24">
      <SEO 
        title="Contact Us"
        description="Get in touch with Tarcad Energy Services for project inquiries, partnerships, or service quotes. Based in Calgary, serving clients globally."
        keywords="contact Tarcad, drilling services contact, Calgary drilling company, oil and gas contact, geothermal drilling inquiry"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" }
        ]}
      />
      {/* Hero */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-up">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-4xl mx-auto animate-fade-in">
            Let's discuss how Tarcad can support your drilling projects with advanced technology 
            and expertise.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="card-industrial p-8">
              <h2 className="font-heading text-3xl font-bold mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-background border-border"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Company *
                  </label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full bg-background border-border"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-background border-border"
                  />
                </div>

                <div>
                  <label htmlFor="region" className="block text-sm font-medium mb-2">
                    Region
                  </label>
                  <Input
                    id="region"
                    name="region"
                    type="text"
                    value={formData.region}
                    onChange={handleChange}
                    placeholder="e.g., Western Canada, Middle East"
                    className="w-full bg-background border-border"
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium mb-2">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-background border border-border rounded-md text-foreground"
                  >
                    <option value="">Select project type</option>
                    <option value="oil-gas">Oil & Gas</option>
                    <option value="geothermal">Geothermal</option>
                    <option value="partnership">Partnership Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full bg-background border-border"
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>

                <Button type="submit" className="btn-hero w-full py-6 text-lg">
                  <Send size={20} className="mr-2" />
                  Send Message
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="card-industrial p-8">
                <h2 className="font-heading text-3xl font-bold mb-6">Get In Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-heading font-semibold mb-1">Headquarters</h3>
                      <p className="text-muted-foreground">
                        Calgary, Alberta, Canada
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-heading font-semibold mb-1">Email</h3>
                      <a
                        href="mailto:info@tarcadenergy.com"
                        className="text-accent hover:text-accent/80 transition-colors"
                      >
                        info@tarcadenergy.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-industrial p-8">
                <h3 className="font-heading text-2xl font-bold mb-4">
                  Response Time
                </h3>
                <p className="text-muted-foreground">
                  We aim to respond to all inquiries within 24-48 hours during business days. 
                  For urgent matters, please indicate this in your message.
                </p>
              </div>

              <div className="card-industrial p-8">
                <h3 className="font-heading text-2xl font-bold mb-4">
                  Global Operations
                </h3>
                <p className="text-muted-foreground">
                  While our headquarters are in Calgary, we operate in multiple regions worldwide 
                  through direct operations and partnerships. Contact us to discuss opportunities 
                  in your area.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
