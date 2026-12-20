import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-medium tracking-[0.01em] transition-[color,background-color,border-color,transform,box-shadow] duration-200 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-clay text-cream shadow-[0_10px_28px_-16px_rgba(191,91,54,0.9)] hover:bg-clay-deep hover:-translate-y-0.5",
        pine: "bg-pine text-cream hover:bg-pine-soft hover:-translate-y-0.5",
        outline:
          "border border-ink/25 bg-transparent text-ink hover:border-ink/60 hover:bg-ink/[0.035]",
        outlineLight:
          "border border-cream/30 bg-cream/[0.04] text-cream hover:border-cream/60 hover:bg-cream/10",
        cream: "bg-cream text-ink hover:bg-paper hover:-translate-y-0.5",
        ghost: "text-ink hover:bg-ink/[0.06]",
        link: "rounded-none p-0 text-clay underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        default: "h-11 px-5 text-sm",
        lg: "h-13 px-7 text-sm md:h-14 md:px-8 md:text-[0.95rem]",
        icon: "size-10",
        none: "h-auto p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
