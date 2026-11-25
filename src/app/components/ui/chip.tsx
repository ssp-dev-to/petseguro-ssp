import * as React from "react";
import { cn } from "../../lib/utils";
import { X } from "lucide-react";

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  selected?: boolean;
  onRemove?: () => void;
  leftIcon?: React.ReactNode;
  variant?: "default" | "primary" | "outlined";
}

const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
  (
    {
      className,
      selected = false,
      onRemove,
      leftIcon,
      variant = "default",
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      default: selected
        ? "bg-primary text-primary-foreground"
        : "bg-muted text-foreground hover:bg-accent",
      primary: "bg-primary text-primary-foreground",
      outlined: selected
        ? "border-2 border-primary bg-accent text-primary"
        : "border-2 border-border bg-transparent text-foreground hover:bg-accent",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center gap-2 rounded-[var(--radius-full)] px-4 py-2 text-sm font-medium transition-all duration-200",
          onClick && "cursor-pointer active:scale-95",
          variantStyles[variant],
          className
        )}
        onClick={onClick}
        {...props}
      >
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        {children}
        {onRemove && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="shrink-0 rounded-full p-0.5 hover:bg-black/10 transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    );
  }
);

Chip.displayName = "Chip";

export { Chip };
