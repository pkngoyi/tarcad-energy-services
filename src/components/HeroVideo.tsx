import { useEffect, useRef, useState } from "react";
import heroImage from "@/assets/hero-poster.jpg";

interface HeroVideoProps {
  title: string;
  subtitle: string;
  showCTA?: boolean;
  onIntroComplete?: () => void;
}

const HeroVideo = ({ title, subtitle, showCTA = true, onIntroComplete }: HeroVideoProps) => {
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    if (introVideoRef.current) {
      introVideoRef.current.play().catch(() => {
        // Autoplay blocked, fallback to main video
        setIntroComplete(true);
      });
    }
  }, []);

  const handleIntroEnd = () => {
    setIntroComplete(true);
    onIntroComplete?.();
    
    // Start main video
    if (mainVideoRef.current) {
      mainVideoRef.current.play().catch(() => {});
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        {/* Logo Intro Video */}
        <video
          ref={introVideoRef}
          autoPlay
          muted
          playsInline
          onEnded={handleIntroEnd}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            introComplete ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <source src="/logo-intro.mp4" type="video/mp4" />
        </video>

        {/* Main Hero Video Loop */}
        <video
          ref={mainVideoRef}
          muted
          loop
          playsInline
          poster={heroImage}
          className={`w-full h-full object-cover motion-reduce:hidden transition-opacity duration-1000 ${
            introComplete ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ objectPosition: '50% 35%' }}
        >
          <source src="/hero.webm" type="video/webm" />
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        {/* Fallback image for prefers-reduced-motion */}
        <img
          src={heroImage}
          alt="Aerial view of modern drilling rig at sunrise with advanced automation technology"
          className="w-full h-full object-cover hidden motion-reduce:block"
          style={{ objectPosition: '50% 35%' }}
        />

        {/* Dark overlay gradient */}
        <div 
          className="absolute inset-0" 
          style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.50) 0%, rgba(0,0,0,0.60) 50%, rgba(0,0,0,0.80) 100%)',
            transition: 'opacity 0.3s ease'
          }}
        ></div>
      </div>

      {/* Content */}
      <div className={`relative z-10 container mx-auto px-4 text-center transition-opacity duration-1000 ${
        introComplete ? 'opacity-100' : 'opacity-0'
      }`}>
        <h1 
          className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in-up"
          style={{ textShadow: '1px 2px 4px rgba(0,0,0,0.35)' }}
        >
          {title}
        </h1>
        <p 
          className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-8 animate-fade-in"
          style={{ textShadow: '1px 2px 3px rgba(0,0,0,0.35)' }}
        >
          {subtitle}
        </p>
        {showCTA && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <a href="/services">
              <button className="btn-hero px-8 py-4 text-lg font-semibold rounded-lg">
                Our Services
              </button>
            </a>
            <a href="/technology">
              <button className="btn-secondary px-8 py-4 text-lg font-semibold rounded-lg">
                Our Innovation
              </button>
            </a>
          </div>
        )}
      </div>

      {/* Scroll Indicator */}
      <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce transition-opacity duration-1000 ${
        introComplete ? 'opacity-100' : 'opacity-0'
      }`}>
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-accent rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroVideo;
