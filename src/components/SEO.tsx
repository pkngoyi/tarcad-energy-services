import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePageTracking } from "@/hooks/useAnalytics";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  breadcrumbs?: Array<{ name: string; url: string }>;
  faqSchema?: Array<{ question: string; answer: string }>;
}

const SEO = ({ title, description, keywords, ogImage = "/og-image.jpg", ogType = "website", breadcrumbs, faqSchema }: SEOProps) => {
  const location = useLocation();
  const canonicalUrl = `https://tarcadenergy.com${location.pathname}`;
  
  // Track page view with GA4
  usePageTracking(title, description, canonicalUrl);
  
  useEffect(() => {
    // Update title
    document.title = `${title} | Tarcad Energy Services`;

    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute("content", description);

    // Update or create meta keywords if provided
    if (keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement("meta");
        metaKeywords.setAttribute("name", "keywords");
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute("content", keywords);
    }

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute("content", `${title} | Tarcad Energy Services`);

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement("meta");
      ogDescription.setAttribute("property", "og:description");
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute("content", description);

    let ogImageTag = document.querySelector('meta[property="og:image"]');
    if (!ogImageTag) {
      ogImageTag = document.createElement("meta");
      ogImageTag.setAttribute("property", "og:image");
      document.head.appendChild(ogImageTag);
    }
    ogImageTag.setAttribute("content", `https://tarcadenergy.com${ogImage}`);

    let ogTypeTag = document.querySelector('meta[property="og:type"]');
    if (!ogTypeTag) {
      ogTypeTag = document.createElement("meta");
      ogTypeTag.setAttribute("property", "og:type");
      document.head.appendChild(ogTypeTag);
    }
    ogTypeTag.setAttribute("content", ogType);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute("content", canonicalUrl);

    // Twitter Card tags
    let twitterCard = document.querySelector('meta[name="twitter:card"]');
    if (!twitterCard) {
      twitterCard = document.createElement("meta");
      twitterCard.setAttribute("name", "twitter:card");
      document.head.appendChild(twitterCard);
    }
    twitterCard.setAttribute("content", "summary_large_image");

    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (!twitterTitle) {
      twitterTitle = document.createElement("meta");
      twitterTitle.setAttribute("name", "twitter:title");
      document.head.appendChild(twitterTitle);
    }
    twitterTitle.setAttribute("content", `${title} | Tarcad Energy Services`);

    let twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (!twitterDescription) {
      twitterDescription = document.createElement("meta");
      twitterDescription.setAttribute("name", "twitter:description");
      document.head.appendChild(twitterDescription);
    }
    twitterDescription.setAttribute("content", description);

    let twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (!twitterImage) {
      twitterImage = document.createElement("meta");
      twitterImage.setAttribute("name", "twitter:image");
      document.head.appendChild(twitterImage);
    }
    twitterImage.setAttribute("content", `https://tarcadenergy.com${ogImage}`);

    // JSON-LD Structured Data - Organization and LocalBusiness schemas
    let jsonLdScript = document.querySelector('script[type="application/ld+json"]');
    if (!jsonLdScript) {
      jsonLdScript = document.createElement("script");
      jsonLdScript.setAttribute("type", "application/ld+json");
      document.head.appendChild(jsonLdScript);
    }
    
    const structuredData: any[] = [
      // WebPage schema for Google Discover optimization
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": `${title} | Tarcad Energy Services`,
        "description": description,
        "url": canonicalUrl,
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonicalUrl
        },
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://tarcadenergy.com/#website"
        },
        "about": {
          "@type": "Organization",
          "name": "Tarcad Energy Services"
        },
        "image": {
          "@type": "ImageObject",
          "url": `https://tarcadenergy.com${ogImage}`,
          "width": 1200,
          "height": 628
        },
        "inLanguage": "en-US",
        "potentialAction": {
          "@type": "ReadAction",
          "target": [canonicalUrl]
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Tarcad Energy Services Inc.",
        "url": "https://tarcadenergy.com/",
        "logo": "https://tarcadenergy.com/og-image.jpg",
        "description": "Canadian-based drilling technology company providing contract drilling, directional drilling with MWD/LWD, managed pressure drilling and geothermal drilling capabilities.",
        "email": "info@tarcadenergy.com",
        "knowsAbout": [
          "Contract drilling",
          "Directional drilling",
          "MWD/LWD",
          "Managed pressure drilling",
          "Geothermal drilling",
          "HPHT drilling"
        ],
        "foundingDate": "2024",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "150 4th Street",
          "addressLocality": "Lethbridge",
          "addressRegion": "AB",
          "postalCode": "T1J 5G4",
          "addressCountry": "CA"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+1-587-645-1166",
          "contactType": "customer service",
          "email": "info@tarcadenergy.com",
          "areaServed": "Global",
          "availableLanguage": ["English"]
        },
        "sameAs": [
          "https://www.linkedin.com/company/tarcad"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Tarcad Energy Services",
        "image": "https://tarcadenergy.com/og-image.jpg",
        "url": "https://tarcadenergy.com",
        "telephone": "+1-587-645-1166",
        "email": "info@tarcadenergy.com",
        "priceRange": "$$$",
        "description": "Tarcad Energy Services is a Canadian-based drilling technology company providing advanced oil & gas and geothermal drilling solutions powered by automation, analytics, and HSE excellence.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "150 4th Street",
          "addressLocality": "Lethbridge",
          "addressRegion": "AB",
          "postalCode": "T1J 5G4",
          "addressCountry": "CA"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 49.6935,
          "longitude": -112.8418
        },
        "areaServed": {
          "@type": "Place",
          "name": "Canada and International"
        },
        "openingHours": "Mo-Fr 08:00-17:00",
        "sameAs": [
          "https://www.linkedin.com/company/tarcad"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Tarcad Energy Services",
        "@id": "https://tarcadenergy.com/#website",
        "url": "https://tarcadenergy.com",
        "description": "Advanced drilling services powered by automation, analytics, and HSE — delivering faster wells with lower risk. Oil & gas and geothermal.",
        "publisher": {
          "@type": "Organization",
          "@id": "https://tarcadenergy.com/#organization",
          "name": "Tarcad Energy Services",
          "logo": {
            "@type": "ImageObject",
            "url": "https://tarcadenergy.com/og-image.jpg",
            "width": 1200,
            "height": 628
          }
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://tarcadenergy.com/search?q={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        },
        "sameAs": [
          "https://www.linkedin.com/company/tarcad"
        ]
      }
    ];

    // Add breadcrumb schema if provided
    if (breadcrumbs && breadcrumbs.length > 0) {
      structuredData.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": breadcrumbs.map((crumb, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": crumb.name,
          "item": `https://tarcadenergy.com${crumb.url}`
        }))
      });
    }

    // Add FAQ schema if provided
    if (faqSchema && faqSchema.length > 0) {
      structuredData.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqSchema.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      });
    }
    
    jsonLdScript.textContent = JSON.stringify(structuredData);
  }, [title, description, keywords, ogImage, ogType, canonicalUrl, breadcrumbs, faqSchema]);

  return null;
};

export default SEO;
