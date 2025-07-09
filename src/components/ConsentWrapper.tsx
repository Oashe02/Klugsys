// components/ConsentWrapper.tsx
"use client";

import { useConsentStore } from "@/store/consentStore";
import { useEffect, ReactNode } from "react";
import { toggleFunctionalWidgets, clearNonEssentialCookies } from "@/lib/consent-utils";

interface ConsentWrapperProps {
  children: ReactNode;
  requiredConsent: keyof typeof useConsentStore.getState().consents;
  fallback?: ReactNode;
}

/**
 * Wrapper component that only renders children if specific consent is given
 */
export const ConsentWrapper = ({ 
  children, 
  requiredConsent, 
  fallback = null 
}: ConsentWrapperProps) => {
  const consents = useConsentStore(state => state.consents);
  const hasConsent = consents[requiredConsent];

  return <>{hasConsent ? children : fallback}</>;
};

/**
 * Hook to handle consent changes and cleanup
 */
export const useConsentEffects = () => {
  const { consents, hasMadeChoice } = useConsentStore();

  useEffect(() => {
    if (hasMadeChoice) {
      // Handle functional widgets
      toggleFunctionalWidgets(consents.functional);

      // Clear cookies if consent is withdrawn
      if (!consents.analytics && !consents.marketing && !consents.advertising) {
        clearNonEssentialCookies();
      }
    }
  }, [consents, hasMadeChoice]);
};

// Components for different consent types
export const AnalyticsWrapper = ({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) => (
  <ConsentWrapper requiredConsent="analytics" fallback={fallback}>
    {children}
  </ConsentWrapper>
);

export const MarketingWrapper = ({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) => (
  <ConsentWrapper requiredConsent="marketing" fallback={fallback}>
    {children}
  </ConsentWrapper>
);

export const FunctionalWrapper = ({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) => (
  <ConsentWrapper requiredConsent="functional" fallback={fallback}>
    {children}
  </ConsentWrapper>
);

export const AdvertisingWrapper = ({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) => (
  <ConsentWrapper requiredConsent="advertising" fallback={fallback}>
    {children}
  </ConsentWrapper>
);