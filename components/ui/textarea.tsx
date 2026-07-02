import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "focus-ring min-h-32 w-full rounded-lg border border-white/10 bg-white/7 px-3 py-3 text-sm text-white placeholder:text-zinc-500",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
