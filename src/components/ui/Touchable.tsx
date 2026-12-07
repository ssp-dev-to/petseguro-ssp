import React, { useState } from 'react';
import { GestureResponderEvent, Pressable, PressableProps, StyleProp, ViewStyle } from 'react-native';

export interface TouchableProps extends Omit<PressableProps, 'style'> {
  className?: string;
  style?: StyleProp<ViewStyle>;
  /** Escala aplicada enquanto pressionado (equivalente ao active:scale-* do protótipo). */
  activeScale?: number;
  /** Opacidade aplicada enquanto pressionado (equivalente ao active:opacity-*). */
  activeOpacity?: number;
}

/**
 * Pressable com feedback visual de toque no padrão do protótipo.
 * O estado "pressionado" é controlado aqui (e não via style como função)
 * para conviver bem com className do NativeWind.
 */
export function Touchable({
  activeScale = 0.97,
  activeOpacity = 1,
  style,
  disabled,
  onPressIn,
  onPressOut,
  accessibilityRole = 'button',
  ...props
}: TouchableProps) {
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      disabled={disabled}
      accessibilityRole={accessibilityRole}
      onPressIn={(e: GestureResponderEvent) => {
        setPressed(true);
        onPressIn?.(e);
      }}
      onPressOut={(e: GestureResponderEvent) => {
        setPressed(false);
        onPressOut?.(e);
      }}
      style={[
        style,
        pressed && !disabled ? { transform: [{ scale: activeScale }], opacity: activeOpacity } : null,
      ]}
      {...props}
    />
  );
}
