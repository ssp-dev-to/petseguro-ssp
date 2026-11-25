import React from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";

// ─── TYPES ──────────────────────────────────────────────────────────────────

export type Screen =
  | "splash" | "onboarding" | "login" | "register" | "forgot-password" | "permissions"
  | "home" | "map" | "requests" | "my-pets" | "profile"
  | "my-pet-form" | "my-pet-details"
  | "new-complaint" | "complaint-details" | "my-complaints"
  | "lost-animal" | "found-animal" | "register-animal" | "animal-list" | "animal-details"
  | "animal-match" | "report-sighting"
  | "support-points" | "support-map" | "support-details" | "support-favorites"
  | "vet-clinics" | "ngos" | "shelters"
  | "campaigns" | "campaign-details" | "create-campaign" | "useful-phones" | "education" | "article"
  | "edu-videos" | "edu-events" | "edu-quiz" | "edu-favorites" | "edu-category"
  | "request-detail" | "add-network"
  | "edit-profile" | "settings" | "notifications" | "help-center" | "about"
  | "complaint-success";

export interface NavProps {
  navigate: (screen: Screen, params?: Record<string, any>) => void;
  goBack: () => void;
  params?: Record<string, any>;
}

// ─── DESIGN TOKENS (runtime) ─────────────────────────────────────────────────

export const PS = {
  blue:   "#0066CC",
  blueDk: "#003D7A",
  blueLt: "#E8F0FB",
  green:  "#00A651",
  greenLt:"#DCFCE7",
  red:    "#DC2626",
  redLt:  "#FEF2F2",
  orange: "#F97316",
  orLt:   "#FFF7ED",
  purple: "#7C3AED",
  purpLt: "#F5F3FF",
  gray50: "#F8FAFC",
  gray100:"#F1F5F9",
  gray200:"#E2E8F0",
  gray400:"#94A3B8",
  gray500:"#64748B",
  gray700:"#334155",
  gray900:"#0F172A",
} as const;

// ─── SHARED HELPERS ──────────────────────────────────────────────────────────

/** Premium back-navigation bar. Min-height 56px, 48×48 touch targets. */
export function BackBar({
  title,
  onBack,
  rightAction,
  transparent = false,
}: {
  title: string;
  onBack: () => void;
  rightAction?: React.ReactNode;
  transparent?: boolean;
}) {
  return (
    <div
      className="sticky top-0 z-40 flex items-center min-h-[56px] px-2"
      style={{
        background: transparent ? "transparent" : "#FFFFFF",
        borderBottom: transparent ? "none" : `1px solid ${PS.gray200}`,
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      <button
        onClick={onBack}
        aria-label="Voltar"
        className="flex items-center justify-center w-12 h-12 rounded-xl transition-all active:bg-gray-100 shrink-0"
      >
        <ArrowLeft className="h-5 w-5" style={{ color: PS.gray700 }} />
      </button>

      {title && (
        <h1
          className="flex-1 text-[17px] font-semibold truncate px-1"
          style={{ color: PS.gray900, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.01em" }}
        >
          {title}
        </h1>
      )}

      {rightAction ? (
        <div className="w-12 h-12 flex items-center justify-center shrink-0">
          {rightAction}
        </div>
      ) : (
        <div className="w-12 shrink-0" />
      )}
    </div>
  );
}

/** Section title with optional "Ver todos" link. */
export function SectionHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h3
        className="text-[15px] font-bold tracking-tight"
        style={{ color: PS.gray900, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
      >
        {title}
      </h3>
      {action}
    </div>
  );
}

/** "Ver todos" / "Ver mais" link used in SectionHeader actions. */
export function SeeAll({ label = "Ver todos", onClick }: { label?: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-0.5 text-xs font-semibold transition-opacity active:opacity-60"
      style={{ color: PS.blue }}
    >
      {label}
      <ChevronRight className="h-3.5 w-3.5" />
    </button>
  );
}

/** Custom status pill with proper contrast ratios (WCAG AA). */
export function StatusBadge({ status }: { status: string }) {
  const cfg: Record<string, { label: string; bg: string; fg: string }> = {
    open:     { label: "Aberta",       bg: "#EFF6FF", fg: "#1D4ED8" },
    analysis: { label: "Em Análise",   bg: "#FEF3C7", fg: "#92400E" },
    resolved: { label: "Resolvida",    bg: "#DCFCE7", fg: "#15803D" },
    closed:   { label: "Encerrada",    bg: "#F1F5F9", fg: "#475569" },
    lost:     { label: "Desaparecido", bg: "#FEF2F2", fg: "#B91C1C" },
    found:    { label: "Encontrado",   bg: "#DCFCE7", fg: "#15803D" },
    attending:{ label: "Em Atend.",    bg: "#E0F2FE", fg: "#0369A1" },
  };
  const c = cfg[status] ?? { label: status, bg: PS.gray100, fg: PS.gray500 };
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap"
      style={{ background: c.bg, color: c.fg }}
    >
      {c.label}
    </span>
  );
}

/** Row list item with 56px min-height (WCAG AA touch target). */
export function ListItem({
  icon,
  title,
  subtitle,
  right,
  onClick,
  iconBg,
  danger = false,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onClick?: () => void;
  iconBg?: string;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3.5 min-h-[56px] px-3 rounded-xl transition-all active:bg-gray-50 text-left"
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
        style={{ background: iconBg ?? PS.gray100 }}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p
          className="text-[14px] font-semibold truncate"
          style={{ color: danger ? PS.red : PS.gray900 }}
        >
          {title}
        </p>
        {subtitle && (
          <p className="text-[12px] truncate mt-0.5" style={{ color: PS.gray500 }}>
            {subtitle}
          </p>
        )}
      </div>
      {right !== undefined ? right : <ChevronRight className="h-4 w-4 shrink-0" style={{ color: PS.gray400 }} />}
    </button>
  );
}

/** Floating action button — standardised 56×56, rounded-xl. */
export function FAB({
  icon,
  color = PS.blue,
  onClick,
  "aria-label": ariaLabel,
}: {
  icon: React.ReactNode;
  color?: string;
  onClick: () => void;
  "aria-label": string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel}
      className="fixed bottom-24 right-4 w-14 h-14 rounded-xl flex items-center justify-center shadow-xl z-20 transition-all active:scale-95"
      style={{ background: color, boxShadow: `0 8px 24px ${color}55` }}
    >
      {icon}
    </button>
  );
}

/** Horizontal divider line. */
export function Row() {
  return <div className="h-px mx-3" style={{ background: PS.gray200 }} />;
}

/** Empty-state card used consistently across all list screens. */
export function EmptyCard({
  icon,
  title,
  body,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center py-16 px-8 text-center">
      <div
        className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5"
        style={{ background: PS.gray100 }}
      >
        <span style={{ color: PS.gray400 }}>{icon}</span>
      </div>
      <p
        className="text-[17px] font-bold mb-2"
        style={{ color: PS.gray900, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
      >
        {title}
      </p>
      <p className="text-[14px] leading-relaxed mb-6" style={{ color: PS.gray500 }}>
        {body}
      </p>
      {action}
    </div>
  );
}

/** Skeleton shimmer block for loading states. */
export function Shimmer({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`animate-pulse rounded-xl ${className ?? ""}`}
      style={{ background: "linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 50%, #F1F5F9 75%)", ...style }}
    />
  );
}

/** Consistent page wrapper for detail screens (white bg, safe area). */
export function ScreenShell({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div
      className="flex flex-col min-h-screen overflow-y-auto"
      style={{ background: PS.gray50, fontFamily: "'Inter', system-ui, sans-serif", ...style }}
    >
      {children}
    </div>
  );
}

/** Quick action grid button — consistent styling. */
export function QuickAction({
  icon, label, color, bg, onClick,
}: { icon: React.ReactNode; label: string; color: string; bg: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2 group">
      <div
        className="w-[60px] h-[60px] rounded-xl flex items-center justify-center transition-all group-active:scale-90"
        style={{ background: bg, boxShadow: `0 6px 16px ${bg}55` }}
      >
        <span className={color}>{icon}</span>
      </div>
      <span
        className="text-[11px] font-semibold text-center leading-tight w-[68px]"
        style={{ color: PS.gray700 }}
      >
        {label}
      </span>
    </button>
  );
}
