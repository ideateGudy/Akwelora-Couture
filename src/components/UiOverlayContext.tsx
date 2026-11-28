"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

interface UiOverlayContextValue {
  isOverlayOpen: boolean;
  setOverlayOpen: (id: string, open: boolean) => void;
}

const UiOverlayContext = createContext<UiOverlayContextValue>({
  isOverlayOpen: false,
  setOverlayOpen: () => {},
});

export function UiOverlayProvider({ children }: { children: React.ReactNode }) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const setOverlayOpen = useCallback((id: string, open: boolean) => {
    setOpenIds((prev) => {
      if (Boolean(prev[id]) === open) return prev;
      const next = { ...prev };
      if (open) {
        next[id] = true;
      } else {
        delete next[id];
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      isOverlayOpen: Object.keys(openIds).length > 0,
      setOverlayOpen,
    }),
    [openIds, setOverlayOpen],
  );

  return (
    <UiOverlayContext.Provider value={value}>
      {children}
    </UiOverlayContext.Provider>
  );
}

export function useUiOverlay() {
  return useContext(UiOverlayContext);
}
