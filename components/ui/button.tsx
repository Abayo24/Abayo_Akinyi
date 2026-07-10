import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-signal-500 text-white hover:bg-signal-400 shadow-[0_0_0_1px_rgba(61,90,254,0.4),0_8px_30px_-8px_rgba(61,90,254,0.6)] hover:shadow-[0_0_0_1px_rgba(61,90,254,0.6),0_12px_40px_-8px_rgba(61,90,254,0.8)]",
        secondary:
          "glass glass-hover text-ink-50",
        ghost: "text-mist-200 hover:text-white hover:bg-white/5",
        outline: "border border-white/15 text-ink-50 hover:border-signal-400/60 hover:bg-signal-500/5",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4 text-xs",
        lg: "h-13 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
