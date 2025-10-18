// Google Analytics 4 Event Tracking Utilities
// Measurement ID: G-H6P47DQHJE

// Extend Window interface for gtag
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// Initialize dataLayer if not exists
if (typeof window !== 'undefined' && !window.dataLayer) {
  window.dataLayer = [];
}

// Helper function to safely call gtag
const gtag = (...args: any[]) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag(...args);
  }
};

// Track page views with enhanced metadata
export const trackPageView = (
  url: string,
  title: string,
  description?: string,
  canonical?: string
) => {
  gtag('event', 'page_view', {
    page_title: title,
    page_location: url,
    page_path: window.location.pathname,
    page_description: description,
    canonical_url: canonical,
  });

  // Push to dataLayer for additional tracking
  window.dataLayer.push({
    event: 'page_view',
    page: {
      title,
      url,
      path: window.location.pathname,
      description,
      canonical,
    },
  });
};

// Track outbound link clicks
export const trackOutboundLink = (url: string, label?: string) => {
  gtag('event', 'click', {
    event_category: 'outbound',
    event_label: label || url,
    link_url: url,
    link_domain: new URL(url).hostname,
  });

  window.dataLayer.push({
    event: 'outbound_click',
    link_url: url,
    link_label: label,
  });
};

// Track scroll depth
export const trackScrollDepth = (percentage: number) => {
  gtag('event', 'scroll', {
    event_category: 'engagement',
    event_label: `${percentage}%`,
    value: percentage,
  });

  window.dataLayer.push({
    event: 'scroll_depth',
    scroll_percentage: percentage,
  });
};

// Track file downloads
export const trackFileDownload = (fileName: string, fileType: string) => {
  gtag('event', 'file_download', {
    event_category: 'downloads',
    event_label: fileName,
    file_name: fileName,
    file_extension: fileType,
  });

  window.dataLayer.push({
    event: 'file_download',
    file_name: fileName,
    file_type: fileType,
  });
};

// Track form submissions
export const trackFormSubmission = (
  formName: string,
  formId?: string,
  success: boolean = true
) => {
  gtag('event', 'form_submit', {
    event_category: 'forms',
    event_label: formName,
    form_id: formId,
    form_name: formName,
    success: success ? 'yes' : 'no',
  });

  window.dataLayer.push({
    event: 'form_submission',
    form_name: formName,
    form_id: formId,
    success,
  });
};

// Track video engagement (for hero video)
export const trackVideoEvent = (
  action: 'play' | 'pause' | 'complete',
  videoName: string
) => {
  gtag('event', action, {
    event_category: 'video',
    event_label: videoName,
    video_name: videoName,
  });

  window.dataLayer.push({
    event: `video_${action}`,
    video_name: videoName,
  });
};

// Track CTA button clicks
export const trackCTAClick = (
  ctaName: string,
  ctaLocation: string,
  ctaDestination: string
) => {
  gtag('event', 'cta_click', {
    event_category: 'engagement',
    event_label: ctaName,
    cta_name: ctaName,
    cta_location: ctaLocation,
    cta_destination: ctaDestination,
  });

  window.dataLayer.push({
    event: 'cta_click',
    cta_name: ctaName,
    cta_location: ctaLocation,
    cta_destination: ctaDestination,
  });
};

// Track search queries (if search is added)
export const trackSearch = (searchTerm: string, resultsCount?: number) => {
  gtag('event', 'search', {
    search_term: searchTerm,
    results_count: resultsCount,
  });

  window.dataLayer.push({
    event: 'site_search',
    search_term: searchTerm,
    results_count: resultsCount,
  });
};

// Initialize automatic scroll tracking
export const initScrollTracking = () => {
  const scrollMilestones = [25, 50, 75, 100];
  const trackedMilestones = new Set<number>();

  const handleScroll = () => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPosition = window.scrollY;
    const scrollPercentage = Math.round((scrollPosition / scrollHeight) * 100);

    scrollMilestones.forEach((milestone) => {
      if (scrollPercentage >= milestone && !trackedMilestones.has(milestone)) {
        trackedMilestones.add(milestone);
        trackScrollDepth(milestone);
      }
    });
  };

  // Throttle scroll events
  let scrollTimeout: NodeJS.Timeout;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(handleScroll, 100);
  });
};

// Initialize automatic outbound link tracking
export const initOutboundLinkTracking = () => {
  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest('a');
    if (!target) return;

    const href = target.getAttribute('href');
    if (!href) return;

    // Check if it's an outbound link
    if (
      href.startsWith('http') &&
      !href.includes(window.location.hostname) &&
      !href.startsWith('mailto:') &&
      !href.startsWith('tel:')
    ) {
      trackOutboundLink(href, target.textContent || undefined);
    }
  });
};

// Initialize automatic file download tracking
export const initFileDownloadTracking = () => {
  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest('a');
    if (!target) return;

    const href = target.getAttribute('href');
    if (!href) return;

    // Check if it's a file download
    const fileExtensions = ['.pdf', '.docx', '.xlsx', '.pptx', '.zip', '.csv', '.txt'];
    const isFileDownload = fileExtensions.some((ext) => href.toLowerCase().endsWith(ext));

    if (isFileDownload) {
      const fileName = href.split('/').pop() || href;
      const fileType = fileName.split('.').pop()?.toUpperCase() || 'unknown';
      trackFileDownload(fileName, fileType);
    }
  });
};

// Initialize all automatic tracking
export const initAnalytics = () => {
  if (typeof window === 'undefined') return;

  // Wait for GA to load
  const checkGA = setInterval(() => {
    if (window.gtag) {
      clearInterval(checkGA);
      console.log('[GA4] Analytics initialized - Measurement ID: G-H6P47DQHJE');

      // Initialize automatic event tracking
      initScrollTracking();
      initOutboundLinkTracking();
      initFileDownloadTracking();

      // Log dataLayer status
      console.log('[GA4] DataLayer ready:', window.dataLayer.length, 'events');
    }
  }, 100);

  // Stop checking after 10 seconds
  setTimeout(() => clearInterval(checkGA), 10000);
};

// Validate GA4 configuration
export const validateGA4Setup = () => {
  if (typeof window === 'undefined') return false;

  const checks = {
    gtagExists: typeof window.gtag === 'function',
    dataLayerExists: Array.isArray(window.dataLayer),
    measurementId: 'G-H6P47DQHJE',
    scriptsLoaded: !!document.querySelector('script[src*="googletagmanager.com/gtag/js"]'),
  };

  console.log('[GA4] Configuration Validation:', checks);

  return checks.gtagExists && checks.dataLayerExists && checks.scriptsLoaded;
};
