import * as React from "react";
import { cn } from "../../lib/utils";

export interface BottomNavigationItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  activeIcon?: React.ReactNode;
  badge?: number | string;
}

export interface BottomNavigationProps {
  items: BottomNavigationItem[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const BottomNavigation = React.forwardRef<HTMLDivElement, BottomNavigationProps>(
  ({ items, value, onChange, className }, ref) => {
    return (
      <nav
        ref={ref}
        className={cn(
          "w-full shrink-0 bg-[#F0F4F8] px-3 pt-2 pb-3",
          className
        )}
      >
        <div
          className="flex items-center justify-around h-16 p-1.5 rounded-xl bg-white border border-slate-200/80"
          style={{ boxShadow: "0 6px 24px rgba(15,23,42,0.12)" }}
        >
          {items.map((item) => {
            const isActive = value === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onChange(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex flex-1 min-w-0 flex-col items-center justify-center h-full px-1 rounded-xl transition-all duration-200",
                  "active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                )}
              >
                <div className="relative mb-0.5">
                  <span className="block h-[22px] w-[22px]">
                    {isActive && item.activeIcon ? item.activeIcon : item.icon}
                  </span>
                  {item.badge && (
                    <span className="absolute -top-1.5 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-danger px-1 text-[9px] font-bold text-white ring-2 ring-white">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span
                  className={cn(
                    "max-w-full truncate text-[10px] leading-tight transition-all duration-200",
                    isActive ? "font-bold opacity-100" : "font-semibold opacity-90"
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    );
  }
);

BottomNavigation.displayName = "BottomNavigation";

export { BottomNavigation };
