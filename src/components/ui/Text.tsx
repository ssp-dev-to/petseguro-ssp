import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';
import { FONT } from '../../theme/tokens';

export interface TextProps extends RNTextProps {
  className?: string;
  /** Usa a fonte de títulos (Plus Jakarta Sans). */
  display?: boolean;
}

/**
 * Texto padrão do app. No RN o texto não herda estilos do container,
 * então fonte e cor padrão ficam aqui (Inter, foreground).
 */
export function Text({ display, style, className, ...props }: TextProps) {
  return (
    <RNText
      className={`text-foreground ${className ?? ''}`}
      style={[{ fontFamily: display ? FONT.display : FONT.body }, style]}
      {...props}
    />
  );
}
