// components/ui/toggle.tsx
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  label?: string;
  className?: string;
}

export const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
  (
    { checked, onChange, disabled = false, id, label, className, ...props },
    ref,
  ) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!disabled) {
        onChange(e.target.checked);
      }
    };

    return (
      <div className={cn("inline-flex items-center", className)}>
        <input
          ref={ref}
          type="checkbox"
          id={id}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          className="sr-only"
          aria-label={label}
          {...props}
        />
        <label
          htmlFor={id}
          className={cn(
            // Base styles
            "relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-within:outline-none focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-background",
            // Checked state
            checked ? "bg-primary shadow-sm" : "bg-gray-200 dark:bg-gray-700",
            // Disabled state
            disabled && "cursor-not-allowed opacity-50",
            // Hover state (only when not disabled)
            !disabled && "hover:shadow-md",
          )}
        >
          <span
            className={cn(
              // Base thumb styles
              "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition-transform duration-200 ease-in-out",
              // Position based on checked state
              checked ? "translate-x-5" : "translate-x-0",
              // Ensure smooth animation
              "will-change-transform",
            )}
          />
        </label>
      </div>
    );
  },
);

Toggle.displayName = "Toggle";
