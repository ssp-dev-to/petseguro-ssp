import * as React from "react";
import { cn } from "../../lib/utils";

export interface FabProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "default" | "large";
  extended?: boolean;
  icon?: React.ReactNode;
}

const Fab = React.forwardRef<HTMLButtonElement, FabProps>(
  (
    {
      className,
      size = "default",
      extended = false,
      icon,
      children,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      default: extended ? "h-12 px-6" : "h-14 w-14",
      large: extended ? "h-14 px-8" : "h-16 w-16",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-3 rounded-[var(--radius-xl)] bg-primary text-primary-foreground shadow-lg transition-all duration-200",
          "hover:shadow-xl hover:scale-105 active:scale-95",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:pointer-events-none disabled:opacity-50",
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
      </button>
    );
  }
);

Fab.displayName = "Fab";

export { Fab };
