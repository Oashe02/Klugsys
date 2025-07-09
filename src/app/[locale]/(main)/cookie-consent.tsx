"use client";

import { AnimatedNavItem } from "@/components/animated-nav-item";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { LangType } from "@/types/lang";
import {
  X,
  Settings,
  Shield,
  BarChart3,
  Target,
  Megaphone,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect, useRef } from "react";
import { useConsentStore } from "@/store/consentStore";

export default function CookieConsent() {
  const {
    showBanner,
    showPreferences,
    hasMadeChoice,
    consents,
    acceptAll,
    rejectAll,
    acceptSelection,
    reopenBanner,
    showPreferencesModal,
    hidePreferencesModal,
    initialize,
  } = useConsentStore();

  const [localConsents, setLocalConsents] = useState(consents);
  const t = useTranslations();
  const data: LangType["CookieConsent"] = t.raw("CookieConsent");

  // Refs for accessibility
  const bannerRef = useRef<HTMLDivElement>(null);
  const preferencesRef = useRef<HTMLDivElement>(null);
  const firstFocusableRef = useRef<HTMLButtonElement>(null);
  const lastFocusableRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Initialize store on mount
  useEffect(() => {
    initialize();
  }, [initialize]);

  // Sync local state with global state
  useEffect(() => {
    setLocalConsents(consents);
  }, [consents]);

  // Focus management
  useEffect(() => {
    if (showBanner || showPreferences) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      setTimeout(() => {
        if (showBanner) {
          bannerRef.current?.focus();
        } else if (showPreferences) {
          preferencesRef.current?.focus();
        }
      }, 100);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
    }
  }, [showBanner, showPreferences]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      if (showPreferences) {
        hidePreferencesModal();
      } else if (showBanner) {
        handleRejectAll();
      }
      return;
    }

    if (e.key === "Tab") {
      if (!e.shiftKey && document.activeElement === lastFocusableRef.current) {
        e.preventDefault();
        firstFocusableRef.current?.focus();
      } else if (
        e.shiftKey &&
        document.activeElement === firstFocusableRef.current
      ) {
        e.preventDefault();
        lastFocusableRef.current?.focus();
      }
    }
  };

  const handleAcceptAll = () => {
    acceptAll();
  };

  const handleRejectAll = () => {
    rejectAll();
  };

  const handleSavePreferences = () => {
    acceptSelection(localConsents);
  };

  const handleToggleConsent = (
    category: keyof typeof localConsents,
    checked: boolean,
  ) => {
    if (category === "necessary") return; // Cannot toggle necessary cookies

    setLocalConsents((prev) => ({
      ...prev,
      [category]: checked,
    }));
  };

  const pathname = usePathname();
  const isHomepage = pathname.split("/").filter(Boolean).length === 1;

  const cookieCategories = [
    {
      key: "necessary" as const,
      icon: Shield,
      title: t("CookieConsent.necessary.title") || "Necessary",
      description:
        t("CookieConsent.necessary.description") ||
        "Necessary cookies are required to enable the basic features of this site, such as providing secure log-in or adjusting your consent preferences. These cookies do not store any personally identifiable data.",
      required: true,
    },
    {
      key: "functional" as const,
      icon: Settings,
      title: t("CookieConsent.functional.title") || "Functional",
      description:
        t("CookieConsent.functional.description") ||
        "Functional cookies help perform certain functionalities like sharing the content of the website on social media platforms, collecting feedback, and other third-party features.",
    },
    {
      key: "analytics" as const,
      icon: BarChart3,
      title: t("CookieConsent.analytics.title") || "Analytics",
      description:
        t("CookieConsent.analytics.description") ||
        "Analytical cookies are used to understand how visitors interact with the website. These cookies help provide information on metrics such as the number of visitors, bounce rate, traffic source, etc.",
    },
    {
      key: "marketing" as const,
      icon: Target,
      title: t("CookieConsent.marketing.title") || "Marketing",
      description:
        t("CookieConsent.marketing.description") ||
        "Marketing cookies are used to track visitors across websites. The intention is to display ads that are relevant and engaging for the individual user and thereby more valuable for publishers and third party advertisers.",
    },
    {
      key: "advertising" as const,
      icon: Megaphone,
      title: t("CookieConsent.advertising.title") || "Advertising",
      description:
        t("CookieConsent.advertising.description") ||
        "Advertising cookies are used to provide visitors with relevant ads and marketing campaigns. These cookies track visitors across websites and collect information to provide customized ads.",
    },
  ];

  return (
    <>
      {/* Manage Cookies Button */}
      {hasMadeChoice && (
        <div className="fixed bottom-4 left-4 z-40">
          <Button
            variant="outline"
            size="sm"
            onClick={reopenBanner}
            className="border-border/50 bg-background/80 backdrop-blur-sm hover:bg-muted/50"
            aria-label={
              t("CookieConsent.manageButton") || "Manage Cookie Preferences"
            }
          >
            <Settings className="mr-2 h-4 w-4" />
            {t("CookieConsent.manageButton") || "Cookie Settings"}
          </Button>
        </div>
      )}

      {/* Cookie Banner */}
      <AnimatePresence>
        {showBanner && (
          <motion.div
            ref={bannerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-banner-title"
            aria-describedby="cookie-banner-description"
            tabIndex={-1}
            onKeyDown={handleKeyDown}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={cn(
              "fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl",
              isHomepage && "sm:left-24",
            )}
          >
            <div className="relative overflow-hidden rounded-xl border border-border/50 bg-card/95 shadow-2xl backdrop-blur-xl">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />

              <div className="relative p-4 sm:p-6">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2
                      id="cookie-banner-title"
                      className="mb-2 text-base font-semibold text-foreground"
                    >
                      {t("CookieConsent.title") ||
                        "We use cookies and other tracking technologies"}
                    </h2>

                    <p
                      id="cookie-banner-description"
                      className="mb-4 text-sm text-muted-foreground"
                    >
                      {data.content ||
                        "Our site enables script that is able to read, store, and write information on your browser and device. We use this information for various purposes - to deliver content, maintain security, enable user choice, improve our sites, and for marketing purposes."}{" "}
                      <AnimatedNavItem
                        href="/privacy-policy"
                        title={data.link || "Privacy Policy"}
                        className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                        aria-label={`${data.link || "Privacy Policy"} - opens in new tab`}
                      />
                    </p>

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-col gap-2 sm:flex-row sm:gap-3">
                        <Button
                          ref={firstFocusableRef}
                          variant="outline"
                          size="sm"
                          onClick={handleRejectAll}
                          className="border-border/50 bg-background/50 hover:bg-muted/50"
                          aria-label={
                            t("CookieConsent.rejectAll") ||
                            "Accept only necessary cookies"
                          }
                        >
                          {t("CookieConsent.rejectAll") ||
                            "Accept only necessary"}
                        </Button>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={showPreferencesModal}
                          className="border-border/50 bg-background/50 hover:bg-muted/50"
                          aria-label={
                            t("CookieConsent.customize") ||
                            "Customize cookie preferences"
                          }
                        >
                          {t("CookieConsent.customize") || "Customize"}
                        </Button>
                      </div>

                      <Button
                        ref={lastFocusableRef}
                        size="sm"
                        onClick={handleAcceptAll}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                        aria-label={
                          t("CookieConsent.acceptAll") || "Accept all cookies"
                        }
                      >
                        {t("CookieConsent.acceptAll") || "Accept All"}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preferences Modal */}
      <AnimatePresence>
        {showPreferences && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={hidePreferencesModal}
          >
            <motion.div
              ref={preferencesRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="preferences-title"
              tabIndex={-1}
              onKeyDown={handleKeyDown}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="max-h-[90vh] w-full max-w-2xl rounded-xl border border-border bg-card shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5" />

                <div className="relative p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <h2
                      id="preferences-title"
                      className="text-xl font-semibold text-foreground"
                    >
                      {t("CookieConsent.preferencesTitle") ||
                        "Customize Consent Preferences"}
                    </h2>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={hidePreferencesModal}
                      aria-label={
                        t("CookieConsent.close") || "Close preferences"
                      }
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>

                  <p className="mb-6 text-sm text-muted-foreground">
                    {t("CookieConsent.preferencesDescription") ||
                      "We use cookies to help you navigate efficiently and perform certain functions. You will find detailed information about all cookies under each consent category below."}
                  </p>

                  <div className="max-h-[50vh] space-y-4 overflow-y-auto pr-2">
                    {cookieCategories.map((category) => {
                      const Icon = category.icon;
                      const isChecked = localConsents[category.key];
                      const isDisabled = category.required;

                      return (
                        <div
                          key={category.key}
                          className="rounded-lg border border-border/50 bg-card/50 p-4 transition-all duration-200 hover:border-border/80"
                        >
                          <div className="mb-3 flex items-start justify-between gap-4">
                            <div className="flex min-w-0 flex-1 items-start gap-3">
                              <div className="mt-0.5 flex-shrink-0">
                                <Icon className="h-5 w-5 text-primary" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <h3 className="mb-1 font-medium text-foreground">
                                  {category.title}
                                </h3>
                                {category.required && (
                                  <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                                    {t("CookieConsent.alwaysActive") ||
                                      "Always Active"}
                                  </span>
                                )}
                              </div>
                            </div>

                            <Toggle
                              id={`cookie-${category.key}`}
                              checked={isChecked}
                              onChange={(checked) =>
                                handleToggleConsent(category.key, checked)
                              }
                              disabled={isDisabled}
                              label={`Toggle ${category.title} cookies`}
                            />
                          </div>

                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {category.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-border/50 pt-4 sm:flex-row sm:justify-end">
                    <Button
                      variant="outline"
                      onClick={handleRejectAll}
                      className="sm:order-1"
                      aria-label={
                        t("CookieConsent.rejectAll") ||
                        "Reject all non-necessary cookies"
                      }
                    >
                      {t("CookieConsent.rejectAll") || "Reject All"}
                    </Button>

                    <Button
                      ref={firstFocusableRef}
                      variant="outline"
                      onClick={handleSavePreferences}
                      className="sm:order-2"
                      aria-label={
                        t("CookieConsent.savePreferences") ||
                        "Save my preferences"
                      }
                    >
                      {t("CookieConsent.savePreferences") ||
                        "Save My Preferences"}
                    </Button>

                    <Button
                      ref={lastFocusableRef}
                      onClick={handleAcceptAll}
                      className="sm:order-3"
                      aria-label={
                        t("CookieConsent.acceptAll") || "Accept all cookies"
                      }
                    >
                      {t("CookieConsent.acceptAll") || "Accept All"}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
