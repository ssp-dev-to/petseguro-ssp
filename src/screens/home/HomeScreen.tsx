import React from 'react';
import { Image, ScrollView, StyleProp, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Line } from 'react-native-svg';
import {
  AlertTriangle, BadgeCheck, Bell, BookOpen, Check, ChevronRight, Clock, Lightbulb, MapPin,
  Megaphone, PawPrint, Phone, Pin, Search, Shield, Stethoscope,
} from 'lucide-react-native';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { FocusStatusBar } from '../../components/ui/FocusStatusBar';
import { IMG } from '../../assets/images';
import { MOCK_FOUND, MOCK_LOST, orderAnimals } from '../../data/animals';
import { usePinnedAnimals } from '../../data/pinnedAnimals';
import { NavProps, Screen } from '../../navigation/types';
import { HomeCarousel } from './HomeCarousel';
import { PawTexture } from '../../components/PawTexture';

// Porta de HomeScreen (src/app/App.tsx do protótipo).

type Deco = { pos: StyleProp<ViewStyle>; size: number; bg: string };

const LIGHT = 'rgba(255,255,255,0.09)';
const DARK = 'rgba(0,0,0,0.07)';

// Linha 1 — 3 ações primárias (Nova Denúncia é a principal)
const HOME_ROW1_ACTIONS: Array<{ Icon: typeof Search; label: string; color: string; screen: Screen; deco: Deco[] }> = [
  {
    Icon: AlertTriangle, label: 'Nova\nDenúncia', color: '#E53935', screen: 'new-complaint',
    deco: [
      { pos: { top: -20, right: -20 }, size: 80, bg: LIGHT },
      { pos: { bottom: -16, left: -16 }, size: 48, bg: DARK },
    ],
  },
  {
    Icon: Search, label: 'Animal\nDesaparecido', color: '#EF6C00', screen: 'lost-animal',
    deco: [
      { pos: { top: -20, left: -20 }, size: 80, bg: LIGHT },
      { pos: { bottom: -16, right: -16 }, size: 44, bg: DARK },
    ],
  },
  {
    Icon: Check, label: 'Animal\nEncontrado', color: '#2E7D32', screen: 'found-animal',
    deco: [
      { pos: { bottom: -20, right: -20 }, size: 72, bg: LIGHT },
      { pos: { top: -12, left: -12 }, size: 40, bg: DARK },
    ],
  },
];

// Linha 2 — 4 ações secundárias
const HOME_ROW2_ACTIONS: Array<{ Icon: typeof Search; label: string; color: string; screen: Screen; deco: Deco[] }> = [
  {
    Icon: Stethoscope, label: 'Rede de\nApoio', color: '#00897B', screen: 'support-points',
    deco: [
      { pos: { top: -16, right: -16 }, size: 64, bg: LIGHT },
      { pos: { bottom: -12, left: -12 }, size: 48, bg: DARK },
    ],
  },
  {
    Icon: Megaphone, label: 'Campanhas', color: '#2D5CC4', screen: 'campaigns',
    deco: [
      { pos: { bottom: -20, left: -20 }, size: 64, bg: 'rgba(255,255,255,0.05)' },
      { pos: { top: -12, right: -12 }, size: 40, bg: DARK },
    ],
  },
  {
    Icon: BookOpen, label: 'Educação', color: '#5C51BC', screen: 'education',
    deco: [
      { pos: { top: -20, left: -16 }, size: 64, bg: 'rgba(255,255,255,0.05)' },
      { pos: { bottom: -16, right: -16 }, size: 52, bg: DARK },
    ],
  },
  {
    Icon: Phone, label: 'Telefones\nÚteis', color: '#9C2A3E', screen: 'useful-phones',
    deco: [
      { pos: { top: -12, right: -20 }, size: 56, bg: LIGHT },
      { pos: { bottom: -20, left: -20 }, size: 72, bg: DARK },
    ],
  },
];

const HOME_CAMPAIGNS = [
  {
    title: 'Vacinação Antirrábica', day: '22', month: 'JUN', location: 'Palmas — todos os bairros',
    category: 'Saúde', status: 'Em andamento', image: IMG.campaignVaccination,
    iconBg: '#DCFCE7', iconColor: '#15803D', Icon: Shield,
  },
  {
    title: 'Campanha de Castração', day: '01', month: 'JUL', location: 'Centro Veterinário Municipal',
    category: 'Saúde', status: 'Inscrições abertas', image: IMG.campaignCastration,
    iconBg: '#F3E8FF', iconColor: '#7C3AED', Icon: Stethoscope,
  },
  {
    title: 'Combate aos Maus-Tratos', day: '14', month: 'JUL', location: 'Praça dos Girassóis',
    category: 'Proteção', status: 'Programada', image: IMG.campaignProtection,
    iconBg: '#FEE2E2', iconColor: '#DC2626', Icon: Shield,
  },
  {
    title: 'Identificação Animal Segura', day: '20', month: 'JUL', location: 'Parque Cesamar, Palmas',
    category: 'Cidadania', status: 'Em breve', image: IMG.campaignIdentification,
    iconBg: '#FEF3C7', iconColor: '#D97706', Icon: BadgeCheck,
  },
];

const HOME_TIPS = [
  { icon: '🏠', text: 'Guarda responsável' },
  { icon: '🚫', text: 'Identificar maus-tratos' },
  { icon: '📋', text: 'Como denunciar' },
  { icon: '❤️', text: 'Adoção responsável' },
];

const MINI_MAP_MARKERS = [
  { left: '18%', top: '28%', color: '#F97316' },
  { left: '48%', top: '18%', color: '#F97316' },
  { left: '32%', top: '60%', color: '#00A651' },
  { left: '62%', top: '52%', color: '#0066CC' },
  { left: '72%', top: '28%', color: '#F97316' },
] as const;

function DecoCircles({ items }: { items: Deco[] }) {
  return (
    <>
      {items.map((d, i) => (
        <View
          key={i}
          style={[{ position: 'absolute', width: d.size, height: d.size, borderRadius: d.size / 2, backgroundColor: d.bg }, d.pos]}
        />
      ))}
    </>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <Text display style={{ fontSize: 15, fontWeight: '700', color: '#0F172A', letterSpacing: -0.3 }}>
      {children}
    </Text>
  );
}

function SeeAllLink({ label, onPress, size = 12 }: { label: string; onPress: () => void; size?: number }) {
  return (
    <Touchable onPress={onPress} activeOpacity={0.6} activeScale={1} hitSlop={8} style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
      <Text style={{ fontSize: size, fontWeight: '600', color: '#0066CC' }}>{label}</Text>
      <ChevronRight size={14} color="#0066CC" />
    </Touchable>
  );
}

function greetingNow() {
  const h = new Date().getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

export function HomeScreen({ navigate }: NavProps) {
  const insets = useSafeAreaInsets();
  const [pinnedIds] = usePinnedAnimals();
  const recentAnimals = orderAnimals([...MOCK_LOST, ...MOCK_FOUND], pinnedIds);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F0F4F8' }} showsVerticalScrollIndicator={false}>
      <FocusStatusBar style="light" />
      <PawTexture dense zIndex={1} />

      {/* ── CABEÇALHO ── */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: insets.top + 20,
          paddingBottom: 24,
          overflow: 'hidden',
          zIndex: 2,
          backgroundImage: 'linear-gradient(150deg, #002952 0%, #003D7A 40%, #0066CC 100%)',
        }}
      >
        <View style={{ position: 'absolute', top: -48, right: -48, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.06)' }} />
        <View style={{ position: 'absolute', bottom: -34, left: -34, width: 112, height: 112, borderRadius: 56, backgroundColor: 'rgba(255,255,255,0.04)' }} />

        <View style={{ zIndex: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 }}>
              <Text style={{ color: '#93C5FD', fontSize: 14, fontWeight: '500' }}>{greetingNow()},</Text>
              <Text style={{ fontSize: 16 }}>👋</Text>
            </View>
            <Text style={{ color: '#FFFFFF', fontSize: 24, lineHeight: 26, fontWeight: '700', letterSpacing: -0.6 }}>Isaac</Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Touchable
              onPress={() => navigate('notifications')}
              accessibilityLabel="Notificações"
              activeScale={0.9}
              style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.12)' }}
            >
              <Bell size={20} color="#FFFFFF" />
              <View
                style={{ position: 'absolute', top: 8, right: 8, width: 10, height: 10, borderRadius: 5, borderWidth: 2, backgroundColor: '#F97316', borderColor: '#003D7A' }}
              />
            </Touchable>
            <Touchable onPress={() => navigate('profile')} accessibilityLabel="Perfil" activeScale={0.9}>
              <View
                style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 2, backgroundColor: 'rgba(255,255,255,0.2)', borderColor: 'rgba(255,255,255,0.4)' }}
              >
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#FFFFFF' }}>IS</Text>
              </View>
            </Touchable>
          </View>
        </View>
      </View>

      {/* ── CONTEÚDO ── */}
      <View style={{ paddingTop: 20, zIndex: 2 }}>
        <HomeCarousel navigate={navigate} />

        {/* ── AÇÕES RÁPIDAS ── */}
        <View style={{ paddingHorizontal: 16, marginBottom: 24 }}>
          <View style={{ marginBottom: 16 }}>
            <SectionTitle>Ações Rápidas</SectionTitle>
          </View>

          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
            {HOME_ROW1_ACTIONS.map(a => (
              <Touchable key={a.screen} onPress={() => navigate(a.screen)} activeScale={0.92} activeOpacity={0.85} style={{ flex: 1, alignItems: 'center', gap: 8 }}>
                <View
                  style={{ width: '100%', height: 62, borderRadius: 12, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: a.color, boxShadow: '0 2px 6px rgba(0,0,0,0.18)' }}
                >
                  <DecoCircles items={a.deco} />
                  <a.Icon size={28} color="#FFFFFF" />
                </View>
                <Text style={{ textAlign: 'center', fontSize: 11, lineHeight: 13, fontWeight: '600', color: '#374151', maxWidth: 76 }}>{a.label}</Text>
              </Touchable>
            ))}
          </View>

          <View style={{ height: 1, marginBottom: 16, marginHorizontal: 4, backgroundColor: '#EEF1F5' }} />

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', columnGap: 8 }}>
            {HOME_ROW2_ACTIONS.map(a => (
              <Touchable key={a.screen} onPress={() => navigate(a.screen)} activeScale={0.9} activeOpacity={0.8} style={{ flex: 1, alignItems: 'center', gap: 8 }}>
                <View
                  style={{ width: 60, height: 60, borderRadius: 12, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: a.color, boxShadow: '0 2px 6px rgba(0,0,0,0.18)' }}
                >
                  <DecoCircles items={a.deco} />
                  <a.Icon size={24} color="#FFFFFF" />
                </View>
                <Text style={{ fontSize: 11, lineHeight: 13, fontWeight: '600', textAlign: 'center', color: '#374151', maxWidth: 68 }}>{a.label}</Text>
              </Touchable>
            ))}
          </View>
        </View>

        {/* ── ANIMAIS PRÓXIMOS (mini mapa) ── */}
        <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
          <View style={{ marginBottom: 12 }}>
            <SectionTitle>Animais próximos de você</SectionTitle>
          </View>
          <View
            style={{ overflow: 'hidden', borderRadius: 12, padding: 8, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', boxShadow: '0 3px 14px rgba(15,23,42,0.08)' }}
          >
            <Touchable onPress={() => navigate('map')} activeScale={0.99} accessibilityLabel="Abrir mapa" style={{ height: 132, borderRadius: 8, overflow: 'hidden' }}>
              <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'linear-gradient(170deg,#E8EEF5 0%,#EDF1F7 100%)' }} />
              {/* Lago */}
              <View style={{ position: 'absolute', right: 0, top: 0, width: '28%', height: '60%', backgroundColor: '#90CAF9', borderBottomLeftRadius: 60, opacity: 0.7 }} />
              {/* Ruas */}
              <Svg style={{ position: 'absolute', top: 0, left: 0 }} width="100%" height="100%">
                {[20, 35, 50, 65, 80].map(x => (
                  <Line key={`v${x}`} x1={`${x}%`} y1="0%" x2={`${x}%`} y2="100%" stroke="white" strokeWidth={x === 35 || x === 65 ? 2.5 : 1.2} />
                ))}
                {[20, 38, 55, 72, 88].map(y => (
                  <Line key={`h${y}`} x1="0%" y1={`${y}%`} x2="100%" y2={`${y}%`} stroke="white" strokeWidth={y === 38 || y === 72 ? 2.5 : 1.2} />
                ))}
              </Svg>
              {/* Marcadores */}
              {MINI_MAP_MARKERS.map((m, i) => (
                <View key={i} style={{ position: 'absolute', left: m.left, top: m.top, marginLeft: -14, marginTop: -32, alignItems: 'center' }}>
                  <View
                    style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF', backgroundColor: m.color, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                  >
                    <PawPrint size={14} color="#FFFFFF" />
                  </View>
                  <View style={{ width: 6, height: 6, borderRadius: 3, marginTop: -2, backgroundColor: m.color }} />
                </View>
              ))}
              <View style={{ position: 'absolute', bottom: 8, left: 8, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.88)' }}>
                <Text style={{ fontSize: 10, fontWeight: '600', color: '#374151' }}>Palmas, TO</Text>
              </View>
            </Touchable>

            <View style={{ paddingHorizontal: 4, paddingTop: 12, paddingBottom: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Text display style={{ fontSize: 18, lineHeight: 20, fontWeight: '800', color: '#F97316' }}>
                13
              </Text>
              <Text display style={{ fontSize: 12, fontWeight: '700', color: '#0F172A' }}>
                animais desaparecidos perto de você
              </Text>
            </View>
          </View>
        </View>

        {/* ── ANIMAIS RECENTES ── */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827' }}>Animais Recentes</Text>
            <SeeAllLink label="Ver todos" onPress={() => navigate('animal-list')} />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingHorizontal: 16, paddingBottom: 12 }}>
            {recentAnimals.map(a => {
              const pinned = pinnedIds.has(a.id);
              return (
                <Touchable
                  key={a.id}
                  onPress={() => navigate('animal-details', { animal: a })}
                  style={{ width: 160, borderRadius: 12, overflow: 'hidden', backgroundColor: '#FFFFFF', boxShadow: '0 3px 14px rgba(15,23,42,0.08)', borderWidth: 1, borderColor: pinned ? '#FCA5A5' : '#E2E8F0' }}
                >
                  <View style={{ padding: 8, paddingBottom: 0 }}>
                    <View style={{ overflow: 'hidden', borderRadius: 8 }}>
                      <View style={{ aspectRatio: 1, overflow: 'hidden', backgroundImage: a.bg }}>
                        {pinned && (
                          <View
                            style={{ position: 'absolute', right: 8, top: 8, zIndex: 2, width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.9)', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                          >
                            <Pin size={14} color="#DC2626" fill="#FEE2E2" />
                          </View>
                        )}
                        {a.photo ? (
                          <Image source={a.photo} accessibilityLabel={a.name ?? a.species} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
                        ) : (
                          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontSize: 48 }}>{a.emoji}</Text>
                          </View>
                        )}
                      </View>
                      <View style={{ height: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: a.type === 'lost' ? '#F97316' : '#00A651' }}>
                        <Text style={{ color: '#FFFFFF', fontSize: 9, fontWeight: '700', letterSpacing: 0.45, textTransform: 'uppercase' }}>
                          {a.type === 'lost' ? 'Desaparecido' : 'Encontrado'}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View style={{ paddingHorizontal: 12, paddingTop: 10, paddingBottom: 12 }}>
                    <Text style={{ fontWeight: '700', color: '#111827', fontSize: 14, lineHeight: 17, marginBottom: 8 }}>{a.name ?? 'Sem identificação'}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 6 }}>
                      <MapPin size={12} color="#9CA3AF" />
                      <Text numberOfLines={1} style={{ flex: 1, fontSize: 11, color: '#6B7280' }}>
                        {a.neighborhood}
                      </Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <Clock size={12} color="#9CA3AF" />
                      <Text style={{ fontSize: 11, color: '#9CA3AF' }}>{a.timeAgo}</Text>
                    </View>
                  </View>
                </Touchable>
              );
            })}
          </ScrollView>
        </View>

        {/* ── CAMPANHAS E ALERTAS ── */}
        <View style={{ marginBottom: 20 }}>
          <View style={{ paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <SectionTitle>Campanhas e Alertas</SectionTitle>
            <SeeAllLink label="Ver todas" onPress={() => navigate('campaigns')} />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingHorizontal: 16, paddingBottom: 12 }}>
            {HOME_CAMPAIGNS.map(c => (
              <Touchable
                key={c.title}
                onPress={() => navigate('campaigns')}
                style={{ width: 218, borderRadius: 12, overflow: 'hidden', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE5EF', boxShadow: '0 5px 18px rgba(15,35,66,0.09)' }}
              >
                <View style={{ height: 116, overflow: 'hidden', backgroundColor: c.iconBg }}>
                  <Image source={c.image} accessibilityLabel={`Imagem da campanha ${c.title}`} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
                  <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'linear-gradient(180deg, rgba(8,22,45,0.02) 35%, rgba(8,22,45,0.72) 100%)' }} />
                  <View style={{ position: 'absolute', top: 10, left: 10, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, backgroundColor: 'rgba(8,22,45,0.68)' }}>
                    <Text style={{ fontSize: 8, fontWeight: '800', color: '#FFFFFF', textTransform: 'uppercase', letterSpacing: 0.2 }}>{c.category}</Text>
                  </View>
                  <View
                    style={{ position: 'absolute', right: 10, bottom: 10, width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', boxShadow: '0 4px 12px rgba(0,0,0,0.20)' }}
                  >
                    <Text style={{ fontSize: 16, lineHeight: 17, fontWeight: '800', color: c.iconColor }}>{c.day}</Text>
                    <Text style={{ fontSize: 8, fontWeight: '800', letterSpacing: 0.4, marginTop: 2, color: c.iconColor }}>{c.month}</Text>
                  </View>
                </View>

                <View style={{ padding: 12 }}>
                  <Text display style={{ fontWeight: '800', lineHeight: 17, minHeight: 34, color: '#172033', fontSize: 13 }}>
                    {c.title}
                  </Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 }}>
                    <MapPin size={12} color={c.iconColor} />
                    <Text numberOfLines={1} style={{ flex: 1, fontSize: 10, fontWeight: '500', color: '#64748B' }}>
                      {c.location}
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#EDF1F5' }}>
                    <Text style={{ fontSize: 9, fontWeight: '800', color: c.iconColor }}>{c.status}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                      <Text style={{ fontSize: 9, fontWeight: '700', color: '#2D5CC4' }}>Detalhes</Text>
                      <ChevronRight size={12} color="#2D5CC4" />
                    </View>
                  </View>
                </View>
              </Touchable>
            ))}
          </ScrollView>
        </View>

        {/* ── DICA DA SEMANA ── */}
        <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
          <View style={{ borderRadius: 12, padding: 20, overflow: 'hidden', backgroundImage: 'linear-gradient(140deg, #002952 0%, #003D7A 50%, #0052A3 100%)' }}>
            <View style={{ position: 'absolute', top: -38, right: -38, width: 128, height: 128, borderRadius: 64, opacity: 0.08, backgroundColor: '#FFFFFF' }} />
            <View style={{ position: 'absolute', bottom: -32, left: '50%', marginLeft: -40, width: 80, height: 80, borderRadius: 40, opacity: 0.06, backgroundColor: '#FFFFFF' }} />

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <View style={{ width: 32, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,221,51,0.2)' }}>
                  <Lightbulb size={16} color="#FDE047" />
                </View>
                <Text style={{ fontWeight: '700', color: '#FFFFFF', fontSize: 14 }}>Dica da Semana</Text>
              </View>
              <Touchable onPress={() => navigate('education')} activeScale={1} activeOpacity={0.6} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Text style={{ fontSize: 11, fontWeight: '600', color: 'rgba(255,255,255,0.6)' }}>Ver mais</Text>
                <ChevronRight size={12} color="rgba(255,255,255,0.6)" />
              </Touchable>
            </View>

            <View style={{ borderRadius: 12, padding: 12, marginBottom: 16, backgroundColor: 'rgba(255,255,255,0.08)' }}>
              <Text style={{ fontSize: 14, lineHeight: 22, color: '#DBEAFE' }}>
                Animais domésticos devem ter <Text style={{ fontWeight: '600', color: '#FFFFFF' }}>microchip e vacinação em dia</Text>. Isso facilita a identificação em caso de desaparecimento e protege contra doenças.
              </Text>
            </View>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {HOME_TIPS.map(t => (
                <Touchable
                  key={t.text}
                  onPress={() => navigate('education')}
                  activeScale={0.95}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)' }}
                >
                  <Text style={{ fontSize: 11 }}>{t.icon}</Text>
                  <Text style={{ fontSize: 11, fontWeight: '500', color: '#FFFFFF' }}>{t.text}</Text>
                </Touchable>
              ))}
            </View>
          </View>
        </View>

        {/* ── RODAPÉ INSTITUCIONAL ── */}
        <View style={{ paddingHorizontal: 16, paddingBottom: 16, paddingTop: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: '#E2E8F0' }} />
            <PawPrint size={16} color="#CBD5E1" />
            <View style={{ flex: 1, height: 1, backgroundColor: '#E2E8F0' }} />
          </View>

          <View style={{ alignItems: 'center', gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundImage: 'linear-gradient(135deg, #003D7A, #0066CC)' }}>
                <PawPrint size={20} color="#FFFFFF" />
              </View>
              <View>
                <Text display style={{ fontSize: 15, lineHeight: 16, fontWeight: '800', color: '#0F172A' }}>
                  Pet Seguro
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}>
                  <BadgeCheck size={12} color="#0066CC" />
                  <Text style={{ fontSize: 11, fontWeight: '700', color: '#0066CC' }}>SSP/TO Oficial</Text>
                </View>
              </View>
            </View>

            <Text style={{ fontSize: 13, lineHeight: 21, maxWidth: 260, textAlign: 'center', color: '#64748B' }}>
              Proteção animal e participação cidadã. Juntos pelo bem-estar dos animais do Tocantins.
            </Text>

            <Touchable onPress={() => navigate('about')} activeScale={1} activeOpacity={0.5} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: '#0066CC' }}>Saiba mais</Text>
              <ChevronRight size={14} color="#0066CC" />
            </Touchable>

            <Text style={{ fontSize: 11, marginTop: 4, color: '#94A3B8' }}>© 2026 Governo do Estado do Tocantins</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
