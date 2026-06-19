import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-emerald-500/15 text-emerald-300",
        secondary:
          "border-transparent bg-white/10 text-foreground",
        outline: "border-white/15 text-muted-foreground",
        success:
          "border-transparent bg-gradient-to-r from-emerald-500 to-lime-400 text-emerald-950 shadow-glow",
        warning:
          "border-transparent bg-amber-400/20 text-amber-300",
        danger: "border-transparent bg-red-500/20 text-red-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
