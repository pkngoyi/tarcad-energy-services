import logoImage from "@/assets/logo.svg";
import SEO from "@/components/SEO";

const BrandGuide = () => {
  const colors = [
    { name: "Deep Energy Blue", hex: "#003B5C", hsl: "199, 100%, 18%", usage: "Primary brand color" },
    { name: "High-Vis Yellow", hex: "#FFD447", hsl: "47, 100%, 64%", usage: "Accent & CTA" },
    { name: "Graphite", hex: "#2C2C2E", hsl: "240, 2%, 18%", usage: "Secondary backgrounds" },
    { name: "White Smoke", hex: "#F5F7FA", hsl: "210, 33%, 98%", usage: "Text & light elements" }
  ];

  return (
    <div className="min-h-screen pt-24">
      <SEO 
        title="Brand Guidelines"
        description="Visual identity standards, logo usage, color palette, and typography guidelines for Tarcad Energy Services brand."
        keywords="Tarcad brand, brand guidelines, visual identity, logo usage, color palette, typography"
      />
      {/* Hero */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-up">
            Brand Guidelines
          </h1>
          <p className="text-xl text-muted-foreground text-center max-w-4xl mx-auto animate-fade-in">
            Visual identity standards for Tarcad Energy Services
          </p>
        </div>
      </section>

      {/* Logo */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">Logo Usage</h2>
          <div className="max-w-4xl mx-auto">
            <div className="card-industrial p-12 text-center mb-8">
              <img src={logoImage} alt="Tarcad Energy Services" className="h-32 w-auto mx-auto mb-6" />
              <p className="text-muted-foreground">
                The Tarcad logo features a hexagonal mark with a stylized drill spiral, 
                representing precision, technology, and energy.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-industrial p-6">
                <h3 className="font-heading text-xl font-bold mb-3 text-accent">Do</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Maintain clear space around the logo</li>
                  <li>• Use approved color versions</li>
                  <li>• Scale proportionally</li>
                  <li>• Place on appropriate backgrounds</li>
                </ul>
              </div>
              <div className="card-industrial p-6">
                <h3 className="font-heading text-xl font-bold mb-3 text-destructive">Don't</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Distort or stretch the logo</li>
                  <li>• Change logo colors</li>
                  <li>• Add effects or shadows</li>
                  <li>• Place on busy backgrounds</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Color Palette */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">Color Palette</h2>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {colors.map((color, index) => (
                <div key={index} className="card-industrial overflow-hidden">
                  <div
                    className="h-40 w-full"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold mb-2">{color.name}</h3>
                    <p className="text-sm text-muted-foreground mb-1">HEX: {color.hex}</p>
                    <p className="text-sm text-muted-foreground mb-3">HSL: {color.hsl}</p>
                    <p className="text-xs text-accent">{color.usage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">Typography</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="card-industrial p-8">
              <h3 className="font-heading text-3xl font-bold mb-4">
                Inter — Headings
              </h3>
              <p className="text-muted-foreground mb-4">
                Used for all headlines, titles, and display text. Available in weights: 
                Regular (400), SemiBold (600), Bold (700), ExtraBold (800)
              </p>
              <div className="space-y-2">
                <p className="font-heading text-4xl">The Quick Brown Fox</p>
                <p className="font-heading text-2xl">The Quick Brown Fox</p>
                <p className="font-heading text-xl">The Quick Brown Fox</p>
              </div>
            </div>

            <div className="card-industrial p-8">
              <h3 className="font-heading text-3xl font-bold mb-4">
                Roboto — Body Text
              </h3>
              <p className="text-muted-foreground mb-4">
                Used for all body copy, descriptions, and UI elements. Available in weights: 
                Light (300), Regular (400), Medium (500), Bold (700)
              </p>
              <div className="space-y-2">
                <p className="text-lg">The quick brown fox jumps over the lazy dog</p>
                <p className="text-base">The quick brown fox jumps over the lazy dog</p>
                <p className="text-sm">The quick brown fox jumps over the lazy dog</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl font-bold text-center mb-12">Design Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="card-industrial p-6">
              <h3 className="font-heading text-xl font-bold mb-3 text-accent">Industrial</h3>
              <p className="text-muted-foreground text-sm">
                Strong, technical aesthetic reflecting the power and precision of drilling operations.
              </p>
            </div>
            <div className="card-industrial p-6">
              <h3 className="font-heading text-xl font-bold mb-3 text-accent">Professional</h3>
              <p className="text-muted-foreground text-sm">
                Clean layouts, clear hierarchy, and trustworthy presentation suitable for enterprise clients.
              </p>
            </div>
            <div className="card-industrial p-6">
              <h3 className="font-heading text-xl font-bold mb-3 text-accent">Modern</h3>
              <p className="text-muted-foreground text-sm">
                Contemporary design elements and subtle animations that convey innovation and technology.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BrandGuide;
