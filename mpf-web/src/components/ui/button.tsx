"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Nike design system buttons — DESIGN-nike.md
 * Shape vocabulary: pill (rounded-lg / 30px) or icon-circular only.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-button-md transition-[transform,opacity] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-50 active:opacity-50",
  {
    variants: {
      variant: {
        /** button-primary — ink pill on light surfaces */
        default: "bg-ink text-on-primary rounded-lg",
        /** button-secondary — soft-cloud pill */
        secondary: "bg-soft-cloud text-ink rounded-lg",
        /** button-outline-on-image — white pill on photography */
        "on-image": "bg-canvas text-ink rounded-lg",
        /** filter-chip default */
        chip: "bg-canvas text-ink rounded-lg border border-hairline",
        /** filter-chip-active */
        "chip-active": "bg-ink text-on-primary rounded-lg",
        ghost: "bg-transparent text-ink rounded-lg",
        link: "text-ink text-link-md h-auto rounded-none px-0",
        destructive: "bg-sale text-on-primary rounded-lg",
      },
      size: {
        /** Standard CTA — height 48px, padding 16×32 */
        default: "h-12 px-8",
        /** Compact / on-image — padding 12×24 */
        sm: "h-10 px-6 text-button-sm",
        /** Large campaign CTA label size */
        lg: "h-14 px-10 text-button-lg",
        /** button-icon-circular — 40px */
        icon: "size-10 rounded-full bg-soft-cloud text-ink p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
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
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
