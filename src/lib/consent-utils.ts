// lib/consent-utils.ts
import { useConsentStore } from "@/store/consentStore";

/**
 * Utility functions for handling consent-based functionality
 */

// Track events only if analytics consent is given
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  const { consents } = useConsentStore.getState();
  
  if (consents.analytics && typeof window !== 'undefined') {
    // Google Analytics
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, properties);
    }
    
    // Microsoft Clarity
    if (typeof window.clarity === 'function') {
      window.clarity('event', eventName);
    }
    
    // Hotjar
    if (typeof window.hj === 'function') {
      window.hj('event', eventName);
    }
  }
};

// Track page views only if analytics consent is given
export const trackPageView = (path: string) => {
  const { consents } = useConsentStore.getState();
  
  if (consents.analytics && typeof window !== 'undefined') {
    // Google Analytics
    if (typeof window.gtag === 'function') {
      window.gtag('config', process.env.NEXT_PUBLIC_GA_ID || '', {
        page_path: path,
        page_title: document.title,
        page_location: window.location.href,
      });
    }
    
    // Microsoft Clarity
    if (typeof window.clarity === 'function') {
      window.clarity('set', 'page', path);
    }
  }
};

// Initialize marketing pixels only if consent is given
export const initializeMarketingPixels = () => {
  const { consents } = useConsentStore.getState();
  
  if (consents.marketing && typeof window !== 'undefined') {
    // Facebook Pixel
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'PageView');
    }
    
    // LinkedIn Insight
    if (typeof window.lintrk === 'function') {
      window.lintrk('track', { conversion_id: process.env.NEXT_PUBLIC_LINKEDIN_CONVERSION_ID });
    }
  }
};

// Show/hide functional widgets based on consent
export const toggleFunctionalWidgets = (show: boolean) => {
  if (typeof window !== 'undefined') {
    // Intercom
    if (typeof window.Intercom === 'function') {
      if (show) {
        window.Intercom('show');
      } else {
        window.Intercom('hide');
      }
    }
    
    // Drift
    if (typeof window.drift === 'function') {
      if (show) {
        window.drift.show();
      } else {
        window.drift.hide();
      }
    }
  }
};

// Cookie management utilities
export const getCookieValue = (name: string): string | null => {
  if (typeof document === 'undefined') return null;
  
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
};

export const setCookie = (name: string, value: string, days: number = 365) => {
  if (typeof document === 'undefined') return;
  
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;secure;samesite=strict`;
};

export const deleteCookie = (name: string) => {
  if (typeof document === 'undefined') return;
  
  document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
};

// Clear all non-necessary cookies when consent is withdrawn
export const clearNonEssentialCookies = () => {
  if (typeof document === 'undefined') return;
  
  const cookies = document.cookie.split(';');
  
  // List of essential cookies that should never be deleted
  const essentialCookies = [
    'klugsys-cookie-consent',
    'NEXT_LOCALE',
    'session',
    'csrf-token'
  ];
  
  cookies.forEach(cookie => {
    const eqPos = cookie.indexOf('=');
    const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
    
    // Only delete non-essential cookies
    if (!essentialCookies.includes(name) && !name.startsWith('__Host-') && !name.startsWith('__Secure-')) {
      deleteCookie(name);
    }
  });
  
  // Clear localStorage items (except essential ones)
  if (typeof localStorage !== 'undefined') {
    const essentialLocalStorage = ['klugsys-cookie-consent'];
    
    Object.keys(localStorage).forEach(key => {
      if (!essentialLocalStorage.includes(key)) {
        localStorage.removeItem(key);
      }
    });
  }
  
  // Clear sessionStorage (except essential ones)
  if (typeof sessionStorage !== 'undefined') {
    const essentialSessionStorage = ['navigation-state'];
    
    Object.keys(sessionStorage).forEach(key => {
      if (!essentialSessionStorage.includes(key)) {
        sessionStorage.removeItem(key);
      }
    });
  }
};

// Type definitions for external scripts
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
    clarity: (...args: any[]) => void;
    hj: (...args: any[]) => void;
    fbq: (...args: any[]) => void;
    lintrk: (...args: any[]) => void;
    Intercom: (...args: any[]) => void;
    drift: {
      show: () => void;
      hide: () => void;
      identify: (userId: string, traits?: any) => void;
      track: (event: string, properties?: any) => void;
    };
  }
}

// React hook for consent-aware component rendering
export const useConsentAwareComponent = (consentType: keyof typeof useConsentStore.getState().consents) => {
  const consents = useConsentStore(state => state.consents);
  return consents[consentType];
};

// React hook for tracking page views in components
export const usePageTracking = () => {
  const { consents } = useConsentStore();
  
  return {
    trackPageView: (path: string) => {
      if (consents.analytics) {
        trackPageView(path);
      }
    },
    trackEvent: (eventName: string, properties?: Record<string, any>) => {
      if (consents.analytics) {
        trackEvent(eventName, properties);
      }
    }
  };
};