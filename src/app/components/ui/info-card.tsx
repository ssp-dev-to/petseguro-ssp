import * as React from "react";
import { cn } from "../../lib/utils";
import { ChevronRight } from "lucide-react";

export interface InfoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  value?: string | number;
  badge?: React.ReactNode;
  actionable?: boolean;
  variant?: "default" | "primary" | "success" | "warning" | "danger";
}

const InfoCard = React.forwardRef<HTMLDivElement, InfoCardProps>(
  (
    {
      className,
      icon,
      title,
      description,
      value,
      badge,
      actionable = false,
      variant = "default",
      onClick,
      ...props
    },
    ref
  ) => {
    const variantStyles = {
      default: "bg-card border-border",
      primary: "bg-accent border-primary/20",
      success: "bg-ps-green-50 border-success/20",
      warning: "bg-ps-orange-50 border-warning/20",
      danger: "bg-ps-red-50 border-danger/20",
    };

    const iconVariantStyles = {
      default: "text-primary bg-accent",
      primary: "text-primary bg-primary/10",
      success: "text-success bg-success/10",
      warning: "text-warning bg-warning/10",
      danger: "text-danger bg-danger/10",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[var(--radius-xl)] border p-4 transition-all duration-200",
          actionable && "cursor-pointer hover:shadow-md active:scale-[0.98]",
          variantStyles[variant],
          className
        )}
        onClick={onClick}
        {...props}
      >
        <div className="flex items-start gap-4">
          {icon && (
            <div
              className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-lg)]",
                iconVariantStyles[variant]
              )}
            >
              {icon}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h4 className="font-semibold text-foreground">{title}</h4>
              {badge && <div className="shrink-0">{badge}</div>}
            </div>
            {description && (
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {description}
              </p>
            )}
            {value && (
              <p className="mt-2 text-2xl font-bold text-foreground">
                {value}
              </p>
            )}
          </div>
          {actionable && (
            <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
          )}
        </div>
      </div>
    );
  }
);

InfoCard.displayName = "InfoCard";

export { InfoCard };
