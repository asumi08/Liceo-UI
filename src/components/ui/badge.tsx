import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-gold-500 text-ink-950",
        crimson: "border-transparent bg-crimson-600 text-bone-100",
        outline: "border-bone-100/15 bg-ink-950/70 text-bone-100/80",
        gold: "border-gold-500/35 bg-gold-500/10 text-gold-400",
        muted: "border-bone-100/10 bg-ink-800/80 text-bone-100/65",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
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
