import * as React from "react";
import { cn } from "../../lib/utils";

export interface TopAppBarProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  leftAction?: React.ReactNode;
  rightActions?: React.ReactNode[];
  variant?: "default" | "elevated";
}

const TopAppBar = React.forwardRef<HTMLDivElement, TopAppBarProps>(
  (
    {
      className,
      title,
      leftAction,
      rightActions,
      variant = "default",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <header
        ref={ref}
        className={cn(
          "sticky top-0 z-[var(--z-sticky)] flex h-16 items-center gap-4 bg-card px-4 transition-all duration-200",
          variant === "elevated" && "border-b border-border shadow-sm",
          className
        )}
        {...props}
      >
        {leftAction && <div className="flex-shrink-0">{leftAction}</div>}
        {title && (
          <h1 className="flex-1 text-xl font-semibold truncate">{title}</h1>
        )}
        {children && <div className="flex-1">{children}</div>}
        {rightActions && rightActions.length > 0 && (
          <div className="flex items-center gap-2">
            {rightActions.map((action, index) => (
              <div key={index} className="flex-shrink-0">
                {action}
              </div>
            ))}
          </div>
        )}
      </header>
    );
  }
);

TopAppBar.displayName = "TopAppBar";

export { TopAppBar };
