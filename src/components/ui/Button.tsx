import React from 'react';
import { ActivityIndicator, StyleProp, View, ViewStyle } from 'react-native';
import { Text } from './Text';
import { Touchable } from './Touchable';

type Variant = 'primary' | 'secondary' | 'danger' | 'warning' | 'outline' | 'ghost' | 'link';
type Size = 'sm' | 'md' | 'lg' | 'icon';

const VARIANT: Record<Variant, { bg: string; fg: string; border?: string; shadow?: boolean }> = {
  primary: { bg: '#0066CC', fg: '#FFFFFF', shadow: true },
  secondary: { bg: '#00A651', fg: '#FFFFFF', shadow: true },
  danger: { bg: '#DC2626', fg: '#FFFFFF', shadow: true },
  warning: { bg: '#F97316', fg: '#FFFFFF', shadow: true },
  outline: { bg: 'transparent', fg: '#0066CC', border: '#0066CC' },
  ghost: { bg: 'transparent', fg: '#111827' },
  link: { bg: 'transparent', fg: '#0066CC' },
};

const SIZE: Record<Size, { height: number; px: number; font: number }> = {
  sm: { height: 36, px: 16, font: 14 },
  md: { height: 44, px: 24, font: 16 },
  lg: { height: 56, px: 32, font: 18 },
  icon: { height: 44, px: 0, font: 16 },
};

export interface ButtonProps {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onPress?: () => void;
  children?: React.ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/** Botão padrão (porta de components/ui/button.tsx do protótipo). */
export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  leftIcon,
  rightIcon,
  onPress,
  children,
  className,
  style,
  accessibilityLabel,
}: ButtonProps) {
  const v = VARIANT[variant];
  const s = SIZE[size];
  const isDisabled = disabled || loading;
  return (
    <Touchable
      onPress={onPress}
      disabled={isDisabled}
      activeScale={0.98}
      accessibilityLabel={accessibilityLabel}
      className={className}
      style={[
        {
          height: s.height,
          paddingHorizontal: s.px,
          width: size === 'icon' ? 44 : undefined,
          borderRadius: 12,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          backgroundColor: v.bg,
          borderWidth: v.border ? 2 : 0,
          borderColor: v.border,
          opacity: isDisabled ? 0.5 : 1,
          boxShadow: v.shadow ? '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)' : undefined,
        },
        style,
      ]}
    >
      {loading && <ActivityIndicator size="small" color={v.fg} />}
      {!loading && leftIcon && <View>{leftIcon}</View>}
      {typeof children === 'string' ? (
        <Text
          style={{
            color: v.fg,
            fontSize: s.font,
            fontWeight: '500',
            textDecorationLine: variant === 'link' ? 'underline' : 'none',
          }}
        >
          {children}
        </Text>
      ) : (
        children
      )}
      {!loading && rightIcon && <View>{rightIcon}</View>}
    </Touchable>
  );
}
