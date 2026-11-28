export type ConsentCategory = "essential" | "analytics";

export interface ConsentState {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

const STORAGE_KEY = "akwelora-consent";

export function getConsentState(): ConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (typeof parsed.analytics !== "boolean") return null;
    return {
      essential: true,
      analytics: parsed.analytics,
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveConsentState(analytics: boolean): ConsentState {
  const state: ConsentState = {
    essential: true,
    analytics,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }
  return state;
}

export function hasConsent(category: ConsentCategory): boolean {
  if (category === "essential") return true;
  const state = getConsentState();
  return Boolean(state?.analytics);
}
