import * as React from "react";
import { cn } from "../../lib/utils";
import { Check, Circle } from "lucide-react";

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
  status: "completed" | "current" | "upcoming";
  icon?: React.ReactNode;
}

export interface StatusTimelineProps {
  items: TimelineItem[];
  className?: string;
}

const StatusTimeline = React.forwardRef<HTMLDivElement, StatusTimelineProps>(
  ({ items, className }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-4", className)}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isCompleted = item.status === "completed";
          const isCurrent = item.status === "current";

          return (
            <div key={item.id} className="relative flex gap-4">
              {/* Timeline Line */}
              {!isLast && (
                <div
                  className={cn(
                    "absolute left-5 top-11 bottom-0 w-0.5 -translate-x-1/2",
                    isCompleted ? "bg-primary" : "bg-border"
                  )}
                />
              )}

              {/* Icon */}
              <div
                className={cn(
                  "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200",
                  isCompleted &&
                    "bg-primary text-primary-foreground shadow-md",
                  isCurrent &&
                    "bg-primary/10 text-primary ring-2 ring-primary ring-offset-2",
                  item.status === "upcoming" &&
                    "bg-muted text-muted-foreground"
                )}
              >
                {item.icon ? (
                  item.icon
                ) : isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <Circle className="h-3 w-3" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <div className="flex items-center justify-between gap-2">
                  <h4
                    className={cn(
                      "font-semibold",
                      (isCompleted || isCurrent)
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.title}
                  </h4>
                  {item.timestamp && (
                    <span className="text-sm text-muted-foreground whitespace-nowrap">
                      {item.timestamp}
                    </span>
                  )}
                </div>
                {item.description && (
                  <p
                    className={cn(
                      "mt-1 text-sm",
                      (isCompleted || isCurrent)
                        ? "text-muted-foreground"
                        : "text-muted-foreground/60"
                    )}
                  >
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);

StatusTimeline.displayName = "StatusTimeline";

export { StatusTimeline };
export type { TimelineItem };
