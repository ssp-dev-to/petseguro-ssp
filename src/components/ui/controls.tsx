import React from 'react';
import { ActivityIndicator, StyleProp, Switch as RNSwitch, View, ViewStyle } from 'react-native';
import { Check, X } from 'lucide-react-native';
import { COLORS } from '../../theme/tokens';
import { Text } from './Text';
import { Touchable } from './Touchable';

// ─── Switch ─────────────────────────────────────────────────────────────────

export function Switch({
  checked,
  onCheckedChange,
  disabled,
  style,
}: {
  checked: boolean;
  onCheckedChange?: (v: boolean) => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <RNSwitch
      value={checked}
      onValueChange={onCheckedChange}
      disabled={disabled}
      trackColor={{ false: '#CBD5E1', true: COLORS.primary }}
      thumbColor="#FFFFFF"
      style={style}
    />
  );
}

// ─── Checkbox ───────────────────────────────────────────────────────────────

export function Checkbox({
  checked,
  onCheckedChange,
  color = COLORS.primary,
  size = 20,
}: {
  checked: boolean;
  onCheckedChange?: (v: boolean) => void;
  color?: string;
  size?: number;
}) {
  return (
    <Touchable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={() => onCheckedChange?.(!checked)}
      hitSlop={10}
      style={{
        width: size,
        height: size,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: checked ? color : '#CBD5E1',
        backgroundColor: checked ? color : '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {checked && <Check size={size - 6} color="#FFFFFF" strokeWidth={3} />}
    </Touchable>
  );
}

// ─── Badge ──────────────────────────────────────────────────────────────────

const BADGE: Record<string, { bg: string; fg: string; border?: string }> = {
  primary: { bg: COLORS.primary, fg: '#FFFFFF' },
  secondary: { bg: COLORS.secondary, fg: '#FFFFFF' },
  success: { bg: COLORS.secondary, fg: '#FFFFFF' },
  danger: { bg: COLORS.danger, fg: '#FFFFFF' },
  warning: { bg: COLORS.warning, fg: '#FFFFFF' },
  outline: { bg: 'transparent', fg: COLORS.foreground, border: COLORS.border },
  muted: { bg: COLORS.muted, fg: COLORS.mutedForeground },
};

export function Badge({
  variant = 'primary',
  icon,
  children,
  fontSize = 12,
  style,
}: {
  variant?: keyof typeof BADGE;
  icon?: React.ReactNode;
  children: React.ReactNode;
  fontSize?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const v = BADGE[variant];
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          alignSelf: 'flex-start',
          gap: 6,
          borderRadius: 8,
          paddingHorizontal: 12,
          paddingVertical: 4,
          backgroundColor: v.bg,
          borderWidth: v.border ? 2 : 0,
          borderColor: v.border,
        },
        style,
      ]}
    >
      {icon}
      <Text style={{ fontSize, fontWeight: '500', color: v.fg }}>{children}</Text>
    </View>
  );
}

// ─── Chip ───────────────────────────────────────────────────────────────────

export function Chip({
  selected = false,
  onPress,
  onRemove,
  leftIcon,
  variant = 'default',
  children,
  style,
}: {
  selected?: boolean;
  onPress?: () => void;
  onRemove?: () => void;
  leftIcon?: React.ReactNode;
  variant?: 'default' | 'primary' | 'outlined';
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const active = variant === 'primary' || selected;
  const bg =
    variant === 'outlined' ? (selected ? '#E6F2FF' : 'transparent') : active ? COLORS.primary : COLORS.muted;
  const fg =
    variant === 'outlined' ? (selected ? COLORS.primary : COLORS.foreground) : active ? '#FFFFFF' : COLORS.foreground;
  return (
    <Touchable
      onPress={onPress}
      disabled={!onPress}
      activeScale={0.95}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          borderRadius: 999,
          paddingHorizontal: 16,
          paddingVertical: 8,
          backgroundColor: bg,
          borderWidth: variant === 'outlined' ? 2 : 0,
          borderColor: selected ? COLORS.primary : COLORS.border,
        },
        style,
      ]}
    >
      {leftIcon}
      {typeof children === 'string' ? (
        <Text style={{ fontSize: 14, fontWeight: '500', color: fg }}>{children}</Text>
      ) : (
        children
      )}
      {onRemove && (
        <Touchable onPress={onRemove} hitSlop={8}>
          <X size={14} color={fg} />
        </Touchable>
      )}
    </Touchable>
  );
}

// ─── LoadingSpinner ─────────────────────────────────────────────────────────

const SPINNER_SIZE = { sm: 16, md: 24, lg: 32, xl: 48 } as const;

export function LoadingSpinner({
  size = 'sm',
  color = COLORS.primary,
}: {
  size?: keyof typeof SPINNER_SIZE;
  color?: string;
}) {
  const px = SPINNER_SIZE[size];
  return <ActivityIndicator size={px >= 32 ? 'large' : 'small'} color={color} style={{ width: px, height: px }} />;
}

// ─── Divider ────────────────────────────────────────────────────────────────

export function Divider({ color = COLORS.border, style }: { color?: string; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ height: 1, backgroundColor: color, width: '100%' }, style]} />;
}

// ─── Avatar ─────────────────────────────────────────────────────────────────

export function Avatar({
  initials,
  size = 40,
  bg = COLORS.primary,
  fg = '#FFFFFF',
  style,
}: {
  initials: string;
  size?: number;
  bg?: string;
  fg?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      <Text style={{ color: fg, fontWeight: '700', fontSize: size * 0.36 }}>{initials}</Text>
    </View>
  );
}

// ─── EmptyState ─────────────────────────────────────────────────────────────

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 64, paddingHorizontal: 24 }}>
      {icon ? (
        <View
          style={{
            marginBottom: 24,
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: COLORS.muted,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </View>
      ) : null}
      <Text style={{ marginBottom: 8, fontSize: 20, fontWeight: '600', textAlign: 'center' }}>{title}</Text>
      {description ? (
        <Text style={{ marginBottom: 24, fontSize: 16, color: COLORS.mutedForeground, textAlign: 'center' }}>
          {description}
        </Text>
      ) : null}
      {action}
    </View>
  );
}
