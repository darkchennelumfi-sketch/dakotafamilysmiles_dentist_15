import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "flex h-12 w-full rounded-xl border border-ink/15 bg-paper/70 px-4 text-sm text-ink shadow-[inset_0_1px_1px_rgba(13,33,29,0.03)] transition-colors placeholder:text-ink/65 hover:border-ink/25 focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/15 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-28 w-full rounded-xl border border-ink/15 bg-paper/70 px-4 py-3 text-sm text-ink transition-colors placeholder:text-ink/65 hover:border-ink/25 focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/15 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

export { Input, Textarea };
