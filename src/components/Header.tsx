import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@/assets/logo-color.svg";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Geothermal", path: "/geothermal" },
    { name: "Technology", path: "/technology" },
    { name: "Safety & ESG", path: "/safety-esg" },
    { name: "Case Studies", path: "/case-studies" },
    { name: "Partnerships", path: "/partnerships" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border transition-all duration-300 ${
      isScrolled ? "shadow-[0_4px_12px_rgba(255,255,255,0.08)]" : ""
    }`}>
      <nav className={`container mx-auto px-4 sm:px-6 transition-all duration-300 ${
        isScrolled ? "py-3" : "py-4"
      }`}>
        <div className="flex items-center justify-between gap-8">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
            <img src={logoImage} alt="Tarcad Energy Services" className="h-10 w-auto" />
            {/* Mobile/Tablet brand name - shows below 1024px */}
            <span className="lg:hidden text-base sm:text-lg font-medium text-white whitespace-nowrap transition-opacity group-hover:opacity-80">
              Tarcad Energy Services
            </span>
            {/* Desktop brand name - shows on xl screens */}
            <span className="hidden xl:block text-lg font-bold text-foreground whitespace-nowrap">
              Tarcad Energy Services
            </span>
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex items-center justify-center flex-1 gap-1">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors relative whitespace-nowrap ${
                  location.pathname === item.path
                    ? "text-highvis-yellow after:absolute after:bottom-1 after:left-3 after:right-3 after:h-0.5 after:bg-highvis-yellow"
                    : "text-foreground hover:text-highvis-yellow"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <Link to="/contact">
              <Button className="btn-hero">Request a Quote</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-foreground hover:text-accent"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden mt-4 pb-4 space-y-2 animate-fade-in">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  location.pathname === item.path
                    ? "text-accent bg-accent/10"
                    : "text-foreground hover:text-accent hover:bg-accent/5"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setIsOpen(false)}>
              <Button className="btn-hero w-full mt-4">Request a Quote</Button>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
