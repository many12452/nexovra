import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export default function GlassCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass glass-hover rounded-3xl p-6 md:p-8 shadow-card",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
