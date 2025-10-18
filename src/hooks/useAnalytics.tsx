import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView, initAnalytics } from '@/lib/analytics';

// Custom hook to track page views on route changes
export const usePageTracking = (title: string, description?: string, canonical?: string) => {
  const location = useLocation();

  useEffect(() => {
    const url = window.location.origin + location.pathname;
    trackPageView(url, title, description, canonical);
  }, [location.pathname, title, description, canonical]);
};

// Initialize analytics on app mount
export const useInitializeAnalytics = () => {
  useEffect(() => {
    initAnalytics();
  }, []);
};
