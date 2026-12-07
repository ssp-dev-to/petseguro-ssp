import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Line, Rect } from 'react-native-svg';
import {
  AlertTriangle, Award, BarChart2, Building2, Check, ChevronDown, Clock, Eye, Globe, Heart,
  HeartHandshake, Home, MapPin, Megaphone, Navigation, Plus, RefreshCw, Search, Shield,
  SlidersHorizontal, Stethoscope, TrendingUp, X,
} from 'lucide-react-native';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { LoadingSpinner, Switch } from '../../components/ui/controls';
import { FocusStatusBar } from '../../components/ui/FocusStatusBar';
import { NavProps } from '../../navigation/types';
import { FONT } from '../../theme/tokens';

// Porta de MapScreen (src/app/App.tsx do protótipo).
// O mapa continua ilustrativo, como no protótipo; a integração com um
// provedor de mapas real (ex.: Google Maps) fica para uma etapa futura.

type MarkerType =
  | 'complaint' | 'lost' | 'found' | 'clinic' | 'hospital' | 'ngo' | 'shelter'
  | 'feeding' | 'vaccination' | 'castration' | 'event';

interface MapMarker {
  id: string;
  type: MarkerType;
  title: string;
  address: string;
  distance: string;
  date?: string;
  status?: string;
  x: `${number}%`;
  y: `${number}%`;
  urgent?: boolean;
  emoji: string;
  bg: string;
}

const LAYER_CONFIG: Record<MarkerType, { label: string; color: string; Icon: typeof Search; group: string }> = {
  complaint: { label: 'Denúncias', color: '#DC2626', Icon: AlertTriangle, group: 'Ocorrências' },
  lost: { label: 'Desaparecidos', color: '#F97316', Icon: Search, group: 'Ocorrências' },
  found: { label: 'Encontrados', color: '#00A651', Icon: Check, group: 'Ocorrências' },
  clinic: { label: 'Clínicas Vet.', color: '#0066CC', Icon: Stethoscope, group: 'Apoio' },
  hospital: { label: 'Hospitais Vet.', color: '#1D4ED8', Icon: Building2, group: 'Apoio' },
  ngo: { label: 'ONGs', color: '#7C3AED', Icon: HeartHandshake, group: 'Apoio' },
  shelter: { label: 'Abrigos', color: '#0891B2', Icon: Home, group: 'Apoio' },
  feeding: { label: 'Pontos Alimentação', color: '#D97706', Icon: Heart, group: 'Apoio' },
  vaccination: { label: 'Vacinação', color: '#059669', Icon: Shield, group: 'Campanhas' },
  castration: { label: 'Castração', color: '#BE185D', Icon: Award, group: 'Campanhas' },
  event: { label: 'Eventos', color: '#CA8A04', Icon: Megaphone, group: 'Campanhas' },
};

const MAP_MARKERS: MapMarker[] = [
  { id: 'd1', type: 'complaint', title: 'Maus-tratos — Cão', address: 'Quadra 210 Sul, Palmas', distance: '0,3 km', date: 'há 2h', status: 'Em análise', x: '28%', y: '32%', urgent: true, emoji: '⚠️', bg: '#FEE2E2' },
  { id: 'd2', type: 'complaint', title: 'Abandono em via pública', address: 'Av. JK, Palmas Norte', distance: '1,1 km', date: 'há 5h', status: 'Aberta', x: '62%', y: '22%', emoji: '⚠️', bg: '#FEE2E2' },
  { id: 'd3', type: 'complaint', title: 'Comércio ilegal', address: 'Feira da 304 Sul', distance: '2,2 km', date: 'há 1d', status: 'Em análise', x: '18%', y: '58%', emoji: '⚠️', bg: '#FEE2E2' },
  { id: 'l1', type: 'lost', title: 'Rex — Labrador amarelo', address: 'Quadra 304 Sul', distance: '0,8 km', date: 'há 1d', status: 'Desaparecido', x: '44%', y: '62%', urgent: true, emoji: '🐕', bg: '#FFF7ED' },
  { id: 'l2', type: 'lost', title: 'Mia — Gata persa', address: 'Plano Diretor Norte', distance: '1,4 km', date: 'há 3d', status: 'Desaparecido', x: '72%', y: '48%', emoji: '🐈', bg: '#FFF7ED' },
  { id: 'f1', type: 'found', title: 'Gata laranja s/ coleira', address: 'Jardim Taquari, Palmas', distance: '0,6 km', date: 'há 3h', status: 'Encontrado', x: '54%', y: '38%', emoji: '🐱', bg: '#F0FDF4' },
  { id: 'f2', type: 'found', title: 'Cão de médio porte', address: 'Palmas Sul, Q406', distance: '2,0 km', date: 'há 2d', status: 'Encontrado', x: '35%', y: '75%', emoji: '🐶', bg: '#F0FDF4' },
  { id: 'c1', type: 'clinic', title: 'Clínica VetAmigos', address: 'Q210 Sul · (63) 3213-0000', distance: '0,8 km', status: 'Aberta', x: '58%', y: '20%', emoji: '🏥', bg: '#EFF6FF' },
  { id: 'h1', type: 'hospital', title: 'Hospital Vet. UNITINS', address: 'NS-15, Bloco Universitário', distance: '2,1 km', status: '24h', x: '80%', y: '30%', emoji: '🏨', bg: '#EFF6FF' },
  { id: 'n1', type: 'ngo', title: 'ONG Patinhas Unidas', address: 'Palmas Sul', distance: '1,3 km', status: 'Ativa', x: '20%', y: '72%', emoji: '💜', bg: '#F5F3FF' },
  { id: 's1', type: 'shelter', title: 'Abrigo Municipal', address: 'Av. LO-27, Palmas', distance: '3,2 km', status: '32 animais', x: '84%', y: '62%', emoji: '🏠', bg: '#F0F9FF' },
  { id: 'v1', type: 'vaccination', title: 'Vacinação Antirrábica', address: 'Praça dos Girassóis', distance: '0,5 km', date: '22/06', status: 'Ativa', x: '48%', y: '82%', emoji: '💉', bg: '#F0FDF4' },
  { id: 'e1', type: 'event', title: 'Feira de Adoção', address: 'Praça Central, Palmas', distance: '0,9 km', date: '29/06', status: 'Confirmada', x: '66%', y: '70%', emoji: '🎪', bg: '#FEFCE8' },
];

const TIMELINE_OPTIONS = [
  { id: 'today', label: 'Hoje' },
  { id: '7d', label: '7 dias' },
  { id: '30d', label: '30 dias' },
  { id: '90d', label: '90 dias' },
  { id: 'all', label: 'Todo período' },
];

const INTEL_STATS = [
  { label: 'Ocorrências', value: '47', color: '#0066CC', Icon: BarChart2 },
  { label: 'Denúncias', value: '18', color: '#DC2626', Icon: AlertTriangle },
  { label: 'Desaparecidos', value: '12', color: '#F97316', Icon: Search },
  { label: 'Encontrados', value: '9', color: '#00A651', Icon: Check },
  { label: 'Campanhas', value: '5', color: '#7C3AED', Icon: Megaphone },
  { label: 'Pontos apoio', value: '23', color: '#0891B2', Icon: Building2 },
];

const ALL_LAYERS = Object.keys(LAYER_CONFIG) as MarkerType[];
const cfg = (type: MarkerType) => LAYER_CONFIG[type];

function SheetHandle() {
  return (
    <View style={{ alignItems: 'center', paddingTop: 12, paddingBottom: 4 }}>
      <View style={{ width: 40, height: 4, borderRadius: 999, backgroundColor: '#E5E7EB' }} />
    </View>
  );
}

export function MapScreen({ navigate }: NavProps) {
  const insets = useSafeAreaInsets();
  const { height: winH } = useWindowDimensions();
  const [activeLayers, setActiveLayers] = useState<MarkerType[]>(ALL_LAYERS);
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  const [showLayerSheet, setShowLayerSheet] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showIntel, setShowIntel] = useState(false);
  const [showList, setShowList] = useState(false);
  const [timeline, setTimeline] = useState('7d');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapType, setMapType] = useState<'street' | 'satellite'>('street');
  const [isLoading, setIsLoading] = useState(false);

  const sat = mapType === 'satellite';

  const toggleLayer = (type: MarkerType) =>
    setActiveLayers(prev => (prev.includes(type) ? prev.filter(l => l !== type) : [...prev, type]));

  const q = searchQuery.toLowerCase();
  const visibleMarkers = MAP_MARKERS.filter(
    m => activeLayers.includes(m.type) && (q === '' || m.title.toLowerCase().includes(q) || m.address.toLowerCase().includes(q)),
  );

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1200);
  };

  const controls = [
    { Icon: Navigation, action: () => {}, color: '#0066CC', title: 'Minha localização' },
    { Icon: Globe, action: () => setMapType(t => (t === 'street' ? 'satellite' : 'street')), color: sat ? '#F97316' : '#374151', title: 'Tipo de mapa' },
    { Icon: TrendingUp, action: () => setShowHeatmap(h => !h), color: showHeatmap ? '#DC2626' : '#374151', title: 'Mapa de calor' },
    { Icon: BarChart2, action: () => { setShowIntel(p => !p); setShowList(false); }, color: showIntel ? '#0066CC' : '#374151', title: 'Inteligência' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#000000' }}>
      <FocusStatusBar style="dark" />

      {/* ── MAPA BASE ── */}
      <Pressable
        style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}
        onPress={() => {
          setSelectedMarker(null);
          setShowLayerSheet(false);
        }}
        accessibilityRole="none"
      >
        <View
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundImage: sat
                ? 'linear-gradient(160deg,#1a2e1a 0%,#243824 30%,#1e2e1e 60%,#162416 100%)'
                : 'linear-gradient(170deg,#E8EEF5 0%,#EDF1F7 40%,#E4EAF3 100%)',
            },
          ]}
        />
        {/* Lago de Palmas */}
        <View style={{ position: 'absolute', right: 0, top: 0, width: '22%', height: '55%', backgroundColor: sat ? '#0D47A1' : '#90CAF9', borderBottomLeftRadius: 120, opacity: 0.85 }} />
        {/* Áreas verdes */}
        <View style={{ position: 'absolute', left: '10%', top: '40%', width: '14%', height: '10%', borderRadius: 999, opacity: 0.7, backgroundColor: sat ? '#2D5A27' : '#C8E6C9' }} />
        <View style={{ position: 'absolute', left: '55%', top: '55%', width: '10%', height: '7%', borderRadius: 999, opacity: 0.6, backgroundColor: sat ? '#2D5A27' : '#C8E6C9' }} />

        {/* Malha viária */}
        <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
          {[15, 25, 35, 45, 55, 65, 75, 85].map(x => (
            <Line key={`v${x}`} x1={`${x}%`} y1="0%" x2={`${x}%`} y2="100%" stroke={sat ? 'rgba(255,255,255,0.12)' : 'white'} strokeWidth={x % 20 === 15 ? 2.5 : 1.2} />
          ))}
          {[12, 22, 32, 42, 52, 62, 72, 82, 92].map(y => (
            <Line key={`h${y}`} x1="0%" y1={`${y}%`} x2="100%" y2={`${y}%`} stroke={sat ? 'rgba(255,255,255,0.12)' : 'white'} strokeWidth={y % 20 === 12 ? 2.5 : 1.2} />
          ))}
          <Line x1="0%" y1="5%" x2="100%" y2="40%" stroke={sat ? 'rgba(255,200,100,0.3)' : '#FFD54F'} strokeWidth={3} />
          <Line x1="5%" y1="0%" x2="40%" y2="100%" stroke={sat ? 'rgba(255,200,100,0.25)' : '#FFD54F'} strokeWidth={2.5} />
          {[20, 40, 60, 80].flatMap(x =>
            [20, 40, 60, 80].map(y => (
              <Rect key={`sq${x}${y}`} x={`${x - 6}%`} y={`${y - 4}%`} width="10%" height="7%" fill={sat ? 'rgba(255,255,255,0.04)' : 'rgba(200,210,230,0.4)'} rx={2} />
            )),
          )}
        </Svg>

        {/* Mapa de calor */}
        {showHeatmap && (
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              {
                opacity: 0.55,
                mixBlendMode: 'multiply',
                backgroundImage: [
                  'radial-gradient(ellipse 18% 12% at 28% 32%, rgba(220,38,38,0.9) 0%, transparent 100%)',
                  'radial-gradient(ellipse 14% 10% at 18% 58%, rgba(220,38,38,0.7) 0%, transparent 100%)',
                  'radial-gradient(ellipse 12% 8% at 62% 22%, rgba(249,115,22,0.6) 0%, transparent 100%)',
                  'radial-gradient(ellipse 10% 7% at 44% 62%, rgba(249,115,22,0.5) 0%, transparent 100%)',
                  'radial-gradient(ellipse 8% 6% at 72% 48%, rgba(250,204,21,0.5) 0%, transparent 100%)',
                ].join(','),
              },
            ]}
          />
        )}

        {/* Marcadores */}
        {visibleMarkers.map(m => {
          const c = cfg(m.type);
          const isSelected = selectedMarker?.id === m.id;
          return (
            <Touchable
              key={m.id}
              onPress={() => {
                setSelectedMarker(isSelected ? null : m);
                setShowList(false);
              }}
              accessibilityLabel={m.title}
              activeScale={1.1}
              style={{ position: 'absolute', left: m.x, top: m.y, marginLeft: -18, marginTop: -42, zIndex: isSelected ? 20 : 10 }}
            >
              <View style={{ alignItems: 'center', transform: [{ scale: isSelected ? 1.2 : 1 }] }}>
                {m.urgent && !isSelected && (
                  <View style={{ position: 'absolute', top: -9, width: 54, height: 54, borderRadius: 27, opacity: 0.25, backgroundColor: c.color }} />
                )}
                <View
                  style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF', backgroundColor: c.color, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)' }}
                >
                  <Text style={{ fontSize: 15 }}>{m.emoji}</Text>
                </View>
                <View
                  style={{ width: 0, height: 0, marginTop: -1, borderLeftWidth: 5, borderRightWidth: 5, borderTopWidth: 7, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: c.color }}
                />
              </View>
            </Touchable>
          );
        })}

        {/* Localização atual */}
        <View style={{ position: 'absolute', left: '48%', top: '50%', marginLeft: -10, marginTop: -10, zIndex: 15 }}>
          <View style={{ position: 'absolute', top: -10, left: -10, width: 40, height: 40, borderRadius: 20, opacity: 0.2, backgroundColor: '#0066CC' }} />
          <View style={{ width: 20, height: 20, borderRadius: 10, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#0066CC' }} />
          </View>
        </View>
      </Pressable>

      {/* ── BUSCA ── */}
      <View pointerEvents="box-none" style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30, paddingHorizontal: 12, paddingTop: insets.top + 12 }}>
        <View
          style={{ backgroundColor: '#FFFFFF', borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, height: 48, boxShadow: '0 4px 20px rgba(0,0,0,0.18)' }}
        >
          <Search size={16} color="#9CA3AF" />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Buscar endereço, animal, clínica, ONG..."
            placeholderTextColor="#9CA3AF"
            style={{ flex: 1, fontSize: 14, color: '#1F2937', fontFamily: FONT.body, paddingVertical: 0 }}
          />
          {searchQuery ? (
            <Touchable onPress={() => setSearchQuery('')} hitSlop={8} accessibilityLabel="Limpar busca">
              <X size={16} color="#9CA3AF" />
            </Touchable>
          ) : (
            <Touchable
              onPress={() => setShowLayerSheet(true)}
              accessibilityLabel="Camadas do mapa"
              style={{ width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F0FB' }}
            >
              <SlidersHorizontal size={14} color="#0066CC" />
            </Touchable>
          )}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6, paddingTop: 8, paddingBottom: 4 }}>
          {TIMELINE_OPTIONS.map(t => (
            <Touchable
              key={t.id}
              onPress={() => setTimeline(t.id)}
              activeScale={0.95}
              style={{ paddingHorizontal: 12, height: 28, borderRadius: 999, justifyContent: 'center', backgroundColor: timeline === t.id ? '#0066CC' : 'rgba(255,255,255,0.92)', boxShadow: '0 1px 4px rgba(0,0,0,0.12)' }}
            >
              <Text style={{ fontSize: 12, fontWeight: '600', color: timeline === t.id ? '#FFFFFF' : '#374151' }}>{t.label}</Text>
            </Touchable>
          ))}
        </ScrollView>
      </View>

      {/* ── CONTROLES À DIREITA ── */}
      <View style={{ position: 'absolute', right: 12, top: insets.top + 100, zIndex: 30, gap: 8 }}>
        {controls.map(btn => (
          <Touchable
            key={btn.title}
            onPress={btn.action}
            accessibilityLabel={btn.title}
            activeScale={0.9}
            style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', boxShadow: '0 2px 12px rgba(0,0,0,0.18)' }}
          >
            <btn.Icon size={16} color={btn.color} />
          </Touchable>
        ))}
        <Touchable
          onPress={handleRefresh}
          accessibilityLabel="Atualizar"
          activeScale={0.9}
          style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', boxShadow: '0 2px 12px rgba(0,0,0,0.18)' }}
        >
          {isLoading ? <LoadingSpinner color="#374151" /> : <RefreshCw size={16} color="#374151" />}
        </Touchable>

        <View style={{ marginTop: 4, borderRadius: 12, overflow: 'hidden', backgroundColor: '#FFFFFF', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}>
          <Touchable accessibilityLabel="Aproximar" activeScale={1} activeOpacity={0.6} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
            <Plus size={16} color="#4B5563" />
          </Touchable>
          <Touchable accessibilityLabel="Afastar" activeScale={1} activeOpacity={0.6} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 20, fontWeight: '300', color: '#4B5563', lineHeight: 22 }}>−</Text>
          </Touchable>
        </View>
      </View>

      {/* ── FAB nova ocorrência ── */}
      {!selectedMarker && !showLayerSheet && (
        <Touchable
          onPress={() => navigate('new-complaint')}
          accessibilityLabel="Nova denúncia"
          activeScale={0.9}
          style={{
            position: 'absolute',
            zIndex: 30,
            bottom: showIntel ? 216 : showList ? 166 : 24,
            right: 16,
            width: 52,
            height: 52,
            borderRadius: 16,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundImage: 'linear-gradient(135deg,#DC2626,#991B1B)',
            boxShadow: '0 6px 20px rgba(220,38,38,0.45)',
          }}
        >
          <Plus size={24} color="#FFFFFF" />
        </Touchable>
      )}

      {/* ── PÍLULA DA LISTA ── */}
      {!selectedMarker && !showLayerSheet && !showList && !showIntel && (
        <View pointerEvents="box-none" style={{ position: 'absolute', bottom: 32, left: 0, right: 0, alignItems: 'center', zIndex: 30 }}>
          <Touchable
            onPress={() => {
              setShowList(l => !l);
              setShowIntel(false);
            }}
            activeScale={0.95}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, height: 36, borderRadius: 999, backgroundColor: '#FFFFFF', boxShadow: '0 2px 12px rgba(0,0,0,0.18)' }}
          >
            <Text style={{ fontSize: 12, fontWeight: '600', color: '#374151' }}>{visibleMarkers.length} ocorrências</Text>
            <ChevronDown size={14} color="#6B7280" />
          </Touchable>
        </View>
      )}

      {/* ── CARD DO MARCADOR SELECIONADO ── */}
      {selectedMarker && (
        <View style={{ position: 'absolute', zIndex: 40, left: 12, right: 12, bottom: 16, borderRadius: 24, overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.22)' }}>
          <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12, flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, backgroundColor: cfg(selectedMarker.type).color }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
              <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 20 }}>{selectedMarker.emoji}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '700', color: '#FFFFFF', fontSize: 14, lineHeight: 17 }}>{selectedMarker.title}</Text>
                <Text style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, marginTop: 2 }}>{cfg(selectedMarker.type).label}</Text>
              </View>
            </View>
            <Touchable onPress={() => setSelectedMarker(null)} accessibilityLabel="Fechar" style={{ padding: 4, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.2)' }}>
              <X size={16} color="#FFFFFF" />
            </Touchable>
          </View>

          <View style={{ backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 12 }}>
            <View style={{ flexDirection: 'row', gap: 12, marginBottom: 12 }}>
              {[
                { Icon: MapPin, label: 'Endereço', val: selectedMarker.address },
                { Icon: Navigation, label: 'Distância', val: selectedMarker.distance },
                { Icon: Clock, label: selectedMarker.date ? 'Data' : 'Status', val: selectedMarker.date ?? selectedMarker.status ?? '—' },
              ].map(info => (
                <View key={info.label} style={{ flex: 1, borderRadius: 12, padding: 8, backgroundColor: selectedMarker.bg }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                    <info.Icon size={14} color={cfg(selectedMarker.type).color} />
                    <Text style={{ fontSize: 10, fontWeight: '500', color: cfg(selectedMarker.type).color }}>{info.label}</Text>
                  </View>
                  <Text style={{ fontSize: 11, color: '#374151', fontWeight: '600', lineHeight: 14 }}>{info.val}</Text>
                </View>
              ))}
            </View>

            {selectedMarker.status && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: cfg(selectedMarker.type).color }} />
                <Text style={{ fontSize: 12, color: '#6B7280' }}>Status:</Text>
                <Text style={{ fontSize: 12, fontWeight: '600', color: '#1F2937' }}>{selectedMarker.status}</Text>
              </View>
            )}

            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Touchable
                activeScale={0.95}
                style={{ flex: 1, height: 40, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 2, borderColor: cfg(selectedMarker.type).color }}
              >
                <Navigation size={14} color={cfg(selectedMarker.type).color} />
                <Text style={{ fontSize: 12, fontWeight: '600', color: cfg(selectedMarker.type).color }}>Rota · {selectedMarker.distance}</Text>
              </Touchable>
              {selectedMarker.type !== 'complaint' && (
                <Touchable
                  onPress={() => {
                    const type = selectedMarker.type;
                    setSelectedMarker(null);
                    navigate(type === 'lost' || type === 'found' ? 'animal-details' : 'support-points');
                  }}
                  activeScale={0.95}
                  style={{ flex: 1, height: 40, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: cfg(selectedMarker.type).color }}
                >
                  <Eye size={14} color="#FFFFFF" />
                  <Text style={{ fontSize: 12, fontWeight: '700', color: '#FFFFFF' }}>Ver detalhes</Text>
                </Touchable>
              )}
            </View>
          </View>
        </View>
      )}

      {/* ── PAINEL DE INTELIGÊNCIA ── */}
      {showIntel && !selectedMarker && (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 35, borderTopLeftRadius: 24, borderTopRightRadius: 24, backgroundColor: '#FFFFFF', boxShadow: '0 -4px 32px rgba(0,0,0,0.18)' }}>
          <SheetHandle />
          <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <BarChart2 size={16} color="#0066CC" />
                <Text style={{ fontSize: 14, fontWeight: '700', color: '#111827' }}>Inteligência Territorial</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, backgroundColor: '#E8F0FB' }}>
                  <Text style={{ fontSize: 10, fontWeight: '600', color: '#0066CC' }}>Atualizado agora</Text>
                </View>
                <Touchable onPress={() => setShowIntel(false)} hitSlop={8} accessibilityLabel="Fechar painel">
                  <X size={16} color="#9CA3AF" />
                </Touchable>
              </View>
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              {INTEL_STATS.map(s => (
                <View key={s.label} style={{ width: '31.5%', borderRadius: 12, padding: 12, alignItems: 'center', backgroundColor: `${s.color}12` }}>
                  <s.Icon size={16} color={s.color} style={{ marginBottom: 4 }} />
                  <Text style={{ fontSize: 18, lineHeight: 20, fontWeight: '700', color: s.color }}>{s.value}</Text>
                  <Text style={{ fontSize: 10, color: '#6B7280', marginTop: 4 }}>{s.label}</Text>
                </View>
              ))}
            </View>
            {showHeatmap && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 12, backgroundColor: '#F9FAFB' }}>
                <Text style={{ fontSize: 11, color: '#6B7280' }}>Intensidade:</Text>
                <View style={{ flex: 1, height: 8, borderRadius: 999, backgroundImage: 'linear-gradient(90deg,#22C55E,#FCD34D,#EF4444)' }} />
                <Text style={{ fontSize: 10, color: '#9CA3AF' }}>Baixa</Text>
                <Text style={{ fontSize: 10, color: '#9CA3AF' }}>Alta</Text>
              </View>
            )}
          </View>
        </View>
      )}

      {/* ── LISTA DE OCORRÊNCIAS ── */}
      {showList && !selectedMarker && (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 35, maxHeight: winH * 0.45, borderTopLeftRadius: 24, borderTopRightRadius: 24, backgroundColor: '#FFFFFF', boxShadow: '0 -4px 32px rgba(0,0,0,0.18)' }}>
          <SheetHandle />
          <View style={{ paddingHorizontal: 16, paddingBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#111827' }}>Ocorrências próximas</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Text style={{ fontSize: 12, color: '#9CA3AF' }}>{visibleMarkers.length} registros</Text>
              <Touchable onPress={() => setShowList(false)} hitSlop={8} accessibilityLabel="Fechar lista">
                <X size={16} color="#9CA3AF" />
              </Touchable>
            </View>
          </View>
          <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }} showsVerticalScrollIndicator={false}>
            {visibleMarkers.map(m => {
              const c = cfg(m.type);
              return (
                <Touchable
                  key={m.id}
                  onPress={() => {
                    setSelectedMarker(m);
                    setShowList(false);
                  }}
                  activeScale={0.99}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 4, borderBottomWidth: 1, borderBottomColor: '#F9FAFB' }}
                >
                  <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: `${c.color}18` }}>
                    <Text style={{ fontSize: 16 }}>{m.emoji}</Text>
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text numberOfLines={1} style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>{m.title}</Text>
                    <Text numberOfLines={1} style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{m.address}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end', gap: 4 }}>
                    <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, backgroundColor: `${c.color}18` }}>
                      <Text style={{ fontSize: 10, fontWeight: '700', color: c.color }}>{c.label}</Text>
                    </View>
                    <Text style={{ fontSize: 10, color: '#9CA3AF' }}>{m.distance}</Text>
                  </View>
                </Touchable>
              );
            })}
          </ScrollView>
        </View>
      )}

      {/* ── CAMADAS DO MAPA ── */}
      {showLayerSheet && (
        <>
          <Pressable style={[StyleSheet.absoluteFill, { zIndex: 40, backgroundColor: 'rgba(0,0,0,0.3)' }]} onPress={() => setShowLayerSheet(false)} accessibilityLabel="Fechar camadas" />
          <View style={{ position: 'absolute', zIndex: 50, left: 0, right: 0, bottom: 0, borderTopLeftRadius: 24, borderTopRightRadius: 24, backgroundColor: '#FFFFFF', boxShadow: '0 -4px 40px rgba(0,0,0,0.2)' }}>
            <SheetHandle />
            <View style={{ paddingHorizontal: 20, paddingBottom: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#111827' }}>Camadas do Mapa</Text>
              <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                <Touchable onPress={() => setActiveLayers(ALL_LAYERS)} activeScale={1} activeOpacity={0.6}>
                  <Text style={{ fontSize: 12, fontWeight: '600', color: '#0066CC' }}>Todas</Text>
                </Touchable>
                <Text style={{ color: '#D1D5DB' }}>|</Text>
                <Touchable onPress={() => setActiveLayers([])} activeScale={1} activeOpacity={0.6}>
                  <Text style={{ fontSize: 12, fontWeight: '600', color: '#9CA3AF' }}>Nenhuma</Text>
                </Touchable>
              </View>
            </View>

            <ScrollView style={{ maxHeight: winH * 0.55 }} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 8 }} showsVerticalScrollIndicator={false}>
              {(['Ocorrências', 'Apoio', 'Campanhas'] as const).map(group => {
                const groupLayers = ALL_LAYERS.filter(l => cfg(l).group === group);
                return (
                  <View key={group} style={{ marginBottom: 16 }}>
                    <Text style={{ fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.55, color: '#9CA3AF', marginBottom: 8 }}>{group}</Text>
                    {groupLayers.map((layerId, i) => {
                      const c = cfg(layerId);
                      const active = activeLayers.includes(layerId);
                      const count = MAP_MARKERS.filter(m => m.type === layerId).length;
                      return (
                        <Touchable
                          key={layerId}
                          onPress={() => toggleLayer(layerId)}
                          activeScale={0.99}
                          accessibilityRole="checkbox"
                          accessibilityState={{ checked: active }}
                          style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 4, borderBottomWidth: i < groupLayers.length - 1 ? 1 : 0, borderBottomColor: '#F3F4F6' }}
                        >
                          <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: active ? `${c.color}18` : '#F9FAFB' }}>
                            <c.Icon size={14} color={active ? c.color : '#9CA3AF'} />
                          </View>
                          <Text style={{ flex: 1, fontSize: 14, fontWeight: '500', color: active ? '#111827' : '#9CA3AF' }}>{c.label}</Text>
                          {count > 0 && (
                            <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, marginRight: 8, backgroundColor: active ? `${c.color}18` : '#F3F4F6' }}>
                              <Text style={{ fontSize: 11, fontWeight: '600', color: active ? c.color : '#9CA3AF' }}>{count}</Text>
                            </View>
                          )}
                          <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center', borderColor: active ? c.color : '#D1D5DB', backgroundColor: active ? c.color : '#FFFFFF' }}>
                            {active && <Check size={12} color="#FFFFFF" />}
                          </View>
                        </Touchable>
                      );
                    })}
                  </View>
                );
              })}
            </ScrollView>

            <View style={{ marginHorizontal: 20, marginBottom: 24, padding: 16, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#F0F4F8' }}>
              <TrendingUp size={20} color="#4B5563" />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>Mapa de Calor</Text>
                <Text style={{ fontSize: 11, color: '#6B7280' }}>Visualize concentração de ocorrências</Text>
              </View>
              <Switch checked={showHeatmap} onCheckedChange={setShowHeatmap} />
            </View>
          </View>
        </>
      )}

      {/* ── CARREGANDO ── */}
      {isLoading && (
        <View style={[StyleSheet.absoluteFill, { zIndex: 50, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.15)' }]}>
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 20, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', gap: 12, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
            <LoadingSpinner size="md" />
            <Text style={{ fontSize: 14, fontWeight: '500', color: '#374151' }}>Atualizando mapa…</Text>
          </View>
        </View>
      )}
    </View>
  );
}
