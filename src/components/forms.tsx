import React from 'react';
import { Image, ImageSourcePropType, ScrollView, StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Defs, Line, Pattern, Rect } from 'react-native-svg';
import { Camera, MapPin, Plus, X } from 'lucide-react-native';
import { Text } from './ui/Text';
import { Touchable } from './ui/Touchable';
import { BackButton, GradientHeader } from './headers';

// Peças de formulário recorrentes nos fluxos de registro do protótipo.

export function FieldLabel({ children }: { children: React.ReactNode }) {
  return <Text style={{ marginBottom: 8, fontSize: 14, fontWeight: '500', color: '#374151' }}>{children}</Text>;
}

/** Grupo de opções exclusivas (botões com borda na cor de destaque). */
export function OptionGroup({
  label,
  options,
  value,
  onChange,
  accent,
  accentBg,
  columns,
  bold = false,
}: {
  label?: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  accent: string;
  accentBg: string;
  /** Sem colunas, as opções dividem a largura igualmente. */
  columns?: number;
  bold?: boolean;
}) {
  return (
    <View>
      {label && <FieldLabel>{label}</FieldLabel>}
      <View style={{ flexDirection: 'row', flexWrap: columns ? 'wrap' : 'nowrap', gap: 8 }}>
        {options.map(option => {
          const selected = value === option;
          return (
            <Touchable
              key={option}
              onPress={() => onChange(option)}
              activeScale={0.96}
              accessibilityState={{ selected }}
              style={{
                flex: columns ? undefined : 1,
                width: columns ? `${100 / columns - 3}%` : undefined,
                height: 40,
                borderRadius: 12,
                borderWidth: 2,
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: selected ? accent : '#E5E7EB',
                backgroundColor: selected ? accentBg : '#FFFFFF',
              }}
            >
              <Text style={{ fontSize: columns ? 12 : 14, fontWeight: bold ? '700' : '500', color: selected ? accent : '#6B7280' }}>{option}</Text>
            </Touchable>
          );
        })}
      </View>
    </View>
  );
}

/** Mapa ilustrativo em grade com marcador central (seleção de local ainda simulada). */
export function MapPlaceholder({
  accent,
  label = 'Toque para marcar o local',
  height = 160,
  dashed = true,
  cell = 30,
  style,
}: {
  accent: string;
  label?: string;
  height?: number;
  dashed?: boolean;
  cell?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View
      style={[
        { height, borderRadius: 12, overflow: 'hidden', backgroundColor: '#E8F4F8', alignItems: 'center', justifyContent: 'center' },
        dashed && { borderWidth: 2, borderStyle: 'dashed', borderColor: accent },
        style,
      ]}
    >
      <Svg width="100%" height="100%" style={{ position: 'absolute' }}>
        <Defs>
          <Pattern id={`grid-${cell}`} width={cell} height={cell} patternUnits="userSpaceOnUse">
            <Line x1="0" y1="0" x2={cell} y2="0" stroke="#D0E8F0" strokeWidth={1} />
            <Line x1="0" y1="0" x2="0" y2={cell} stroke="#D0E8F0" strokeWidth={1} />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#grid-${cell})`} />
      </Svg>
      <View style={{ alignItems: 'center' }}>
        <View style={{ width: 40, height: 40, borderRadius: 20, marginBottom: 6, alignItems: 'center', justifyContent: 'center', backgroundColor: accent }}>
          <MapPin size={20} color="#FFFFFF" />
        </View>
        <Text style={{ fontSize: 12, fontWeight: '500', color: accent }}>{label}</Text>
      </View>
    </View>
  );
}

/** Caixa de aviso com ícone (dicas e avisos de privacidade). */
export function InfoNote({
  icon,
  bg,
  color,
  children,
  style,
}: {
  icon: React.ReactNode;
  bg: string;
  color: string;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[{ flexDirection: 'row', alignItems: 'flex-start', gap: 8, padding: 12, borderRadius: 12, backgroundColor: bg }, style]}>
      <View style={{ marginTop: 1 }}>{icon}</View>
      <Text style={{ flex: 1, fontSize: 12, lineHeight: 18, color }}>{children}</Text>
    </View>
  );
}

/** Cabeçalho colorido dos formulários de registro, com barra de progresso opcional. */
export function FormHeader({
  title,
  subtitle,
  gradient,
  goBack,
  step,
  total,
}: {
  title: string;
  subtitle: string;
  gradient: string;
  goBack: () => void;
  step?: number;
  total?: number;
}) {
  return (
    <GradientHeader gradient={gradient} paddingBottom={step ? 16 : 20} decorations={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: step ? 12 : 0 }}>
        <BackButton onPress={goBack} />
        <View style={{ flex: 1 }}>
          <Text display numberOfLines={1} style={{ fontSize: 18, fontWeight: '700', color: '#FFFFFF' }}>{title}</Text>
          <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>{subtitle}</Text>
        </View>
      </View>
      {step !== undefined && total !== undefined && (
        <View style={{ flexDirection: 'row', gap: 4 }}>
          {Array.from({ length: total }, (_, i) => (
            <View key={i} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: i < step ? '#FFFFFF' : 'rgba(255,255,255,0.25)' }} />
          ))}
        </View>
      )}
    </GradientHeader>
  );
}

/** Área de fotos: botão grande quando vazia, miniaturas roláveis depois. */
export function PhotoField({
  photos,
  onPick,
  onRemove,
  max,
  accent,
  accentBg,
  title,
  hint,
  height = 176,
}: {
  photos: ImageSourcePropType[];
  onPick: () => void;
  onRemove: (index: number) => void;
  max: number;
  accent: string;
  accentBg: string;
  title: string;
  hint: string;
  height?: number;
}) {
  if (photos.length === 0) {
    return (
      <Touchable
        onPress={onPick}
        activeScale={0.98}
        style={{ height, borderRadius: 12, borderWidth: 2, borderStyle: 'dashed', borderColor: accent, backgroundColor: accentBg, alignItems: 'center', justifyContent: 'center', gap: 10 }}
      >
        <View style={{ width: 52, height: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: accent }}>
          <Camera size={26} color="#FFFFFF" />
        </View>
        <View style={{ alignItems: 'center', paddingHorizontal: 16 }}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: accent }}>{title}</Text>
          <Text style={{ marginTop: 2, fontSize: 12, textAlign: 'center', color: '#9CA3AF' }}>{hint}</Text>
        </View>
      </Touchable>
    );
  }
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
      {photos.map((photo, index) => (
        <View key={index} style={{ width: 104, height: 104, borderRadius: 12, overflow: 'hidden', backgroundColor: '#E5E7EB' }}>
          <Image source={photo} accessibilityLabel={`Foto ${index + 1}`} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
          {index === 0 && (
            <View style={{ position: 'absolute', left: 6, bottom: 6, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: 'rgba(15,23,42,0.7)' }}>
              <Text style={{ fontSize: 8, fontWeight: '800', color: '#FFFFFF' }}>PRINCIPAL</Text>
            </View>
          )}
          <Touchable
            onPress={() => onRemove(index)}
            accessibilityLabel={`Remover foto ${index + 1}`}
            activeScale={0.9}
            style={{ position: 'absolute', top: 6, right: 6, width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(15,23,42,0.68)' }}
          >
            <X size={14} color="#FFFFFF" />
          </Touchable>
        </View>
      ))}
      {photos.length < max && (
        <Touchable
          onPress={onPick}
          style={{ width: 104, height: 104, borderRadius: 12, borderWidth: 2, borderStyle: 'dashed', borderColor: accent, backgroundColor: accentBg, alignItems: 'center', justifyContent: 'center', gap: 4 }}
        >
          <Plus size={20} color={accent} />
          <Text style={{ fontSize: 9, fontWeight: '800', color: accent }}>Outra foto</Text>
        </Touchable>
      )}
    </ScrollView>
  );
}

/** Card branco de seção com título e ícone. */
export function FormCard({ icon, title, children, style }: { icon?: React.ReactNode; title: string; children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ gap: 16, borderRadius: 16, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', padding: 16, boxShadow: '0 3px 14px rgba(15,35,66,0.05)' }, style]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        {icon}
        <Text style={{ fontSize: 14, fontWeight: '700', color: '#111827' }}>{title}</Text>
      </View>
      {children}
    </View>
  );
}
