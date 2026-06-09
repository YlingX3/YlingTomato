"use client";

import { CheckCircle2, X } from "lucide-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export type ToastMessage = {
  id: string;
  title: string;
  description: string;
};

type ToastProps = {
  message: ToastMessage | null;
  dismissLabel: string;
  onDismiss: () => void;
};

export function Toast({ dismissLabel, message, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!message) {
      return;
    }

    const timeoutId = window.setTimeout(onDismiss, 4200);

    return () => window.clearTimeout(timeoutId);
  }, [message, onDismiss]);

  if (!message) {
    return null;
  }

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-sm items-start gap-3 rounded-lg border bg-card/95 p-4 text-card-foreground shadow-ambient backdrop-blur-xl"
      role="status"
    >
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{message.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {message.description}
        </p>
      </div>
      <Button
        aria-label={dismissLabel}
        onClick={onDismiss}
        size="icon"
        type="button"
        variant="ghost"
      >
        <X aria-hidden="true" className="h-4 w-4" />
      </Button>
    </div>
  );
}
