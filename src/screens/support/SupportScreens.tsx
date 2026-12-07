import React, { useEffect, useState } from 'react';
import { Image, Linking, ScrollView, Share, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, Line, Path, Pattern, Rect } from 'react-native-svg';
import {
  ArrowLeft, Check, CheckCircle2, ChevronRight, Clock, Globe, Heart, MapPin, MessageSquare, Navigation, Phone, Plus, Search, Share2,
  SlidersHorizontal, User, X,
} from 'lucide-react-native';
import { NavProps } from '../../navigation/types';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { FONT } from '../../theme/tokens';
import { Switch } from '../../components/ui/controls';
import { BackBar } from '../../components/shared';
import { BackButton, GradientHeader, HeaderButton } from '../../components/headers';
import { PawTexture } from '../../components/PawTexture';
import { CenterDialog } from '../animals/AnimalScreens';
import { ESTABS, Estab, SUPPORT_CATS, SUPPORT_FILTER_OPTS, useSupportFavorites } from '../../data/support';

// Porta do módulo "Rede de Apoio" (App.tsx do protótipo).

export const SUPPORT_GRADIENT = 'linear-gradient(145deg, #004D45 0%, #006D63 52%, #00897B 100%)';
const TEAL = '#00897B';

const STAR_PATH = 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';

export function StarRating({ value, size = 12 }: { value: number; size?: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(s => (
        <Svg key={s} width={size} height={size} viewBox="0 0 24 24">
          <Path d={STAR_PATH} fill={s <= Math.round(value) ? '#FBBF24' : '#E5E7EB'} />
        </Svg>
      ))}
    </View>
  );
}

function openLabel(e: Estab) {
  return e.isOpen ? (e.is24h ? 'Aberto 24h' : 'Aberto') : 'Fechado';
}

function openDirections(e: Estab) {
  Linking.openURL(`geo:0,0?q=${encodeURIComponent(e.address)}`).catch(() =>
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.address)}`).catch(() => undefined),
  );
}

function EstabThumb({ estab, size, radius = 12, emojiSize }: { estab: Estab; size: number; radius?: number; emojiSize: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: radius, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: estab.bgColor }}>
      {estab.photo ? (
        <Image source={estab.photo} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
      ) : (
        <Text style={{ fontSize: emojiSize }}>{estab.emoji}</Text>
      )}
    </View>
  );
}

export function EstabCard({ estab, isFav, onFav, onDetails }: { estab: Estab; isFav: boolean; onFav: () => void; onDetails: () => void }) {
  return (
    <Touchable
      onPress={onDetails}
      activeScale={0.985}
      accessibilityLabel={estab.name}
      style={{ flexDirection: 'row', gap: 12, height: 156, padding: 10, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE7E4', boxShadow: '0 5px 18px rgba(9,70,61,0.07)' }}
    >
      <View style={{ width: 124, height: '100%', borderRadius: 12, overflow: 'hidden', backgroundColor: estab.bgColor }}>
        {estab.photo ? (
          <Image source={estab.photo} resizeMode="cover" style={{ position: 'absolute', width: '100%', height: '100%' }} accessibilityLabel={`Fachada de ${estab.name}`} />
        ) : (
          <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 48 }}>{estab.emoji}</Text>
          </View>
        )}
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 80, backgroundImage: 'linear-gradient(to top, rgba(7,30,25,0.90), transparent)' }} />
        <Text numberOfLines={1} style={{ position: 'absolute', left: 10, right: 10, bottom: 10, fontSize: 10, fontWeight: '800', color: '#FFFFFF' }}>
          {estab.catLabel}
        </Text>
      </View>

      <View style={{ flex: 1, minWidth: 0, paddingVertical: 2, paddingRight: 28 }}>
        <Text display numberOfLines={2} style={{ minHeight: 36, fontSize: 14, lineHeight: 18, fontWeight: '800', color: '#17302B' }}>
          {estab.name}
        </Text>
        <View style={{ marginTop: 8, flexDirection: 'row', alignItems: 'flex-start', gap: 6 }}>
          <MapPin size={14} color={estab.catColor} style={{ marginTop: 2 }} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text numberOfLines={1} style={{ fontSize: 10, fontWeight: '700', color: '#526961' }}>{estab.hood}</Text>
            <Text numberOfLines={2} style={{ marginTop: 2, fontSize: 9, lineHeight: 12, color: '#8A9994' }}>{estab.address}</Text>
          </View>
        </View>
        <View style={{ marginTop: 'auto', paddingTop: 8, borderTopWidth: 1, borderColor: '#EDF2F0', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Svg width={14} height={14} viewBox="0 0 24 24">
              <Path d={STAR_PATH} fill="#FBBF24" />
            </Svg>
            <Text style={{ fontSize: 10, fontWeight: '800', color: '#4B5E57' }}>{estab.rating.toFixed(1)}</Text>
            <Text style={{ fontSize: 8, fontWeight: '600', color: '#9AA7A2' }}>({estab.reviews})</Text>
          </View>
          <Text style={{ fontSize: 9, fontWeight: '800', color: estab.isOpen ? '#00A651' : '#DC2626' }}>{openLabel(estab)}</Text>
        </View>
      </View>

      <Touchable
        onPress={onFav}
        accessibilityLabel={isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        accessibilityState={{ selected: isFav }}
        activeScale={0.9}
        style={{ position: 'absolute', top: 10, right: 10, width: 32, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: isFav ? '#FEF2F2' : '#F2F5F4' }}
      >
        <Heart size={16} color={isFav ? '#DC2626' : '#95A29D'} fill={isFav ? '#DC2626' : 'none'} />
      </Touchable>
    </Touchable>
  );
}

function RemovableChip({ label, onPress, color = '#00776B', bg = '#E4F4EF', border = '#C8E5DD' }: { label: string; onPress: () => void; color?: string; bg?: string; border?: string }) {
  return (
    <Touchable
      onPress={onPress}
      activeScale={0.95}
      accessibilityLabel={`Remover filtro ${label}`}
      style={{ height: 32, paddingHorizontal: 10, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: bg, borderWidth: 1, borderColor: border }}
    >
      <Text style={{ fontSize: 9, fontWeight: '800', color }}>{label}</Text>
      <X size={12} color={color} />
    </Touchable>
  );
}

// ─── Rede de Apoio (lista) ──────────────────────────────────────────────────

export function SupportPointsScreen({ navigate, goBack, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const [category, setCategory] = useState<string>(params?.cat ?? 'all');
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showCreateHint, setShowCreateHint] = useState(true);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [favorites, toggleFavorite] = useSupportFavorites();
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowCreateHint(false), 7000);
    return () => clearTimeout(timer);
  }, []);

  const toggleFilter = (id: string) => setActiveFilters(current => (current.includes(id) ? current.filter(f => f !== id) : [...current, id]));

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = ESTABS.filter(e => {
    if (category !== 'all' && e.catId !== category) return false;
    if (favoritesOnly && !favorites.has(e.id)) return false;
    if (normalizedQuery && ![e.name, e.hood, e.catLabel].some(v => v.toLowerCase().includes(normalizedQuery))) return false;
    if (activeFilters.includes('h24') && !e.is24h) return false;
    if (activeFilters.includes('free') && !e.isFree) return false;
    if (activeFilters.includes('emergency') && !e.is24h && e.catId !== 'emergency') return false;
    if (activeFilters.includes('home') && !e.homeVisit) return false;
    if (activeFilters.includes('gov') && !e.isGov) return false;
    if (activeFilters.includes('private') && e.isGov) return false;
    if (activeFilters.includes('castration') && e.catId !== 'castration') return false;
    if (activeFilters.includes('shelter') && e.catId !== 'shelter') return false;
    return true;
  });

  const resetFilters = () => {
    setActiveFilters([]);
    setCategory('all');
    setFavoritesOnly(false);
  };
  const clearFilters = () => {
    setQuery('');
    resetFilters();
  };

  const filterCount = activeFilters.length + (category !== 'all' ? 1 : 0) + (favoritesOnly ? 1 : 0);
  const categoryLabel = SUPPORT_CATS.find(c => c.id === category)?.label;
  const headerGlass = { borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.14)' } as const;

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F7F6' }}>
      <PawTexture />

      <GradientHeader gradient={SUPPORT_GRADIENT} style={{ zIndex: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <BackButton onPress={goBack} />
          <View>
            <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.3, color: '#94E7DC' }}>Serviços próximos</Text>
            <Text display style={{ fontSize: 21, fontWeight: '800', letterSpacing: -0.42, color: '#FFFFFF' }}>Rede de Apoio</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1, height: 44, borderRadius: 12, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', boxShadow: '0 7px 20px rgba(0,53,48,0.20)' }}>
            <Search size={16} color="#718B84" style={{ marginLeft: 14 }} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Buscar clínica, ONG ou bairro"
              placeholderTextColor="#8A9994"
              returnKeyType="search"
              style={{ flex: 1, height: 44, paddingHorizontal: 10, fontSize: 12, fontFamily: FONT.body, color: '#203A34' }}
            />
            {query.length > 0 && (
              <Touchable onPress={() => setQuery('')} accessibilityLabel="Limpar busca" style={{ width: 32, height: 32, marginRight: 6, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EEF4F2' }}>
                <X size={14} color="#678079" />
              </Touchable>
            )}
          </View>
          <Touchable
            onPress={() => setShowFilters(true)}
            accessibilityLabel="Abrir filtros"
            activeScale={0.95}
            style={{ ...headerGlass, width: 44, height: 44, backgroundColor: filterCount > 0 ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.14)' }}
          >
            <SlidersHorizontal size={18} color="#FFFFFF" />
            {filterCount > 0 && (
              <View style={{ position: 'absolute', right: -4, top: -4, minWidth: 16, height: 16, paddingHorizontal: 4, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F97316', borderWidth: 2, borderColor: '#00766B' }}>
                <Text style={{ fontSize: 8, fontWeight: '800', color: '#FFFFFF' }}>{filterCount}</Text>
              </View>
            )}
          </Touchable>
          <Touchable
            onPress={() => {
              setShowCreateHint(false);
              navigate('add-network');
            }}
            accessibilityLabel="Adicionar ponto de apoio"
            activeScale={0.95}
            style={{ ...headerGlass, width: 44, height: 44, backgroundColor: 'rgba(255,255,255,0.14)' }}
          >
            <Plus size={20} color="#FFFFFF" />
          </Touchable>
        </View>
      </GradientHeader>

      <ScrollView style={{ flex: 1, zIndex: 1 }} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 36 + insets.bottom }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {filterCount > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }} contentContainerStyle={{ gap: 8 }}>
            {category !== 'all' && <RemovableChip label={categoryLabel ?? ''} onPress={() => setCategory('all')} />}
            {favoritesOnly && <RemovableChip label="Favoritos" onPress={() => setFavoritesOnly(false)} color="#DC2626" bg="#FEF2F2" border="#FECACA" />}
            {activeFilters.map(id => {
              const option = SUPPORT_FILTER_OPTS.find(o => o.id === id);
              return option ? <RemovableChip key={id} label={option.label} onPress={() => toggleFilter(id)} /> : null;
            })}
          </ScrollView>
        )}

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
          <Text display style={{ fontSize: 18, fontWeight: '800', color: '#1B302A' }}>
            {favoritesOnly ? 'Locais favoritos' : category === 'all' ? 'Locais disponíveis' : categoryLabel}
          </Text>
          <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: '#E4F4EF' }}>
            <Text style={{ fontSize: 10, fontWeight: '800', color: '#00776B' }}>
              {filtered.length} {filtered.length === 1 ? 'local' : 'locais'}
            </Text>
          </View>
        </View>

        {filtered.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 56, paddingHorizontal: 24, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE7E4' }}>
            <View style={{ width: 56, height: 56, borderRadius: 12, marginBottom: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EAF4F1' }}>
              <Search size={24} color="#7B928B" />
            </View>
            <Text style={{ fontSize: 14, fontWeight: '800', color: '#203A34' }}>Nenhum local encontrado</Text>
            <Text style={{ marginTop: 6, fontSize: 10, color: '#8A9994' }}>Tente alterar a categoria, a busca ou os filtros.</Text>
            <Touchable onPress={clearFilters} activeScale={0.95} style={{ height: 40, paddingHorizontal: 16, marginTop: 16, borderRadius: 12, justifyContent: 'center', backgroundColor: TEAL }}>
              <Text style={{ fontSize: 10, fontWeight: '800', color: '#FFFFFF' }}>Limpar filtros</Text>
            </Touchable>
          </View>
        ) : (
          <View style={{ gap: 10 }}>
            {filtered.map(e => (
              <EstabCard key={e.id} estab={e} isFav={favorites.has(e.id)} onFav={() => toggleFavorite(e.id)} onDetails={() => navigate('support-details', { estab: e })} />
            ))}
          </View>
        )}
      </ScrollView>

      {showCreateHint && (
        <Touchable
          onPress={() => setShowCreateHint(false)}
          accessibilityLabel="Fechar dica de cadastro de ponto de apoio"
          activeScale={0.98}
          style={{ position: 'absolute', right: 16, top: insets.top + 122, zIndex: 10, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, backgroundColor: '#FFFFFF', boxShadow: '0 10px 30px rgba(0,40,35,0.32)' }}
        >
          <View style={{ position: 'absolute', top: -6, right: 14, width: 12, height: 12, transform: [{ rotate: '45deg' }], backgroundColor: '#FFFFFF' }} />
          <Text style={{ fontSize: 10, fontWeight: '800', color: '#00776B' }}>Cadastre um ponto de apoio</Text>
          <Text style={{ marginTop: 2, fontSize: 9, color: '#718096' }}>Toque no botão + para começar</Text>
        </Touchable>
      )}

      <CenterDialog visible={showFilters} onClose={() => setShowFilters(false)}>
        <ScrollView style={{ maxHeight: 620 }} contentContainerStyle={{ padding: 20 }} showsVerticalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#203A34' }}>Filtros</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {filterCount > 0 && (
                <Touchable onPress={resetFilters} activeScale={0.95}>
                  <Text style={{ fontSize: 10, fontWeight: '800', color: TEAL }}>Limpar</Text>
                </Touchable>
              )}
              <Touchable onPress={() => setShowFilters(false)} accessibilityLabel="Fechar filtros" style={{ width: 32, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F0F4F2' }}>
                <X size={16} color="#61756E" />
              </Touchable>
            </View>
          </View>

          <Text style={{ marginBottom: 8, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, color: '#8A9994' }}>Tipo de atendimento</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {SUPPORT_CATS.map(item => {
              const selected = category === item.id;
              return (
                <Touchable
                  key={item.id}
                  onPress={() => setCategory(item.id)}
                  activeScale={0.98}
                  accessibilityState={{ selected }}
                  style={{ width: '48.6%', height: 48, paddingHorizontal: 12, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1.5, borderColor: selected ? `${item.color}66` : '#E6EBE9', backgroundColor: selected ? `${item.color}18` : '#F8FAF9' }}
                >
                  <Text style={{ fontSize: 16 }}>{item.emoji}</Text>
                  <Text numberOfLines={1} style={{ flex: 1, fontSize: 10, fontWeight: '800', color: selected ? item.color : '#667A73' }}>{item.label}</Text>
                  {selected && <Check size={14} color={item.color} />}
                </Touchable>
              );
            })}
            <Touchable
              onPress={() => setFavoritesOnly(v => !v)}
              activeScale={0.98}
              accessibilityState={{ selected: favoritesOnly }}
              style={{ width: '48.6%', height: 48, paddingHorizontal: 12, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1.5, borderColor: favoritesOnly ? '#FCA5A5' : '#E6EBE9', backgroundColor: favoritesOnly ? '#FEF2F2' : '#F8FAF9' }}
            >
              <Heart size={16} color={favoritesOnly ? '#DC2626' : '#667A73'} fill={favoritesOnly ? '#FEE2E2' : 'none'} />
              <Text style={{ flex: 1, fontSize: 10, fontWeight: '800', color: favoritesOnly ? '#DC2626' : '#667A73' }}>Favoritos</Text>
              {favoritesOnly && <Check size={14} color="#DC2626" />}
            </Touchable>
          </View>

          <Text style={{ marginBottom: 4, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, color: '#8A9994' }}>Características</Text>
          <View style={{ gap: 4 }}>
            {SUPPORT_FILTER_OPTS.map(option => {
              const on = activeFilters.includes(option.id);
              return (
                <Touchable key={option.id} onPress={() => toggleFilter(option.id)} activeScale={1} accessibilityRole="switch" accessibilityState={{ checked: on }} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, paddingHorizontal: 8, borderRadius: 12, backgroundColor: on ? '#F0F9F6' : 'transparent' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <Text style={{ width: 28, textAlign: 'center', fontSize: 18 }}>{option.icon}</Text>
                    <Text style={{ fontSize: 12, fontWeight: '600', color: '#435851' }}>{option.label}</Text>
                  </View>
                  <Switch checked={on} onCheckedChange={() => toggleFilter(option.id)} />
                </Touchable>
              );
            })}
          </View>

          <Touchable onPress={() => setShowFilters(false)} activeScale={0.98} style={{ height: 48, marginTop: 20, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: TEAL, boxShadow: '0 6px 18px rgba(0,137,123,0.25)' }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: '#FFFFFF' }}>Ver {filtered.length} resultados</Text>
          </Touchable>
        </ScrollView>
      </CenterDialog>
    </View>
  );
}

/** Rotas legadas do protótipo que abrem a Rede de Apoio já filtrada. */
export const VetClinicsScreen = (props: NavProps) => <SupportPointsScreen {...props} params={{ cat: 'clinic' }} />;
export const NGOsScreen = (props: NavProps) => <SupportPointsScreen {...props} params={{ cat: 'ngo' }} />;
export const SheltersScreen = (props: NavProps) => <SupportPointsScreen {...props} params={{ cat: 'shelter' }} />;

// ─── Detalhes do local ──────────────────────────────────────────────────────

const REVIEWS = [
  { author: 'Ana M.', rating: 5, text: 'Excelente atendimento! Equipe muito atenciosa e cuidadosa com meu pet.', date: '15/06/2026', initials: 'AM' },
  { author: 'Carlos R.', rating: 4, text: 'Bom atendimento e profissionais muito cuidadosos.', date: '10/06/2026', initials: 'CR' },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <Text display style={{ marginBottom: 12, fontSize: 17, fontWeight: '800', color: '#1B302A' }}>
      {children}
    </Text>
  );
}

export function SupportDetailsScreen({ navigate, goBack, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const estab: Estab = params?.estab ?? ESTABS[0];
  const [favorites, toggleFavorite] = useSupportFavorites();
  const isFavorite = favorites.has(estab.id);

  const share = () => Share.share({ title: estab.name, message: `${estab.name} — ${estab.address}` }).catch(() => undefined);

  const features = [
    estab.isFree ? { label: 'Atendimento gratuito', color: '#008447', bg: '#EAF8F0' } : null,
    estab.isGov ? { label: 'Serviço público', color: '#475569', bg: '#F1F5F9' } : null,
    estab.is24h ? { label: 'Atendimento 24 horas', color: '#0369A1', bg: '#F0F9FF' } : null,
    estab.wildlife ? { label: 'Fauna silvestre', color: '#7C3AED', bg: '#F5F3FF' } : null,
  ].filter(Boolean) as Array<{ label: string; color: string; bg: string }>;

  const digits = (v: string) => v.replace(/\D/g, '');
  const contactRows = [
    { label: 'Telefone', value: estab.phone, Icon: Phone, url: `tel:${digits(estab.phone)}` },
    estab.whatsapp ? { label: 'WhatsApp', value: estab.whatsapp, Icon: MessageSquare, url: `https://wa.me/55${digits(estab.whatsapp)}` } : null,
    estab.website ? { label: 'Site', value: estab.website, Icon: Globe, url: `https://${estab.website.replace(/^https?:\/\//, '')}` } : null,
    estab.instagram ? { label: 'Instagram', value: estab.instagram, Icon: User, url: `https://instagram.com/${estab.instagram.replace('@', '')}` } : null,
  ].filter(Boolean) as Array<{ label: string; value: string; Icon: typeof Phone; url: string }>;

  const card = { borderRadius: 12, overflow: 'hidden', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE7E4' } as const;

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F7F6' }}>
      <GradientHeader gradient={SUPPORT_GRADIENT} paddingBottom={16} decorations={false}>
        <View style={{ position: 'absolute', top: -64, right: -48, width: 160, height: 160, borderRadius: 80, borderWidth: 1, borderColor: 'rgba(255,255,255,0.09)' }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={{ width: 88 }}>
            <BackButton onPress={goBack} />
          </View>
          <Text display numberOfLines={1} style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: '800', color: '#FFFFFF' }}>
            Detalhes do local
          </Text>
          <View style={{ width: 88, flexDirection: 'row', justifyContent: 'flex-end', gap: 8 }}>
            <HeaderButton onPress={share} label="Compartilhar estabelecimento">
              <Share2 size={17} color="#FFFFFF" />
            </HeaderButton>
            <Touchable
              onPress={() => toggleFavorite(estab.id)}
              accessibilityLabel={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              accessibilityState={{ selected: isFavorite }}
              activeScale={0.9}
              style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', backgroundColor: isFavorite ? '#FFFFFF' : 'rgba(255,255,255,0.14)' }}
            >
              <Heart size={17} color={isFavorite ? '#DC2626' : '#FFFFFF'} fill={isFavorite ? '#DC2626' : 'none'} />
            </Touchable>
          </View>
        </View>
      </GradientHeader>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 + insets.bottom }} showsVerticalScrollIndicator={false}>
        <View style={{ height: 246, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: estab.bgColor }}>
          {estab.photo ? (
            <Image source={estab.photo} resizeMode="cover" style={{ position: 'absolute', width: '100%', height: '100%' }} accessibilityLabel={`Fachada de ${estab.name}`} />
          ) : (
            <Text style={{ fontSize: 88, marginBottom: 72 }}>{estab.emoji}</Text>
          )}
          <View style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(180deg, transparent 38%, rgba(5,35,29,0.86) 100%)' }} />
          <View style={{ position: 'absolute', left: 16, right: 16, bottom: 20, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.1, color: 'rgba(255,255,255,0.7)' }}>{estab.catLabel}</Text>
              <Text display numberOfLines={2} style={{ marginTop: 4, fontSize: 23, lineHeight: 28, fontWeight: '800', letterSpacing: -0.58, color: '#FFFFFF' }}>
                {estab.name}
              </Text>
            </View>
            <View style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: estab.isOpen ? '#00A651' : '#DC2626', boxShadow: `0 5px 16px ${estab.isOpen ? 'rgba(0,166,81,0.35)' : 'rgba(220,38,38,0.35)'}` }}>
              <Text style={{ fontSize: 9, fontWeight: '800', color: '#FFFFFF' }}>{openLabel(estab).toUpperCase()}</Text>
            </View>
          </View>
        </View>

        <View style={{ paddingHorizontal: 16, paddingTop: 16, gap: 20 }}>
          {features.length > 0 && (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {features.map(f => (
                <View key={f.label} style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, backgroundColor: f.bg }}>
                  <Text style={{ fontSize: 9, fontWeight: '800', color: f.color }}>{f.label}</Text>
                </View>
              ))}
            </View>
          )}

          <View>
            <SectionTitle>Informações do local</SectionTitle>
            <View style={{ ...card, boxShadow: '0 3px 12px rgba(9,70,61,0.04)' }}>
              <Touchable onPress={() => navigate('support-map', { establishmentId: estab.id })} activeScale={0.99} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16 }}>
                <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EAF5F2' }}>
                  <MapPin size={16} color={TEAL} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4, color: '#98A59F' }}>Endereço</Text>
                  <Text style={{ marginTop: 4, fontSize: 12, lineHeight: 19, fontWeight: '800', color: '#344941' }}>{estab.address}</Text>
                  <Text style={{ marginTop: 2, fontSize: 10, color: '#83928D' }}>{estab.hood} · Palmas, TO</Text>
                </View>
                <ChevronRight size={16} color="#9AA7A2" style={{ marginTop: 8 }} />
              </Touchable>
              <View style={{ height: 1, marginHorizontal: 16, backgroundColor: '#EDF2F0' }} />
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16 }}>
                <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: estab.isOpen ? '#EAF8F0' : '#FEF2F2' }}>
                  <Clock size={16} color={estab.isOpen ? '#00A651' : '#DC2626'} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4, color: '#98A59F' }}>Funcionamento</Text>
                  <Text style={{ marginTop: 4, fontSize: 11, lineHeight: 18, fontWeight: '600', color: '#526961' }}>{estab.hours}</Text>
                </View>
              </View>
            </View>
          </View>

          {!!estab.services?.length && (
            <View>
              <SectionTitle>Serviços oferecidos</SectionTitle>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {estab.services.map(service => (
                  <View key={service} style={{ width: '48.7%', minHeight: 40, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE7E4' }}>
                    <CheckCircle2 size={14} color={estab.catColor} />
                    <Text style={{ flex: 1, fontSize: 10, lineHeight: 13, fontWeight: '700', color: '#4B6058' }}>{service}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {!!estab.specialties?.length && (
            <View>
              <Text style={{ marginBottom: 10, fontSize: 14, fontWeight: '800', color: '#2C423A' }}>Especialidades</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {estab.specialties.map(s => (
                  <View key={s} style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: estab.bgColor }}>
                    <Text style={{ fontSize: 10, fontWeight: '800', color: estab.catColor }}>{s}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {contactRows.length > 0 && (
            <View>
              <SectionTitle>Contato</SectionTitle>
              <View style={card}>
                {contactRows.map((row, index) => (
                  <React.Fragment key={row.label}>
                    <Touchable
                      onPress={() => Linking.openURL(row.url).catch(() => undefined)}
                      activeScale={0.99}
                      accessibilityLabel={`${row.label}: ${row.value}`}
                      style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12 }}
                    >
                      <View style={{ width: 32, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EAF5F2' }}>
                        <row.Icon size={16} color={TEAL} />
                      </View>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={{ fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4, color: '#9AA7A2' }}>{row.label}</Text>
                        <Text numberOfLines={1} style={{ marginTop: 2, fontSize: 11, fontWeight: '800', color: '#40564E' }}>{row.value}</Text>
                      </View>
                      <ChevronRight size={14} color="#C2CCC8" />
                    </Touchable>
                    {index < contactRows.length - 1 && <View style={{ height: 1, marginHorizontal: 16, backgroundColor: '#EDF2F0' }} />}
                  </React.Fragment>
                ))}
              </View>
            </View>
          )}

          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <Text display style={{ fontSize: 17, fontWeight: '800', color: '#1B302A' }}>Avaliações</Text>
              <Text style={{ fontSize: 10, fontWeight: '700', color: '#8A9994' }}>{estab.reviews} opiniões</Text>
            </View>
            <View style={{ gap: 10 }}>
              {REVIEWS.map(r => (
                <View key={r.author} style={{ padding: 14, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE7E4', boxShadow: '0 3px 12px rgba(9,70,61,0.04)' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
                    <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: estab.catColor }}>
                      <Text style={{ fontSize: 10, fontWeight: '800', color: '#FFFFFF' }}>{r.initials}</Text>
                    </View>
                    <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                        <Text style={{ fontSize: 11, fontWeight: '800', color: '#344941' }}>{r.author}</Text>
                        <Text style={{ fontSize: 8, color: '#A0ACA7' }}>{r.date}</Text>
                      </View>
                      <StarRating value={r.rating} size={10} />
                    </View>
                  </View>
                  <Text style={{ marginTop: 10, fontSize: 10, lineHeight: 16, color: '#687A73' }}>{r.text}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Mapa da rede ───────────────────────────────────────────────────────────

export function SupportMapScreen({ navigate, goBack, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<Estab | null>(() => ESTABS.find(e => e.id === params?.establishmentId) ?? null);
  const [cat, setCat] = useState('all');
  const visible = ESTABS.filter(e => cat === 'all' || e.catId === cat);

  return (
    <View style={{ flex: 1, backgroundColor: '#D8EEF8' }}>
      <View style={{ position: 'absolute', inset: 0 }}>
        <Svg width="100%" height="100%">
          <Defs>
            <Pattern id="support-grid" width={44} height={44} patternUnits="userSpaceOnUse">
              <Line x1="0" y1="0" x2="44" y2="0" stroke="#C4E0EC" strokeWidth={1} />
              <Line x1="0" y1="0" x2="0" y2="44" stroke="#C4E0EC" strokeWidth={1} />
            </Pattern>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#support-grid)" />
        </Svg>
        <View style={{ position: 'absolute', top: '33%', left: 0, right: 0, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.7)' }} />
        <View style={{ position: 'absolute', top: '66%', left: 0, right: 0, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.5)' }} />
        <View style={{ position: 'absolute', left: '33%', top: 0, bottom: 0, width: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.7)' }} />
        <View style={{ position: 'absolute', left: '66%', top: 0, bottom: 0, width: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.5)' }} />

        {visible.map(e => {
          const active = selected?.id === e.id;
          return (
            <Touchable
              key={e.id}
              onPress={() => setSelected(e)}
              accessibilityLabel={e.name}
              activeScale={1.1}
              style={{ position: 'absolute', left: e.mx, top: e.my, marginLeft: -20, marginTop: -46, alignItems: 'center', transform: [{ scale: active ? 1.15 : 1 }] }}
            >
              <View style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 3, borderColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', backgroundColor: e.catColor, boxShadow: `0 4px 12px ${e.catColor}66` }}>
                <Text style={{ fontSize: 17 }}>{e.catEmoji}</Text>
              </View>
              <View style={{ width: 8, height: 8, marginTop: -4, transform: [{ rotate: '45deg' }], backgroundColor: e.catColor }} />
            </Touchable>
          );
        })}
      </View>

      {/* Barra superior */}
      <View style={{ paddingTop: insets.top + 12, paddingHorizontal: 16, paddingBottom: 12, gap: 10, backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.95) 75%, transparent)' }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Touchable onPress={goBack} accessibilityLabel="Voltar" activeScale={0.9} style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}>
            <ArrowLeft size={20} color="#374151" />
          </Touchable>
          <View style={{ flex: 1, height: 44, paddingHorizontal: 16, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB', boxShadow: '0 2px 8px rgba(0,0,0,0.10)' }}>
            <Search size={16} color="#9CA3AF" />
            <Text style={{ fontSize: 14, color: '#9CA3AF' }}>Buscar no mapa...</Text>
          </View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {SUPPORT_CATS.slice(0, 7).map(sc => {
            const active = cat === sc.id;
            return (
              <Touchable
                key={sc.id}
                onPress={() => setCat(sc.id)}
                activeScale={0.95}
                accessibilityState={{ selected: active }}
                style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, borderWidth: active ? 0 : 1, borderColor: '#E5E7EB', backgroundColor: active ? sc.color : '#FFFFFF', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}
              >
                <Text style={{ fontSize: 11, fontWeight: '600', color: active ? '#FFFFFF' : '#374151' }}>
                  {sc.emoji} {sc.label}
                </Text>
              </Touchable>
            );
          })}
        </ScrollView>
        <View style={{ alignSelf: 'center', marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.10)' }}>
          <MapPin size={14} color="#6B7280" />
          <Text style={{ fontSize: 12, fontWeight: '600', color: '#374151' }}>{visible.length} pontos de apoio</Text>
        </View>
      </View>

      {/* Controles */}
      <View style={{ position: 'absolute', right: 16, bottom: (selected ? 250 : 40) + insets.bottom, gap: 8 }}>
        {['+', '−'].map(z => (
          <View key={z} style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#374151' }}>{z}</Text>
          </View>
        ))}
        <View style={{ width: 44, height: 44, marginTop: 4, marginLeft: -2, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0066CC', boxShadow: '0 4px 14px rgba(0,102,204,0.3)' }}>
          <Navigation size={20} color="#FFFFFF" />
        </View>
      </View>

      {selected && (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 20, paddingBottom: 20 + insets.bottom, borderTopLeftRadius: 24, borderTopRightRadius: 24, backgroundColor: '#FFFFFF', boxShadow: '0 -8px 30px rgba(0,0,0,0.12)' }}>
          <View style={{ alignSelf: 'center', width: 40, height: 4, borderRadius: 2, marginBottom: 16, backgroundColor: '#E5E7EB' }} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <EstabThumb estab={selected} size={56} emojiSize={30} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text numberOfLines={2} style={{ fontSize: 16, lineHeight: 20, fontWeight: '700', color: '#111827' }}>{selected.name}</Text>
              <View style={{ alignSelf: 'flex-start', marginTop: 4, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, backgroundColor: selected.catColor }}>
                <Text style={{ fontSize: 10, fontWeight: '700', color: '#FFFFFF' }}>
                  {selected.catEmoji} {selected.catLabel}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 }}>
                <StarRating value={selected.rating} size={11} />
                <Text style={{ fontSize: 12, color: '#9CA3AF' }}>{selected.distance}</Text>
                <View style={{ paddingHorizontal: 6, paddingVertical: 2, borderRadius: 999, backgroundColor: selected.isOpen ? '#DCFCE7' : '#FEE2E2' }}>
                  <Text style={{ fontSize: 10, fontWeight: '600', color: selected.isOpen ? '#166834' : '#991B1B' }}>{selected.isOpen ? 'Aberto' : 'Fechado'}</Text>
                </View>
              </View>
            </View>
            <Touchable onPress={() => setSelected(null)} accessibilityLabel="Fechar" style={{ alignSelf: 'flex-start', padding: 4 }}>
              <X size={20} color="#9CA3AF" />
            </Touchable>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 16 }}>
            <MapPin size={12} color="#6B7280" />
            <Text numberOfLines={1} style={{ flex: 1, fontSize: 12, color: '#6B7280' }}>{selected.address}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Touchable onPress={() => navigate('support-details', { estab: selected })} activeScale={0.98} style={{ flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0066CC' }}>
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#FFFFFF' }}>Ver detalhes</Text>
            </Touchable>
            <Touchable onPress={() => openDirections(selected)} activeScale={0.98} style={{ flex: 1, height: 44, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#FFF7ED' }}>
              <Navigation size={16} color="#C2410C" />
              <Text style={{ fontSize: 14, fontWeight: '700', color: '#C2410C' }}>Como chegar</Text>
            </Touchable>
          </View>
        </View>
      )}
    </View>
  );
}

// ─── Favoritos e recentes ───────────────────────────────────────────────────

export function SupportFavoritesScreen({ navigate, goBack }: NavProps) {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<'favs' | 'history'>('favs');
  const [favorites] = useSupportFavorites();
  const favEstabs = ESTABS.filter(e => favorites.has(e.id));
  const historyEstabs = ESTABS.slice(0, 5);

  const rowCard = { padding: 16, borderRadius: 12, backgroundColor: '#FFFFFF', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', flexDirection: 'row', alignItems: 'center', gap: 12 } as const;

  return (
    <View style={{ flex: 1, backgroundColor: '#F0F4F8' }}>
      <BackBar title="Favoritos e Recentes" onBack={goBack} />

      <View style={{ flexDirection: 'row', backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderColor: '#F0F2F5' }}>
        {[
          { id: 'favs' as const, label: `⭐ Favoritos (${favEstabs.length})` },
          { id: 'history' as const, label: `🕐 Recentes (${historyEstabs.length})` },
        ].map(t => (
          <Touchable key={t.id} onPress={() => setTab(t.id)} activeScale={1} accessibilityState={{ selected: tab === t.id }} style={{ flex: 1, paddingVertical: 12, alignItems: 'center' }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: tab === t.id ? '#0066CC' : '#9CA3AF' }}>{t.label}</Text>
            {tab === t.id && <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 2, borderRadius: 1, backgroundColor: '#0066CC' }} />}
          </Touchable>
        ))}
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 32 + insets.bottom, gap: 12 }} showsVerticalScrollIndicator={false}>
        {tab === 'favs' &&
          (favEstabs.length === 0 ? (
            <View style={{ alignItems: 'center', paddingVertical: 64 }}>
              <Text style={{ fontSize: 48, marginBottom: 16 }}>⭐</Text>
              <Text style={{ marginBottom: 8, fontSize: 16, fontWeight: '700', color: '#111827' }}>Sem favoritos ainda</Text>
              <Text style={{ maxWidth: 240, fontSize: 14, textAlign: 'center', color: '#9CA3AF' }}>Toque no ❤️ em qualquer estabelecimento para salvar como favorito.</Text>
            </View>
          ) : (
            favEstabs.map(e => (
              <Touchable key={e.id} onPress={() => navigate('support-details', { estab: e })} activeScale={0.98} style={rowCard}>
                <EstabThumb estab={e} size={48} emojiSize={24} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text numberOfLines={1} style={{ fontSize: 14, fontWeight: '700', color: '#111827' }}>{e.name}</Text>
                  <View style={{ alignSelf: 'flex-start', marginTop: 2, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, backgroundColor: e.catColor }}>
                    <Text style={{ fontSize: 10, fontWeight: '700', color: '#FFFFFF' }}>
                      {e.catEmoji} {e.catLabel}
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 }}>
                    <StarRating value={e.rating} size={10} />
                    <Text style={{ fontSize: 12, color: '#9CA3AF' }}>{e.distance}</Text>
                  </View>
                </View>
                <ChevronRight size={16} color="#D1D5DB" />
              </Touchable>
            ))
          ))}
        {tab === 'history' &&
          historyEstabs.map((e, i) => (
            <Touchable key={e.id} onPress={() => navigate('support-details', { estab: e })} activeScale={0.98} style={rowCard}>
              <EstabThumb estab={e} size={40} emojiSize={20} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text numberOfLines={1} style={{ fontSize: 14, fontWeight: '700', color: '#111827' }}>{e.name}</Text>
                <Text style={{ marginTop: 2, fontSize: 12, color: '#9CA3AF' }}>Visitado {i === 0 ? 'hoje' : i === 1 ? 'ontem' : `há ${i + 1} dias`}</Text>
              </View>
              <ChevronRight size={16} color="#D1D5DB" />
            </Touchable>
          ))}
      </ScrollView>
    </View>
  );
}
