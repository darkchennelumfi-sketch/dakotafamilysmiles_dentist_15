"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends Omit<React.ComponentProps<"input">, "type"> {
  label: React.ReactNode;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => (
    <label
      htmlFor={id}
      className={cn(
        "flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink/65",
        className,
      )}
    >
      <input
        id={id}
        ref={ref}
        type="checkbox"
        className="mt-0.5 size-4 shrink-0 cursor-pointer appearance-none rounded-[4px] border border-ink/25 bg-paper transition checked:border-clay checked:bg-clay checked:bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22%3E%3Cpath fill=%22none%22 stroke=%22%23f7f1e6%22 stroke-width=%222.2%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 d=%22M3.5 8.5l3 3 6-7%22/%3E%3C/svg%3E')] focus-visible:outline-2 focus-visible:outline-offset-2"
        {...props}
      />
      <span>{label}</span>
    </label>
  ),
);
Checkbox.displayName = "Checkbox";

export { Checkbox };
