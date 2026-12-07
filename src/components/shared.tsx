import React from 'react';
import { ScrollView, ScrollViewProps, StyleProp, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ArrowLeft, ChevronRight } from 'lucide-react-native';
import { PS } from '../theme/tokens';
import { Text } from './ui/Text';
import { Touchable } from './ui/Touchable';

// Porta de src/app/shared.tsx do protótipo.

/** Barra de navegação com voltar. Altura mínima 56px, alvos de toque 48×48. */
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
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        paddingTop: insets.top,
        backgroundColor: transparent ? 'transparent' : '#FFFFFF',
        borderBottomWidth: transparent ? 0 : 1,
        borderBottomColor: PS.gray200,
        zIndex: 40,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', minHeight: 56, paddingHorizontal: 8 }}>
        <Touchable
          onPress={onBack}
          accessibilityLabel="Voltar"
          activeOpacity={0.6}
          style={{ width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}
        >
          <ArrowLeft size={20} color={PS.gray700} />
        </Touchable>

        {title ? (
          <Text
            display
            numberOfLines={1}
            style={{ flex: 1, fontSize: 17, fontWeight: '600', color: PS.gray900, paddingHorizontal: 4, letterSpacing: -0.17 }}
          >
            {title}
          </Text>
        ) : (
          <View style={{ flex: 1 }} />
        )}

        <View style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>{rightAction}</View>
      </View>
    </View>
  );
}

/** Título de seção com ação opcional ("Ver todos"). */
export function SectionHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
      <Text display style={{ fontSize: 15, fontWeight: '700', color: PS.gray900, letterSpacing: -0.3 }}>
        {title}
      </Text>
      {action}
    </View>
  );
}

/** Link "Ver todos" / "Ver mais". */
export function SeeAll({ label = 'Ver todos', onPress }: { label?: string; onPress: () => void }) {
  return (
    <Touchable onPress={onPress} activeOpacity={0.6} activeScale={1} hitSlop={8} style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
      <Text style={{ fontSize: 12, fontWeight: '600', color: PS.blue }}>{label}</Text>
      <ChevronRight size={14} color={PS.blue} />
    </Touchable>
  );
}

const STATUS_CFG: Record<string, { label: string; bg: string; fg: string }> = {
  open: { label: 'Aberta', bg: '#EFF6FF', fg: '#1D4ED8' },
  analysis: { label: 'Em Análise', bg: '#FEF3C7', fg: '#92400E' },
  resolved: { label: 'Resolvida', bg: '#DCFCE7', fg: '#15803D' },
  closed: { label: 'Encerrada', bg: '#F1F5F9', fg: '#475569' },
  lost: { label: 'Desaparecido', bg: '#FEF2F2', fg: '#B91C1C' },
  found: { label: 'Encontrado', bg: '#DCFCE7', fg: '#15803D' },
  attending: { label: 'Em Atend.', bg: '#E0F2FE', fg: '#0369A1' },
};

/** Pílula de status com contraste WCAG AA. */
export function StatusBadge({ status }: { status: string }) {
  const c = STATUS_CFG[status] ?? { label: status, bg: PS.gray100, fg: PS.gray500 };
  return (
    <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: c.bg, alignSelf: 'flex-start' }}>
      <Text numberOfLines={1} style={{ fontSize: 11, fontWeight: '700', color: c.fg }}>
        {c.label}
      </Text>
    </View>
  );
}

/** Item de lista com altura mínima de 56px. */
export function ListItem({
  icon,
  title,
  subtitle,
  right,
  onPress,
  iconBg,
  danger = false,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  onPress?: () => void;
  iconBg?: string;
  danger?: boolean;
}) {
  return (
    <Touchable
      onPress={onPress}
      activeScale={0.99}
      style={{ width: '100%', flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 56, paddingHorizontal: 12, borderRadius: 12 }}
    >
      <View
        style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: iconBg ?? PS.gray100 }}
      >
        {icon}
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text numberOfLines={1} style={{ fontSize: 14, fontWeight: '600', color: danger ? PS.red : PS.gray900 }}>
          {title}
        </Text>
        {subtitle ? (
          <Text numberOfLines={1} style={{ fontSize: 12, marginTop: 2, color: PS.gray500 }}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right !== undefined ? right : <ChevronRight size={16} color={PS.gray400} />}
    </Touchable>
  );
}

/** Botão de ação flutuante 56×56. */
export function FAB({
  icon,
  color = PS.blue,
  onPress,
  accessibilityLabel,
  bottom = 24,
}: {
  icon: React.ReactNode;
  color?: string;
  onPress: () => void;
  accessibilityLabel: string;
  bottom?: number;
}) {
  return (
    <Touchable
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      activeScale={0.95}
      style={{
        position: 'absolute',
        bottom,
        right: 16,
        width: 56,
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: color,
        boxShadow: `0 8px 24px ${color}55`,
        zIndex: 20,
      }}
    >
      {icon}
    </Touchable>
  );
}

/** Linha divisória horizontal. */
export function Row() {
  return <View style={{ height: 1, marginHorizontal: 12, backgroundColor: PS.gray200 }} />;
}

/** Estado vazio usado nas telas de lista. */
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
    <View style={{ alignItems: 'center', paddingVertical: 64, paddingHorizontal: 32 }}>
      <View
        style={{ width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 20, backgroundColor: PS.gray100 }}
      >
        {icon}
      </View>
      <Text display style={{ fontSize: 17, fontWeight: '700', marginBottom: 8, color: PS.gray900, textAlign: 'center' }}>
        {title}
      </Text>
      <Text style={{ fontSize: 14, lineHeight: 22, marginBottom: 24, color: PS.gray500, textAlign: 'center' }}>{body}</Text>
      {action}
    </View>
  );
}

/** Bloco de carregamento (skeleton). */
export function Shimmer({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <View
      style={[
        { borderRadius: 12, backgroundImage: 'linear-gradient(90deg, #F1F5F9 25%, #E2E8F0 50%, #F1F5F9 75%)' },
        style,
      ]}
    />
  );
}

/**
 * Container padrão das telas: cabeçalho fixo (fora da rolagem),
 * conteúdo rolável e rodapé opcional.
 */
export function ScreenShell({
  header,
  footer,
  children,
  bg = PS.gray50,
  scroll = true,
  contentStyle,
  scrollProps,
  overlay,
}: {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  bg?: string;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  scrollProps?: ScrollViewProps;
  /** Elementos posicionados sobre a tela (FAB, sheets). */
  overlay?: React.ReactNode;
}) {
  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      {header}
      {scroll ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={contentStyle}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          {...scrollProps}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, contentStyle]}>{children}</View>
      )}
      {footer}
      {overlay}
    </View>
  );
}

/** Botão de ação rápida em grade. */
export function QuickAction({
  icon,
  label,
  bg,
  onPress,
}: {
  icon: React.ReactNode;
  label: string;
  bg: string;
  onPress: () => void;
}) {
  return (
    <Touchable onPress={onPress} activeScale={0.9} style={{ alignItems: 'center', gap: 8 }}>
      <View
        style={{ width: 60, height: 60, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: bg, boxShadow: `0 6px 16px ${bg}55` }}
      >
        {icon}
      </View>
      <Text style={{ fontSize: 11, fontWeight: '600', textAlign: 'center', lineHeight: 13, width: 68, color: PS.gray700 }}>{label}</Text>
    </Touchable>
  );
}

/** Espaçamento inferior para o conteúdo não ficar sob a barra do sistema. */
export function BottomSpacer({ extra = 0 }: { extra?: number }) {
  const insets = useSafeAreaInsets();
  return <View style={{ height: insets.bottom + extra }} />;
}
