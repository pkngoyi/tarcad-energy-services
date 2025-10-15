import { Link } from "react-router-dom";
import { Mail, MapPin, Linkedin } from "lucide-react";


const Footer = () => {
  return (
    <footer className="bg-energy-blue-dark border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <img 
              src="/logo-light.svg?v=3b1" 
              alt="Tarcad Energy Services" 
              className="h-[26px] md:h-[30px] w-auto mb-4 px-4" 
            />
            <p className="text-muted-foreground text-sm">
              Tarcad Energy Services is a Canadian-based drilling technology company delivering advanced, automated, and data-driven drilling solutions worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-accent transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-accent transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/technology" className="text-muted-foreground hover:text-accent transition-colors">
                  Technology
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-muted-foreground hover:text-accent transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold mb-4">Solutions</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-accent transition-colors">
                  Contract Drilling
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-accent transition-colors">
                  Directional Services
                </Link>
              </li>
              <li>
                <Link to="/geothermal" className="text-muted-foreground hover:text-accent transition-colors">
                  Geothermal Energy
                </Link>
              </li>
              <li>
                <Link to="/safety-esg" className="text-muted-foreground hover:text-accent transition-colors">
                  Safety & ESG
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-muted-foreground">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="text-sm">Calgary, Alberta, Canada</span>
              </li>
              <li className="flex items-start space-x-2 text-muted-foreground">
                <Mail size={18} className="mt-1 flex-shrink-0" />
                <a href="mailto:info@tarcadenergy.com" className="text-sm hover:text-accent transition-colors">
                  info@tarcadenergy.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <a 
                  href="https://www.linkedin.com/company/tarcad" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition-colors"
                  aria-label="Visit Tarcad Energy Services on LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Tarcad Energy Services. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
