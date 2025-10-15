import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-hero">
      <SEO 
        title="404 - Page Not Found"
        description="The page you're looking for doesn't exist or has been moved. Return to Tarcad Energy Services homepage."
      />
      <div className="text-center px-4">
        <h1 className="mb-4 text-6xl md:text-8xl font-heading font-bold gradient-text">404</h1>
        <p className="mb-4 text-2xl md:text-3xl font-heading font-bold">Page Not Found</p>
        <p className="mb-8 text-lg text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <button className="btn-hero px-8 py-4 text-lg font-semibold rounded-lg">
            Return to Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
