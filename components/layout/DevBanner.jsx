"use client";

import React, { useState } from "react";
import { AlertTriangle, X } from "lucide-react";

/**
 * Slim full-width top announcement banner indicating active development status.
 */
export function DevBanner() {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div
      role="region"
      aria-label="Development mode notice"
      className="w-full bg-amber-100 text-amber-950 border-b border-amber-200/90 px-4 sm:px-6 py-1.5"
    >
      <div className="max-w-[1920px] mx-auto relative flex items-center justify-center sm:justify-between gap-2">
        <div className="flex items-center justify-center sm:justify-start gap-1.5 text-center sm:text-left px-7 sm:px-0 min-w-0">
          <AlertTriangle
            className="w-3.5 h-3.5 text-amber-700 shrink-0"
            aria-hidden="true"
          />
          <p className="text-xs font-medium leading-snug">
            🚧 This app is in development mode. Most features are still under development.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          aria-label="Dismiss development notice"
          title="Dismiss"
          className="absolute right-0 top-1/2 -translate-y-1/2 sm:static sm:translate-y-0 p-1 rounded-md text-amber-900/75 hover:text-amber-950 hover:bg-amber-200/70 transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

