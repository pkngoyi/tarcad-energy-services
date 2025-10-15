import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@/assets/logo-color.svg";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    // Show header after intro video duration (4-6s) or immediately if not on home page
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, location.pathname === '/' ? 4500 : 0);

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, [location.pathname]);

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
    <header className={`fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border transition-all duration-1000 ${
      isScrolled ? "shadow-[0_4px_12px_rgba(255,255,255,0.08)]" : ""
    } ${isVisible ? "opacity-100" : "opacity-0"}`}>
      <nav className={`container mx-auto px-4 transition-all duration-300 ${
        isScrolled ? "py-3" : "py-4"
      }`}>
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center px-4">
            <img src={logoImage} alt="Tarcad Energy Services" className="h-8 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-[0.225rem]">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors relative ${
                  location.pathname === item.path
                    ? "text-highvis-yellow after:absolute after:bottom-1 after:left-3 after:right-3 after:h-0.5 after:bg-highvis-yellow"
                    : "text-foreground hover:text-highvis-yellow"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:block">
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
