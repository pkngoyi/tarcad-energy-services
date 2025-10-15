import { useEffect, useRef } from "react";
import heroImage from "@/assets/hero-poster.jpg";

interface HeroVideoProps {
  title: string;
  subtitle: string;
  showCTA?: boolean;
}

const HeroVideo = ({ title, subtitle, showCTA = true }: HeroVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay blocked, fallback to poster
      });
    }
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={heroImage}
          className="w-full h-full object-cover motion-reduce:hidden"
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
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.60) 0%, rgba(0,0,0,0.40) 50%, rgba(0,0,0,0.80) 100%)',
            transition: 'opacity 0.3s ease'
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 sm:px-8 text-center">
        <h1 
          className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-8 animate-fade-in-up"
          style={{ textShadow: '1px 2px 4px rgba(0,0,0,0.35)' }}
        >
          {title}
        </h1>
        <p 
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 animate-fade-in leading-relaxed"
          style={{ textShadow: '1px 2px 3px rgba(0,0,0,0.35)' }}
        >
          {subtitle}
        </p>
        {showCTA && (
          <div className="flex flex-col sm:flex-row gap-5 justify-center animate-fade-in max-w-lg mx-auto">
            <a href="/services" className="w-full sm:w-auto">
              <button className="btn-hero w-full sm:w-auto px-8 py-4 text-base sm:text-lg font-semibold rounded-lg">
                Our Services
              </button>
            </a>
            <a href="/technology" className="w-full sm:w-auto">
              <button className="btn-secondary w-full sm:w-auto px-8 py-4 text-base sm:text-lg font-semibold rounded-lg">
                Our Innovation
              </button>
            </a>
          </div>
        )}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-accent rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-accent rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroVideo;
