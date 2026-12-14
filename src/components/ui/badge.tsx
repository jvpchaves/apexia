import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "border-[#262C3A] bg-[#1B212C] text-[#F3F4F6]",
        emerald: "border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]",
        amber: "border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B]",
        red: "border-[#EF4444]/30 bg-[#EF4444]/10 text-[#EF4444]",
        outline: "border-[#262C3A] bg-transparent text-[#9CA3AF]",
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
