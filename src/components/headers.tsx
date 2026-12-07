import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft } from 'lucide-react-native';
import { Text } from './ui/Text';
import { Touchable } from './ui/Touchable';
import { FocusStatusBar } from './ui/FocusStatusBar';

export const BLUE_GRADIENT = 'linear-gradient(135deg, #002952 0%, #003D7A 50%, #0066CC 100%)';

/** Botão quadrado translúcido usado sobre cabeçalhos com gradiente. */
export function HeaderButton({
  onPress,
  label,
  children,
  size = 40,
}: {
  onPress?: () => void;
  label: string;
  children: React.ReactNode;
  size?: number;
}) {
  return (
    <Touchable
      onPress={onPress}
      accessibilityLabel={label}
      activeScale={0.9}
      style={{
        width: size,
        height: size,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.12)',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.10)',
      }}
    >
      {children}
    </Touchable>
  );
}

export function BackButton({ onPress, color = '#FFFFFF' }: { onPress: () => void; color?: string }) {
  return (
    <HeaderButton onPress={onPress} label="Voltar">
      <ArrowLeft size={20} color={color} />
    </HeaderButton>
  );
}

/** Container de cabeçalho com gradiente, respeitando a área segura superior. */
export function GradientHeader({
  gradient = BLUE_GRADIENT,
  paddingTop = 12,
  paddingBottom = 20,
  paddingHorizontal = 16,
  children,
  style,
  decorations = true,
}: {
  gradient?: string;
  paddingTop?: number;
  paddingBottom?: number;
  paddingHorizontal?: number;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  decorations?: boolean;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        { overflow: 'hidden', paddingHorizontal, paddingTop: insets.top + paddingTop, paddingBottom, backgroundImage: gradient },
        style,
      ]}
    >
      <FocusStatusBar style="light" />
      {decorations && (
        <>
          <View style={{ position: 'absolute', right: -64, top: -80, width: 208, height: 208, borderRadius: 104, borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)' }} />
          <View style={{ position: 'absolute', bottom: -80, left: 64, width: 144, height: 144, borderRadius: 72, backgroundColor: 'rgba(255,255,255,0.05)' }} />
        </>
      )}
      {children}
    </View>
  );
}

/** Cabeçalho das subpáginas do perfil (ProfileSubpageHeader no protótipo). */
export function SubpageHeader({
  title,
  subtitle,
  icon,
  goBack,
  action,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  goBack: () => void;
  action?: React.ReactNode;
}) {
  return (
    <GradientHeader>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <BackButton onPress={goBack} />
        <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.12)' }}>
          {icon}
        </View>
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text display numberOfLines={1} style={{ fontSize: 17, fontWeight: '800', letterSpacing: -0.34, color: '#FFFFFF' }}>
            {title}
          </Text>
          <Text numberOfLines={1} style={{ marginTop: 2, fontSize: 9, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.9, color: '#BFDBFE' }}>
            {subtitle}
          </Text>
        </View>
        {action}
      </View>
    </GradientHeader>
  );
}
