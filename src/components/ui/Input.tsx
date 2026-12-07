import React, { useState } from 'react';
import { StyleProp, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { COLORS, FONT } from '../../theme/tokens';
import { Text } from './Text';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  /** Senha (equivalente a type="password"). */
  secure?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: TextInputProps['style'];
  multiline?: boolean;
}

/** Campo de texto (porta de components/ui/input.tsx e textarea.tsx). */
export function Input({
  label,
  leftIcon,
  rightIcon,
  error,
  helperText,
  disabled,
  secure,
  containerStyle,
  inputStyle,
  multiline,
  onFocus,
  onBlur,
  ...props
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const borderColor = error ? COLORS.danger : focused ? COLORS.primary : COLORS.border;
  return (
    <View style={[{ width: '100%' }, containerStyle]}>
      {label ? (
        <Text style={{ fontSize: 14, fontWeight: '500', marginBottom: 6 }}>{label}</Text>
      ) : null}
      <View style={{ justifyContent: multiline ? 'flex-start' : 'center' }}>
        {leftIcon ? (
          <View style={{ position: 'absolute', left: 12, top: multiline ? 14 : undefined, zIndex: 1 }}>
            {leftIcon}
          </View>
        ) : null}
        <TextInput
          editable={!disabled}
          secureTextEntry={secure}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          placeholderTextColor={COLORS.mutedForeground}
          onFocus={e => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[
            {
              minHeight: multiline ? 120 : 48,
              height: multiline ? undefined : 48,
              width: '100%',
              borderRadius: 12,
              borderWidth: 2,
              borderColor,
              backgroundColor: disabled ? COLORS.muted : COLORS.inputBackground,
              paddingHorizontal: 16,
              paddingVertical: multiline ? 12 : 0,
              paddingLeft: leftIcon ? 44 : 16,
              paddingRight: rightIcon ? 44 : 16,
              fontSize: 16,
              fontFamily: FONT.body,
              color: COLORS.foreground,
              opacity: disabled ? 0.5 : 1,
              boxShadow: focused ? `0 0 0 2px ${COLORS.primary}33` : undefined,
            },
            inputStyle,
          ]}
          {...props}
        />
        {rightIcon ? <View style={{ position: 'absolute', right: 12, zIndex: 1 }}>{rightIcon}</View> : null}
      </View>
      {helperText ? (
        <Text style={{ marginTop: 6, fontSize: 14, color: error ? COLORS.danger : COLORS.mutedForeground }}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

export function Textarea(props: InputProps) {
  return <Input multiline {...props} />;
}
