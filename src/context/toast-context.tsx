import { ReactNode, createContext, useContext, useMemo, useRef, useState } from "react";

import { ToastVariant } from "@/types/app";

type ToastPayload = {
  id: number;
  title: string;
  message: string;
  variant: ToastVariant;
};

type ToastContextValue = {
  toast: ToastPayload | null;
  showToast: (variant: ToastVariant, title: string, message: string) => void;
  hideToast: () => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastPayload | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const value = useMemo<ToastContextValue>(
    () => ({
      toast,
      showToast(variant, title, message) {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        setToast({
          id: Date.now(),
          variant,
          title,
          message,
        });

        timeoutRef.current = setTimeout(() => {
          setToast(null);
        }, 3200);
      },
      hideToast() {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        setToast(null);
      },
    }),
    [toast]
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
}
