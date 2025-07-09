// stores/consentStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

// Define the shape of the consents with all categories
interface ConsentCategories {
  necessary: boolean; // Always true, cannot be disabled
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  advertising: boolean;
}

interface ConsentState {
  consents: ConsentCategories;
  showBanner: boolean;
  showPreferences: boolean;
  hasMadeChoice: boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  acceptSelection: (selection: ConsentCategories) => void;
  reopenBanner: () => void;
  showPreferencesModal: () => void;
  hidePreferencesModal: () => void;
  initialize: () => void;
}

export const useConsentStore = create<ConsentState>()(
  persist(
    (set, get) => ({
      consents: {
        necessary: true, // Always true, cannot be disabled
        functional: false,
        analytics: false,
        marketing: false,
        advertising: false,
      },
      showBanner: true,
      showPreferences: false,
      hasMadeChoice: false,

      acceptAll: () => {
        set({
          consents: {
            necessary: true,
            functional: true,
            analytics: true,
            marketing: true,
            advertising: true,
          },
          showBanner: false,
          showPreferences: false,
          hasMadeChoice: true,
        });
      },

      rejectAll: () => {
        set({
          consents: {
            necessary: true, // Necessary cookies cannot be rejected
            functional: false,
            analytics: false,
            marketing: false,
            advertising: false,
          },
          showBanner: false,
          showPreferences: false,
          hasMadeChoice: true,
        });
      },

      acceptSelection: (selection: ConsentCategories) => {
        set({
          consents: { ...selection, necessary: true }, // Ensure necessary is always true
          showBanner: false,
          showPreferences: false,
          hasMadeChoice: true,
        });
      },

      reopenBanner: () => {
        set({
          showBanner: true,
          showPreferences: false,
        });
      },

      showPreferencesModal: () => {
        set({
          showPreferences: true,
          showBanner: false,
        });
      },

      hidePreferencesModal: () => {
        const state = get();
        set({
          showPreferences: false,
          showBanner: !state.hasMadeChoice, // Show banner again if no choice was made
        });
      },

      initialize: () => {
        // This will be called on component mount
        const state = get();
        if (!state.hasMadeChoice) {
          set({ showBanner: true });
        }
      },
    }),
    {
      name: "klugsys-cookie-consent",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        consents: state.consents,
        hasMadeChoice: state.hasMadeChoice,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          if (state.hasMadeChoice) {
            state.showBanner = false;
            state.showPreferences = false;
          } else {
            state.showBanner = true;
            state.showPreferences = false;
          }
        }
      },
    },
  ),
);

// Helper function to check if a specific consent is given
export const useHasConsent = (category: keyof ConsentCategories) => {
  const consents = useConsentStore((state) => state.consents);
  return consents[category];
};
