import React, { useEffect, useRef, useState } from 'react';
import { Alert, Image, Linking, Modal, Pressable, ScrollView, Share, TextInput, View } from 'react-native';
import type { ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AlertTriangle, Calendar, Camera, Check, CheckCircle, ChevronRight, Clock, Edit2, Eye, Filter, Lightbulb, MapPin,
  MessageSquare, Navigation, PawPrint, Phone, PhoneCall, Pin, Search, Share2, Shield, Sparkles, Star, Trash2, User, X,
} from 'lucide-react-native';
import { NavProps, Screen } from '../../navigation/types';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { Button } from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui/Input';
import { Switch } from '../../components/ui/controls';
import { BackButton, GradientHeader, HeaderButton } from '../../components/headers';
import { FieldLabel, FormCard, FormHeader, InfoNote, MapPlaceholder, OptionGroup, PhotoField } from '../../components/forms';
import { AnimalRecord, MOCK_FOUND, MOCK_LOST, orderAnimals } from '../../data/animals';
import { usePinnedAnimals } from '../../data/pinnedAnimals';
import { usePhotoPicker } from '../../lib/usePhotoPicker';
import { FONT } from '../../theme/tokens';

// Porta de src/app/screens/AnimalScreens.tsx do protótipo (perdidos e encontrados).

const ORANGE = '#F97316';
const GREEN = '#00A651';
const todayBR = () => new Date().toLocaleDateString('pt-BR');

// ─── Card ───────────────────────────────────────────────────────────────────

export function AnimalCard({
  animal,
  navigate,
  pinned = false,
  onTogglePinned,
}: {
  animal: AnimalRecord;
  navigate: (s: Screen, p?: Record<string, any>) => void;
  pinned?: boolean;
  onTogglePinned?: () => void;
}) {
  const isLost = animal.type === 'lost';
  const accentColor = isLost ? ORANGE : GREEN;

  return (
    <View style={{ borderRadius: 12, overflow: 'hidden', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E1E7EF', boxShadow: '0 4px 16px rgba(15,35,66,0.07)' }}>
      <Touchable
        onPress={() => navigate('animal-details', { animal })}
        activeScale={1}
        activeOpacity={0.75}
        style={{ flexDirection: 'row', gap: 10, padding: 8 }}
      >
        <View style={{ width: 96, height: 96, borderRadius: 12, overflow: 'hidden', backgroundImage: animal.bg }}>
          {animal.photo ? (
            <Image source={animal.photo} accessibilityLabel={animal.name ?? animal.species} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
          ) : (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 36 }}>{animal.emoji}</Text>
            </View>
          )}
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: accentColor }}>
            <Text style={{ fontSize: 8, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.6, color: '#FFFFFF' }}>
              {isLost ? 'Desaparecido' : 'Encontrado'}
            </Text>
          </View>
        </View>

        <View style={{ flex: 1, minWidth: 0, paddingVertical: 4, paddingRight: 24 }}>
          <Text display numberOfLines={1} style={{ fontSize: 14, fontWeight: '800', color: '#172033' }}>
            {animal.name ?? 'Sem identificação'}
          </Text>
          <Text numberOfLines={1} style={{ marginTop: 2, fontSize: 10, fontWeight: '500', color: '#718096' }}>
            {animal.species} · {animal.breed}
          </Text>
          <View style={{ marginTop: 10, gap: 6 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <MapPin size={12} color={accentColor} />
              <Text numberOfLines={1} style={{ flex: 1, fontSize: 10, fontWeight: '600', color: '#526176' }}>{animal.neighborhood}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Clock size={12} color="#94A3B8" />
              <Text style={{ fontSize: 9, fontWeight: '500', color: '#718096' }}>{animal.timeAgo}</Text>
            </View>
          </View>
        </View>
      </Touchable>

      <Touchable
        onPress={onTogglePinned}
        accessibilityLabel={pinned ? 'Desafixar animal' : 'Fixar animal'}
        accessibilityState={{ selected: pinned }}
        activeScale={0.9}
        style={{ position: 'absolute', top: 10, right: 10, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}
      >
        <Pin size={15} color={pinned ? '#DC2626' : '#94A3B8'} fill={pinned ? '#FEE2E2' : 'none'} />
      </Touchable>
    </View>
  );
}

// ─── Lista ──────────────────────────────────────────────────────────────────

type ListTab = 'all' | 'lost' | 'found' | 'pinned';
const TAB_COLOR: Record<ListTab, string> = { all: '#0066CC', lost: ORANGE, found: GREEN, pinned: '#DC2626' };

export function AnimalListScreen({ navigate, goBack }: NavProps) {
  const [tab, setTab] = useState<ListTab>('all');
  const [search, setSearch] = useState('');
  const [pinnedAnimals, togglePinned] = usePinnedAnimals();

  const allAnimals = [...MOCK_LOST, ...MOCK_FOUND];
  const sourceAnimals =
    tab === 'all' ? allAnimals : tab === 'lost' ? MOCK_LOST : tab === 'found' ? MOCK_FOUND : allAnimals.filter(a => pinnedAnimals.has(a.id));
  const term = search.trim().toLowerCase();
  const displayed = orderAnimals(sourceAnimals, pinnedAnimals).filter(
    a => !term || (a.name ?? '').toLowerCase().includes(term) || a.breed.toLowerCase().includes(term) || a.color.toLowerCase().includes(term),
  );

  const tabs: { id: ListTab; label: string; count: number }[] = [
    { id: 'all', label: 'Todos', count: allAnimals.length },
    { id: 'lost', label: 'Perdidos', count: MOCK_LOST.length },
    { id: 'found', label: 'Encontrados', count: MOCK_FOUND.length },
    { id: 'pinned', label: 'Fixados', count: pinnedAnimals.size },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#F0F4F8' }}>
      <GradientHeader gradient="linear-gradient(150deg, #002952 0%, #003D7A 40%, #0066CC 100%)" paddingBottom={20} decorations={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <BackButton onPress={goBack} />
          <View>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#FFFFFF' }}>Animais Perdidos</Text>
            <Text style={{ fontSize: 12, color: '#BFDBFE' }}>& Encontrados · Palmas/TO</Text>
          </View>
        </View>

        <View style={{ height: 44, borderRadius: 12, backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center', paddingLeft: 12, paddingRight: 8 }}>
          <Search size={16} color="#9CA3AF" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar por nome, raça, cor..."
            placeholderTextColor="#9CA3AF"
            returnKeyType="search"
            style={{ flex: 1, paddingHorizontal: 10, fontSize: 14, color: '#1F2937', fontFamily: FONT.body }}
          />
          <View style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F0F4F8' }}>
            <Filter size={14} color="#4B5563" />
          </View>
        </View>
      </GradientHeader>

      <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} stickyHeaderIndices={[1]}>
        {/* Alerta de correspondência */}
        <View style={{ paddingHorizontal: 16, paddingTop: 16 }}>
          <Touchable
            onPress={() => navigate('animal-match')}
            activeScale={0.98}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, backgroundImage: 'linear-gradient(135deg, #7C3AED, #5B21B6)', boxShadow: '0 4px 16px rgba(124,58,237,0.3)' }}
          >
            <View style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.2)' }}>
              <Sparkles size={16} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12, fontWeight: '700', color: '#FFFFFF' }}>🔔 Possível correspondência detectada!</Text>
              <Text style={{ fontSize: 11, color: '#E9D5FF' }}>Rex × Cão encontrado — 87% compatibilidade</Text>
            </View>
            <ChevronRight size={16} color="rgba(255,255,255,0.6)" />
          </Touchable>
        </View>

        {/* Abas (fixas ao rolar) */}
        <View style={{ backgroundColor: '#F0F4F8', paddingTop: 12, paddingBottom: 12 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 16 }}>
            {tabs.map(t => {
              const active = tab === t.id;
              return (
                <Touchable
                  key={t.id}
                  onPress={() => setTab(t.id)}
                  activeScale={0.96}
                  accessibilityState={{ selected: active }}
                  style={{
                    height: 36,
                    paddingHorizontal: 12,
                    borderRadius: 12,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    backgroundColor: active ? TAB_COLOR[t.id] : '#FFFFFF',
                    borderWidth: 1,
                    borderColor: active ? 'transparent' : '#E2E8F0',
                    boxShadow: active ? '0 4px 12px rgba(15,35,66,0.14)' : undefined,
                  }}
                >
                  {t.id === 'pinned' && <Pin size={12} color={active ? '#FFFFFF' : '#64748B'} fill={active ? '#FEE2E2' : 'none'} />}
                  <Text style={{ fontSize: 11, fontWeight: '800', color: active ? '#FFFFFF' : '#64748B' }}>{t.label}</Text>
                  <View style={{ minWidth: 16, height: 16, paddingHorizontal: 4, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: active ? 'rgba(255,255,255,0.22)' : '#F1F5F9' }}>
                    <Text style={{ fontSize: 9, fontWeight: '800', color: active ? '#FFFFFF' : '#64748B' }}>{t.count}</Text>
                  </View>
                </Touchable>
              );
            })}
          </ScrollView>
        </View>

        <View style={{ paddingHorizontal: 16, paddingBottom: 32 }}>
          {displayed.length > 0 ? (
            <View style={{ gap: 12 }}>
              {displayed.map(a => (
                <AnimalCard key={a.id} animal={a} navigate={navigate} pinned={pinnedAnimals.has(a.id)} onTogglePinned={() => togglePinned(a.id)} />
              ))}
            </View>
          ) : (
            <View style={{ alignItems: 'center', paddingVertical: 64 }}>
              <View style={{ width: 64, height: 64, borderRadius: 32, marginBottom: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F3F4F6' }}>
                {tab === 'pinned' ? <Pin size={28} color="#9CA3AF" /> : <Search size={28} color="#9CA3AF" />}
              </View>
              <Text style={{ fontWeight: '600', color: '#374151' }}>{tab === 'pinned' ? 'Nenhum animal fixado' : 'Nenhum resultado'}</Text>
              <Text style={{ marginTop: 4, fontSize: 14, textAlign: 'center', color: '#9CA3AF' }}>
                {tab === 'pinned' ? 'Use o alfinete para manter um animal em destaque' : 'Tente outros termos de busca'}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Animal desaparecido (formulário em 4 passos) ───────────────────────────

function StepTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View>
      <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>{title}</Text>
      <Text style={{ fontSize: 14, color: '#6B7280' }}>{subtitle}</Text>
    </View>
  );
}

function StepNav({ onBack, onNext, nextLabel = 'Próximo', accent }: { onBack: () => void; onNext: () => void; nextLabel?: string; accent: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <Button variant="outline" style={{ flex: 1 }} onPress={onBack}>Voltar</Button>
      <Button style={{ flex: 1, backgroundColor: accent }} onPress={onNext}>{nextLabel}</Button>
    </View>
  );
}

export function LostAnimalScreen({ navigate, goBack, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const editingAnimal: AnimalRecord | undefined = params?.editing ? params?.animal : undefined;
  const [step, setStep] = useState(1);
  const [name, setName] = useState(editingAnimal?.name ?? '');
  const [species, setSpecies] = useState(editingAnimal?.species ?? '');
  const [breed, setBreed] = useState(editingAnimal?.breed ?? '');
  const [sex, setSex] = useState(editingAnimal?.sex ?? '');
  const [size, setSize] = useState(editingAnimal?.size ?? '');
  const [color, setColor] = useState(editingAnimal?.color ?? '');
  const [age, setAge] = useState(editingAnimal?.age ?? '');
  const [date, setDate] = useState(editingAnimal?.date ?? '');
  const [neighborhood, setNeighborhood] = useState(editingAnimal?.neighborhood ?? '');
  const [location, setLocation] = useState(editingAnimal?.location ?? 'Palmas, TO');
  const [description, setDescription] = useState(editingAnimal?.description ?? '');
  const [contact, setContact] = useState(editingAnimal?.contact ?? '');
  const [collarDescription, setCollarDescription] = useState(editingAnimal?.collarDescription ?? '');
  const [extras, setExtras] = useState({ microchip: editingAnimal?.microchip ?? false, collar: editingAnimal?.collar ?? false });
  const [loading, setLoading] = useState(false);
  const photos = usePhotoPicker(5, editingAnimal?.photo ? [editingAnimal.photo] : []);
  const scrollRef = useRef<ScrollViewInstance>(null);
  useEffect(() => scrollRef.current?.scrollTo({ y: 0, animated: false }), [step]);

  const TOTAL = 4;
  const accentBg = '#FFF7ED';

  const handleSubmit = () => {
    setLoading(true);
    const animal: AnimalRecord = {
      id: editingAnimal?.id ?? `lost-${Date.now()}`,
      type: 'lost',
      name: name.trim() || 'Sem identificação',
      species: species || 'Não informada',
      breed: breed.trim() || 'Não informada',
      sex: sex || 'Não informado',
      size: size || 'Não informado',
      color: color.trim() || 'Não informada',
      age: age.trim() || undefined,
      date: date || todayBR(),
      neighborhood: neighborhood.trim() || 'Último local não informado',
      location: location.trim() || 'Palmas, TO',
      timeAgo: editingAnimal?.timeAgo ?? 'agora',
      distance: editingAnimal?.distance ?? '—',
      emoji: species === 'Gato' ? '🐈' : species === 'Cão' ? '🐕' : '🐾',
      bg: editingAnimal?.bg ?? 'linear-gradient(145deg,#FEF9C3,#FDE68A)',
      photo: photos.photos[0],
      microchip: extras.microchip,
      collar: extras.collar,
      collarDescription: extras.collar ? collarDescription.trim() || 'Usa coleira' : undefined,
      description: description.trim() || 'Nenhuma informação adicional foi fornecida.',
      contact: contact.trim() || undefined,
    };
    setTimeout(() => {
      setLoading(false);
      navigate('animal-details', { animal, fromRegistry: Boolean(editingAnimal) });
    }, 1500);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <FormHeader
        title={editingAnimal ? 'Editar Animal Desaparecido' : 'Animal Desaparecido'}
        subtitle={`Passo ${step} de ${TOTAL}`}
        gradient="linear-gradient(135deg, #C2410C, #F97316)"
        goBack={step > 1 ? () => setStep(step - 1) : goBack}
        step={step}
        total={TOTAL}
      />

      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 32 + insets.bottom, gap: 20 }}
      >
        {step === 1 && (
          <>
            <StepTitle title="Fotos do Animal" subtitle="Foto clara aumenta as chances de reencontro" />
            <PhotoField
              photos={photos.photos}
              onPick={photos.pick}
              onRemove={photos.remove}
              max={5}
              accent={ORANGE}
              accentBg={accentBg}
              height={208}
              title="Adicionar foto principal"
              hint="Toque para escolher da galeria (até 5 fotos)"
            />
            <InfoNote icon={<Lightbulb size={16} color={ORANGE} />} bg={accentBg} color="#C2410C">
              Dica: use fotos de frente, perfil e de características únicas como manchas ou coleira.
            </InfoNote>
            <Button size="lg" style={{ backgroundColor: ORANGE }} onPress={() => setStep(2)}>Próximo — Informações do Animal</Button>
          </>
        )}

        {step === 2 && (
          <>
            <StepTitle title="Informações do Animal" subtitle="Seja o mais detalhista possível" />
            <Input label="Nome do animal" placeholder="Ex: Rex, Mia, Bob..." value={name} onChangeText={setName} leftIcon={<PawPrint size={16} color="#9CA3AF" />} />
            <OptionGroup label="Espécie *" options={['Cão', 'Gato', 'Outro']} value={species} onChange={setSpecies} accent={ORANGE} accentBg={accentBg} />
            <Input label="Raça" placeholder="Ex: Labrador, SRD, Persa..." value={breed} onChangeText={setBreed} />
            <OptionGroup label="Sexo *" options={['Macho', 'Fêmea', 'Não sei']} value={sex} onChange={setSex} accent={ORANGE} accentBg={accentBg} />
            <OptionGroup label="Porte *" options={['Pequeno', 'Médio', 'Grande']} value={size} onChange={setSize} accent={ORANGE} accentBg={accentBg} bold />
            <Input label="Cor predominante" placeholder="Ex: Amarelo dourado, malhado..." value={color} onChangeText={setColor} />
            <Input label="Idade aproximada" placeholder="Ex: 3 anos, 6 meses..." value={age} onChangeText={setAge} />
            <StepNav onBack={() => setStep(1)} onNext={() => setStep(3)} accent={ORANGE} />
          </>
        )}

        {step === 3 && (
          <>
            <StepTitle title="Localização" subtitle="Onde e quando o animal desapareceu" />
            <Input label="Data do desaparecimento" placeholder="DD/MM/AAAA" value={date} onChangeText={setDate} leftIcon={<Calendar size={16} color="#9CA3AF" />} />
            <View>
              <FieldLabel>Marcar no mapa</FieldLabel>
              <MapPlaceholder accent={ORANGE} />
            </View>
            <Input label="Último bairro onde foi visto" placeholder="Ex: Jardim Aureny III" value={neighborhood} onChangeText={setNeighborhood} leftIcon={<MapPin size={16} color="#9CA3AF" />} />
            <Input label="Cidade / UF" placeholder="Ex: Palmas, TO" value={location} onChangeText={setLocation} />
            <Textarea
              label="Descrição do desaparecimento"
              placeholder="Descreva as circunstâncias, características marcantes e comportamento do animal."
              value={description}
              onChangeText={setDescription}
              numberOfLines={4}
            />
            <StepNav onBack={() => setStep(2)} onNext={() => setStep(4)} accent={ORANGE} />
          </>
        )}

        {step === 4 && (
          <>
            <StepTitle title="Contato e Detalhes" subtitle="Dados exibidos de forma protegida no perfil" />
            <Input label="Telefone de contato" placeholder="(63) 9 0000-0000" keyboardType="phone-pad" value={contact} onChangeText={setContact} leftIcon={<Phone size={16} color="#9CA3AF" />} />

            <View style={{ gap: 12, padding: 16, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F0F2F5', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>Sinais de identificação</Text>
              {[
                { key: 'microchip' as const, label: 'Possui microchip', icon: '💡' },
                { key: 'collar' as const, label: 'Usa coleira', icon: '🟦' },
              ].map(item => (
                <View key={item.key} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Text>{item.icon}</Text>
                    <Text style={{ fontSize: 14, color: '#374151' }}>{item.label}</Text>
                  </View>
                  <Switch checked={extras[item.key]} onCheckedChange={v => setExtras(e => ({ ...e, [item.key]: v }))} />
                </View>
              ))}
              {extras.collar && (
                <Input label="Descrição da coleira" placeholder="Ex: Coleira azul com plaquinha" value={collarDescription} onChangeText={setCollarDescription} />
              )}
            </View>

            <InfoNote icon={<Shield size={16} color={ORANGE} />} bg={accentBg} color="#C2410C">
              Seus dados são protegidos. O telefone será visível apenas para pessoas registradas no sistema.
            </InfoNote>

            <View style={{ flexDirection: 'row', gap: 12 }}>
              <Button variant="outline" style={{ flex: 1 }} onPress={() => setStep(3)}>Voltar</Button>
              <Button variant="warning" style={{ flex: 1 }} loading={loading} onPress={handleSubmit} leftIcon={<AlertTriangle size={16} color="#FFFFFF" />}>
                {editingAnimal ? 'Salvar alterações' : 'Registrar'}
              </Button>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

// ─── Animal encontrado ──────────────────────────────────────────────────────

export function FoundAnimalScreen({ navigate, goBack, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const editingAnimal: AnimalRecord | undefined = params?.editing ? params?.animal : undefined;
  const [name, setName] = useState(editingAnimal?.name ?? '');
  const [species, setSpecies] = useState(editingAnimal?.species ?? '');
  const [breed, setBreed] = useState(editingAnimal?.breed ?? '');
  const [sex, setSex] = useState(editingAnimal?.sex ?? '');
  const [size, setSize] = useState(editingAnimal?.size ?? '');
  const [color, setColor] = useState(editingAnimal?.color ?? '');
  const [date, setDate] = useState(editingAnimal?.date ?? '');
  const [neighborhood, setNeighborhood] = useState(editingAnimal?.neighborhood ?? '');
  const [location, setLocation] = useState(editingAnimal?.location ?? 'Palmas, TO');
  const [description, setDescription] = useState(editingAnimal?.description ?? '');
  const [contact, setContact] = useState(editingAnimal?.contact ?? '');
  const [loading, setLoading] = useState(false);
  const photos = usePhotoPicker(5, editingAnimal?.photo ? [editingAnimal.photo] : []);
  const accentBg = '#F0FDF4';

  const handleSubmit = () => {
    setLoading(true);
    const animal: AnimalRecord = {
      id: editingAnimal?.id ?? `found-${Date.now()}`,
      type: 'found',
      name: name.trim() || undefined,
      species: species || 'Não informada',
      breed: breed.trim() || 'Não informada',
      sex: sex || 'Não informado',
      size: size || 'Não informado',
      color: color.trim() || 'Não informada',
      date: date || todayBR(),
      neighborhood: neighborhood.trim() || 'Local não informado',
      location: location.trim() || 'Palmas, TO',
      timeAgo: editingAnimal?.timeAgo ?? 'agora',
      distance: editingAnimal?.distance ?? '—',
      emoji: species === 'Gato' ? '🐱' : species === 'Cão' ? '🐶' : '🐾',
      bg: editingAnimal?.bg ?? 'linear-gradient(145deg,#DCFCE7,#BBF7D0)',
      photo: photos.photos[0],
      description: description.trim() || 'Nenhuma característica adicional foi informada.',
      contact: contact.trim() || undefined,
    };
    setTimeout(() => {
      setLoading(false);
      navigate('animal-details', { animal, fromRegistry: Boolean(editingAnimal) });
    }, 1500);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <FormHeader
        title={editingAnimal ? 'Editar Animal Encontrado' : 'Animal Encontrado'}
        subtitle={editingAnimal ? 'Atualize as informações do perfil' : 'Registre as informações do animal'}
        gradient="linear-gradient(135deg, #006431, #00A651)"
        goBack={goBack}
      />

      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 32 + insets.bottom, gap: 20 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#BBF7D0', backgroundColor: accentBg }}>
          <CheckCircle size={20} color={GREEN} style={{ marginTop: 2 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#166534' }}>Crie o perfil do animal encontrado</Text>
            <Text style={{ marginTop: 2, fontSize: 12, lineHeight: 18, color: '#57906A' }}>
              As informações abaixo serão exibidas no perfil público e ajudarão o tutor a reconhecer o animal.
            </Text>
          </View>
        </View>

        <View>
          <Text style={{ marginBottom: 8, fontSize: 14, fontWeight: '600', color: '#111827' }}>Fotos do Animal</Text>
          <PhotoField
            photos={photos.photos}
            onPick={photos.pick}
            onRemove={photos.remove}
            max={5}
            accent={GREEN}
            accentBg={accentBg}
            title="Adicionar fotos"
            hint="Fotos claras ajudam a identificar o tutor"
          />
        </View>

        <FormCard icon={<PawPrint size={16} color={GREEN} />} title="Ficha do animal">
          <Input label="Nome ou identificação (opcional)" placeholder="Ex: Sem identificação" value={name} onChangeText={setName} />
          <OptionGroup label="Espécie" options={['Cão', 'Gato', 'Outro']} value={species} onChange={setSpecies} accent={GREEN} accentBg={accentBg} />
          <Input label="Raça (estimada)" placeholder="Ex: SRD, Labrador..." value={breed} onChangeText={setBreed} />
          <OptionGroup label="Sexo (estimado)" options={['Macho', 'Fêmea', 'Não sei']} value={sex} onChange={setSex} accent={GREEN} accentBg={accentBg} />
          <OptionGroup label="Porte" options={['Pequeno', 'Médio', 'Grande']} value={size} onChange={setSize} accent={GREEN} accentBg={accentBg} bold />
          <Input label="Cor predominante" placeholder="Ex: Caramelo, preto e branco..." value={color} onChangeText={setColor} />
        </FormCard>

        <FormCard icon={<MapPin size={16} color={GREEN} />} title="Local do encontro">
          <MapPlaceholder accent={GREEN} label="Marcar localização" height={144} dashed={false} />
          <Input label="Data do encontro" placeholder="DD/MM/AAAA" value={date} onChangeText={setDate} leftIcon={<Calendar size={16} color="#9CA3AF" />} />
          <Input label="Bairro" placeholder="Ex: Jardim Taquari" value={neighborhood} onChangeText={setNeighborhood} leftIcon={<MapPin size={16} color="#9CA3AF" />} />
          <Input label="Cidade / UF" placeholder="Ex: Palmas, TO" value={location} onChangeText={setLocation} />
        </FormCard>

        <FormCard icon={<MessageSquare size={16} color={GREEN} />} title="Sobre o animal">
          <Textarea
            label="Características observadas"
            placeholder="Descreva comportamento, condições de saúde, coleira e outros sinais que ajudem na identificação."
            value={description}
            onChangeText={setDescription}
            numberOfLines={4}
          />
          <Input label="Telefone para contato" placeholder="(63) 9 0000-0000" keyboardType="phone-pad" value={contact} onChangeText={setContact} leftIcon={<Phone size={16} color="#9CA3AF" />} />
          <InfoNote icon={<Shield size={16} color={GREEN} />} bg={accentBg} color="#57906A">
            O contato será exibido de forma protegida apenas quando alguém solicitar a identificação do animal.
          </InfoNote>
        </FormCard>

        <Button variant="secondary" size="lg" loading={loading} onPress={handleSubmit} leftIcon={<CheckCircle size={20} color="#FFFFFF" />}>
          {editingAnimal ? 'Salvar alterações' : 'Registrar Animal Encontrado'}
        </Button>
      </ScrollView>
    </View>
  );
}

// ─── Detalhes ───────────────────────────────────────────────────────────────

/** Diálogo centralizado sobre fundo escurecido (toque fora fecha). */
export function CenterDialog({ visible, onClose, children, bg = '#FFFFFF' }: { visible: boolean; onClose: () => void; children: React.ReactNode; bg?: string }) {
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent navigationBarTranslucent onRequestClose={onClose}>
      <Pressable onPress={onClose} style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, backgroundColor: 'rgba(7,20,38,0.65)' }}>
        <Pressable
          onPress={() => undefined}
          accessibilityViewIsModal
          style={{ width: '100%', maxWidth: 358, overflow: 'hidden', borderRadius: 24, backgroundColor: bg, boxShadow: '0 24px 70px rgba(0,0,0,0.32)' }}
        >
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export function AnimalDetailsScreen({ navigate, goBack, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const [animal, setAnimal] = useState<AnimalRecord>(params?.animal ?? MOCK_LOST[0]);
  const [draft, setDraft] = useState<AnimalRecord>(params?.animal ?? MOCK_LOST[0]);
  const [isEditing, setIsEditing] = useState(false);
  const isLost = animal.type === 'lost';
  const canEdit = params?.fromRegistry === true;
  const accentColor = isLost ? ORANGE : GREEN;
  const accentDark = isLost ? '#9A3412' : '#006431';
  const accentBg = isLost ? '#FFF7ED' : '#F0FDF4';
  const accentBorder = isLost ? '#FED7AA' : '#BBF7D0';
  const [pinnedIds, togglePinned] = usePinnedAnimals();
  const profilePinned = pinnedIds.has(animal.id);
  const [showProtectedContact, setShowProtectedContact] = useState(false);
  const [showLocationHistory, setShowLocationHistory] = useState(false);
  const photos = usePhotoPicker(1);

  const updateDraft = (key: keyof AnimalRecord, value: string | boolean) => setDraft(current => ({ ...current, [key]: value }));
  const startEditing = () => {
    setDraft({ ...animal });
    photos.setPhotos([]);
    setIsEditing(true);
  };
  const cancelEditing = () => {
    setDraft({ ...animal });
    setIsEditing(false);
  };
  const saveEditing = () => {
    setAnimal({ ...draft, photo: photos.photos[0] ?? draft.photo });
    setIsEditing(false);
  };
  const removeRecord = () => {
    Alert.alert('Remover registro', 'Deseja remover este registro? Esta ação não poderá ser desfeita.', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => navigate('requests') },
    ]);
  };

  const handleShare = () => {
    Share.share({
      title: `${animal.name ?? 'Animal'} — Pet Seguro`,
      message: `${animal.name ?? 'Animal'} — Pet Seguro\n${isLost ? 'Ajude a encontrar este animal.' : 'Ajude a localizar o tutor deste animal.'}`,
    }).catch(() => undefined);
  };

  const openMap = () => navigate('map', { animalId: animal.id, neighborhood: animal.neighborhood });
  const heroPhoto = isEditing ? photos.photos[0] ?? animal.photo : animal.photo;

  const details = [
    { label: 'Espécie', value: animal.species, Icon: PawPrint },
    { label: 'Raça', value: animal.breed, Icon: Star },
    { label: 'Sexo', value: animal.sex, Icon: User },
    { label: 'Porte', value: animal.size, Icon: Shield },
    { label: 'Cor', value: animal.color, Icon: Sparkles },
    { label: animal.age ? 'Idade' : 'Registrado em', value: animal.age ?? animal.date, Icon: Calendar },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#F4F7FB' }}>
      <GradientHeader
        gradient={isLost ? 'linear-gradient(145deg, #9A3412 0%, #C2410C 48%, #F97316 100%)' : 'linear-gradient(145deg, #004D27 0%, #007A3D 48%, #00A651 100%)'}
        paddingBottom={16}
        decorations={false}
      >
        <View style={{ position: 'absolute', top: -64, right: -48, width: 160, height: 160, borderRadius: 80, borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)' }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <BackButton onPress={goBack} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.2, color: 'rgba(255,255,255,0.66)' }}>Pet Seguro · SSP/TO</Text>
            <Text display numberOfLines={1} style={{ fontSize: 18, fontWeight: '800', color: '#FFFFFF' }}>
              {isLost ? 'Animal desaparecido' : 'Animal encontrado'}
            </Text>
          </View>
          <HeaderButton onPress={handleShare} label="Compartilhar perfil">
            <Share2 size={17} color="#FFFFFF" />
          </HeaderButton>
          {canEdit && (
            <HeaderButton onPress={isEditing ? cancelEditing : startEditing} label={isEditing ? 'Cancelar edição' : 'Editar dados do animal'}>
              {isEditing ? <X size={17} color="#FFFFFF" /> : <Edit2 size={17} color="#FFFFFF" />}
            </HeaderButton>
          )}
          <Touchable
            onPress={() => togglePinned(animal.id)}
            accessibilityLabel={profilePinned ? 'Desafixar animal' : 'Fixar animal'}
            accessibilityState={{ selected: profilePinned }}
            activeScale={0.9}
            style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: profilePinned ? '#FFFFFF' : 'rgba(255,255,255,0.14)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)' }}
          >
            <Pin size={17} color={profilePinned ? '#DC2626' : '#FFFFFF'} fill={profilePinned ? '#FEE2E2' : 'none'} />
          </Touchable>
        </View>
      </GradientHeader>

      <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {/* Retrato principal */}
        <View style={{ height: 292, overflow: 'hidden', backgroundImage: animal.bg }}>
          {heroPhoto ? (
            <Image
              source={heroPhoto}
              accessibilityLabel={`${animal.name ?? animal.species}, animal ${isLost ? 'desaparecido' : 'encontrado'}`}
              resizeMode="cover"
              style={{ width: '100%', height: '100%' }}
            />
          ) : (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 96 }}>{animal.emoji}</Text>
            </View>
          )}
          <View style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(180deg, transparent 34%, rgba(7,18,38,0.80) 100%)' }} />
          {isEditing && (
            <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
              <Touchable
                onPress={photos.pick}
                style={{ alignItems: 'center', gap: 6, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', backgroundColor: 'rgba(0,0,0,0.35)', paddingHorizontal: 20, paddingVertical: 12 }}
              >
                <Camera size={20} color="#FFFFFF" />
                <Text style={{ fontSize: 10, fontWeight: '800', color: '#FFFFFF' }}>Alterar foto</Text>
              </Touchable>
            </View>
          )}
          <View style={{ position: 'absolute', left: 16, right: 16, bottom: 28, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
            <Text display numberOfLines={1} style={{ flex: 1, fontSize: 28, lineHeight: 32, fontWeight: '800', letterSpacing: -0.84, color: '#FFFFFF' }}>
              {animal.name ?? 'Sem identificação'}
            </Text>
            <View style={{ borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: accentColor, boxShadow: `0 5px 16px ${accentColor}55` }}>
              <Text style={{ fontSize: 10, fontWeight: '800', color: '#FFFFFF' }}>
                {isLost ? 'Desaparecido' : 'Encontrado'} {animal.timeAgo}
              </Text>
            </View>
          </View>
        </View>

        <View style={{ paddingTop: 16, paddingBottom: 24 }}>
          {/* Resumo de localização */}
          <View
            style={{ marginHorizontal: 16, marginBottom: isLost ? 8 : 20, padding: 14, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDE5EF', boxShadow: '0 8px 24px rgba(15,35,66,0.10)' }}
          >
            <View style={{ width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: accentBg }}>
              <MapPin size={20} color={accentColor} />
            </View>
            {isEditing ? (
              <View style={{ flex: 1, flexDirection: 'row', gap: 8 }}>
                <View style={{ flex: 1 }}>
                  <Input label="Bairro" value={draft.neighborhood} onChangeText={v => updateDraft('neighborhood', v)} />
                </View>
                <View style={{ flex: 1 }}>
                  <Input label="Cidade / UF" value={draft.location} onChangeText={v => updateDraft('location', v)} />
                </View>
              </View>
            ) : (
              <>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, color: accentDark }}>
                    {isLost ? 'Último local visto' : 'Local do encontro'}
                  </Text>
                  <Text numberOfLines={1} style={{ marginTop: 2, fontSize: 13, fontWeight: '700', color: '#172033' }}>
                    {animal.neighborhood}, {animal.location}
                  </Text>
                </View>
                <Touchable onPress={openMap} activeScale={0.95} style={{ alignItems: 'flex-end' }}>
                  <Text style={{ fontSize: 13, fontWeight: '800', color: accentColor }}>{animal.distance}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 2 }}>
                    <Text style={{ fontSize: 9, fontWeight: '700', color: '#64748B' }}>Ver no mapa</Text>
                    <ChevronRight size={12} color="#64748B" />
                  </View>
                </Touchable>
              </>
            )}
          </View>
          {isLost && !isEditing && (
            <Touchable onPress={() => setShowLocationHistory(true)} activeScale={0.96} style={{ alignSelf: 'center', marginBottom: 20, flexDirection: 'row', alignItems: 'center', gap: 4, padding: 4 }}>
              <Text style={{ fontSize: 11, fontWeight: '800', color: accentColor }}>Ver mais</Text>
              <ChevronRight size={14} color={accentColor} />
            </Touchable>
          )}

          {/* Ficha */}
          <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 12 }}>
              <Text display style={{ fontSize: 17, fontWeight: '800', color: '#172033' }}>Ficha do animal</Text>
              <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, backgroundColor: '#E9EEF5' }}>
                <Text style={{ fontSize: 10, fontWeight: '700', color: '#64748B' }}>Atualizada</Text>
              </View>
            </View>
            {isEditing ? (
              <View style={{ gap: 12, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', padding: 16 }}>
                <Input label="Nome ou identificação" value={draft.name ?? ''} onChangeText={v => updateDraft('name', v)} />
                {(
                  [
                    ['species', 'Espécie', 'breed', 'Raça'],
                    ['sex', 'Sexo', 'size', 'Porte'],
                    ['color', 'Cor', isLost ? 'age' : 'date', isLost ? 'Idade' : 'Data do encontro'],
                  ] as [keyof AnimalRecord, string, keyof AnimalRecord, string][]
                ).map(([k1, l1, k2, l2]) => (
                  <View key={k1} style={{ flexDirection: 'row', gap: 12 }}>
                    <View style={{ flex: 1 }}>
                      <Input label={l1} value={String(draft[k1] ?? '')} onChangeText={v => updateDraft(k1, v)} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Input label={l2} value={String(draft[k2] ?? '')} onChangeText={v => updateDraft(k2, v)} />
                    </View>
                  </View>
                ))}
              </View>
            ) : (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                {details.map(({ label, value, Icon }) => (
                  <View key={label} style={{ width: '48.4%', flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 12, padding: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0' }}>
                    <View style={{ width: 32, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: accentBg }}>
                      <Icon size={16} color={accentColor} />
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={{ fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4, color: '#94A3B8' }}>{label}</Text>
                      <Text numberOfLines={1} style={{ marginTop: 2, fontSize: 12, fontWeight: '800', color: '#26354A' }}>{value}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>

          {isLost && isEditing && (
            <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
              <Text style={{ marginBottom: 10, fontSize: 13, fontWeight: '800', color: '#26354A' }}>Sinais de identificação</Text>
              <View style={{ gap: 12, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', backgroundColor: '#FFFFFF', padding: 16 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 12, fontWeight: '600', color: '#536174' }}>Possui microchip</Text>
                  <Switch checked={Boolean(draft.microchip)} onCheckedChange={v => updateDraft('microchip', v)} />
                </View>
                <View style={{ height: 1, backgroundColor: '#EDF1F5' }} />
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 12, fontWeight: '600', color: '#536174' }}>Usa coleira</Text>
                  <Switch checked={Boolean(draft.collar)} onCheckedChange={v => updateDraft('collar', v)} />
                </View>
                {draft.collar && <Input label="Descrição da coleira" value={draft.collarDescription ?? ''} onChangeText={v => updateDraft('collarDescription', v)} />}
              </View>
            </View>
          )}

          {isLost && !isEditing && (animal.microchip || animal.collar) && (
            <View style={{ paddingHorizontal: 16, marginBottom: 20 }}>
              <Text style={{ marginBottom: 10, fontSize: 13, fontWeight: '800', color: '#26354A' }}>Sinais de identificação</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {animal.microchip && (
                  <View style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: accentBg, borderWidth: 1, borderColor: accentBorder }}>
                    <Text style={{ fontSize: 10, fontWeight: '800', color: accentDark }}>✓ Possui microchip</Text>
                  </View>
                )}
                {animal.collar && (
                  <View style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#BFDBFE' }}>
                    <Text style={{ fontSize: 10, fontWeight: '800', color: '#1D4ED8' }}>{animal.collarDescription ?? 'Usa coleira'}</Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* História */}
          <View style={{ marginHorizontal: 16, marginBottom: 20, overflow: 'hidden', borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E1E7EF', boxShadow: '0 3px 14px rgba(15,35,66,0.05)' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderColor: '#EDF1F5' }}>
              <MessageSquare size={16} color={accentColor} />
              <Text style={{ fontSize: 13, fontWeight: '800', color: '#26354A' }}>Sobre {animal.name ?? 'o animal'}</Text>
            </View>
            {isEditing ? (
              <View style={{ padding: 16, gap: 12 }}>
                <Textarea label="Descrição" value={draft.description} onChangeText={v => updateDraft('description', v)} numberOfLines={4} />
                <Input label="Telefone para contato" keyboardType="phone-pad" value={draft.contact ?? ''} onChangeText={v => updateDraft('contact', v)} leftIcon={<Phone size={16} color="#9CA3AF" />} />
              </View>
            ) : (
              <Text style={{ paddingHorizontal: 16, paddingVertical: 14, fontSize: 12, lineHeight: 19, color: '#59697E' }}>{animal.description}</Text>
            )}
          </View>

          {/* Correspondência sugerida */}
          {!isEditing && (
            <View style={{ paddingHorizontal: 16 }}>
              <Touchable
                onPress={() => navigate('animal-match')}
                activeScale={0.98}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, backgroundImage: 'linear-gradient(135deg, #5130A9, #7C3AED)', boxShadow: '0 7px 20px rgba(91,33,182,0.22)' }}
              >
                <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.15)' }}>
                  <Sparkles size={18} color="#FFFFFF" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, fontWeight: '800', color: '#FFFFFF' }}>Possível correspondência</Text>
                  <Text style={{ marginTop: 2, fontSize: 10, color: '#E9D5FF' }}>
                    {isLost ? '87% de compatibilidade com um animal encontrado' : '87% de compatibilidade com um animal desaparecido'}
                  </Text>
                </View>
                <ChevronRight size={16} color="rgba(255,255,255,0.7)" />
              </Touchable>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Ação persistente */}
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16 + insets.bottom, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#E3E9F0', boxShadow: '0 -8px 24px rgba(15,35,66,0.08)' }}>
        {isEditing ? (
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Touchable
              onPress={removeRecord}
              accessibilityLabel="Remover registro"
              style={{ width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#FECACA', backgroundColor: '#FEF2F2' }}
            >
              <Trash2 size={16} color="#DC2626" />
            </Touchable>
            <Touchable onPress={cancelEditing} style={{ height: 48, paddingHorizontal: 16, borderRadius: 12, justifyContent: 'center', borderWidth: 1, borderColor: '#D8E0E8', backgroundColor: '#FFFFFF' }}>
              <Text style={{ fontSize: 11, fontWeight: '800', color: '#64748B' }}>Cancelar</Text>
            </Touchable>
            <Touchable
              onPress={saveEditing}
              style={{ flex: 1, height: 48, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: accentColor, boxShadow: `0 6px 18px ${accentColor}55` }}
            >
              <Check size={16} color="#FFFFFF" />
              <Text style={{ fontSize: 12, fontWeight: '800', color: '#FFFFFF' }}>Salvar alterações</Text>
            </Touchable>
          </View>
        ) : (
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {isLost && (
              <Touchable
                onPress={() => navigate('report-sighting', { animal })}
                style={{ height: 48, paddingHorizontal: 12, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: accentBg, borderWidth: 1, borderColor: accentBorder }}
              >
                <Eye size={16} color={accentDark} />
                <Text style={{ fontSize: 11, fontWeight: '800', color: accentDark }}>Avistei</Text>
              </Touchable>
            )}
            <Touchable
              onPress={() => setShowProtectedContact(true)}
              style={{ flex: 1, height: 48, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: accentColor, boxShadow: `0 6px 18px ${accentColor}55` }}
            >
              {isLost ? <PawPrint size={16} color="#FFFFFF" /> : <Search size={16} color="#FFFFFF" />}
              <Text style={{ fontSize: 12, fontWeight: '800', color: '#FFFFFF' }}>{isLost ? 'Encontrei este pet' : 'Este pet é meu'}</Text>
            </Touchable>
          </View>
        )}
      </View>

      {/* Contato protegido */}
      <CenterDialog visible={showProtectedContact} onClose={() => setShowProtectedContact(false)}>
        <View style={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 20, alignItems: 'center', backgroundImage: 'linear-gradient(145deg, #004D27, #00A651)' }}>
          <Touchable
            onPress={() => setShowProtectedContact(false)}
            accessibilityLabel="Fechar contato"
            activeScale={0.9}
            style={{ position: 'absolute', right: 12, top: 12, width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.12)' }}
          >
            <X size={16} color="#FFFFFF" />
          </Touchable>
          <View style={{ width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.15)' }}>
            <Shield size={28} color="#FFFFFF" />
          </View>
          <Text style={{ marginTop: 12, fontSize: 18, fontWeight: '800', color: '#FFFFFF' }}>Contato protegido</Text>
          <Text style={{ marginTop: 4, fontSize: 10, lineHeight: 15, textAlign: 'center', color: '#DCFCE7' }}>
            {isLost ? 'Fale com o tutor responsável para informar onde o animal foi encontrado.' : 'Fale com a pessoa que encontrou o animal para confirmar a identificação.'}
          </Text>
        </View>
        <View style={{ padding: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#D9E9DF', backgroundColor: '#F0FDF4' }}>
            <CheckCircle size={16} color={GREEN} style={{ marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, fontWeight: '800', color: '#245238' }}>Contato verificado pelo Pet Seguro</Text>
              <Text style={{ marginTop: 4, fontSize: 10, lineHeight: 15, color: '#5D7567' }}>
                {isLost
                  ? 'Compartilhe a localização e as condições atuais do animal diretamente com o tutor.'
                  : 'Por segurança, confirme características que somente o verdadeiro tutor saberia.'}
              </Text>
            </View>
          </View>
          {animal.contact ? (
            <View style={{ marginTop: 16, flexDirection: 'row', gap: 10 }}>
              <Touchable
                onPress={() => Linking.openURL(`tel:${animal.contact!.replace(/[^\d+]/g, '')}`)}
                style={{ flex: 1, height: 48, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: GREEN, boxShadow: '0 5px 14px rgba(0,166,81,0.2)' }}
              >
                <PhoneCall size={16} color="#FFFFFF" />
                <Text style={{ fontSize: 11, fontWeight: '800', color: '#FFFFFF' }}>Ligar</Text>
              </Touchable>
              <Touchable
                onPress={() => Linking.openURL(`sms:${animal.contact!.replace(/[^\d+]/g, '')}`)}
                style={{ flex: 1, height: 48, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1, borderColor: '#CFE0D5', backgroundColor: '#FFFFFF' }}
              >
                <MessageSquare size={16} color="#007A3D" />
                <Text style={{ fontSize: 11, fontWeight: '800', color: '#007A3D' }}>Mensagem</Text>
              </Touchable>
            </View>
          ) : (
            <Text style={{ marginTop: 16, padding: 12, borderRadius: 12, backgroundColor: '#F4F7FB', fontSize: 10, textAlign: 'center', color: '#64748B' }}>
              O contato será intermediado pela equipe Pet Seguro.
            </Text>
          )}
        </View>
      </CenterDialog>

      {/* Histórico de localidades */}
      <CenterDialog visible={isLost && showLocationHistory} onClose={() => setShowLocationHistory(false)} bg="#FFFCFA">
        <View style={{ overflow: 'hidden', paddingHorizontal: 20, paddingVertical: 20, borderBottomWidth: 1, borderColor: '#FED7AA', backgroundImage: 'linear-gradient(145deg, #FFF7ED 0%, #FFEDD5 100%)' }}>
          <View style={{ position: 'absolute', right: -40, top: -48, width: 144, height: 144, borderRadius: 72, borderWidth: 1, borderColor: 'rgba(249,115,22,0.10)' }} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
              <Navigation size={20} color="#C2410C" />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.1, color: '#C2410C' }}>Acompanhamento</Text>
              <Text style={{ marginTop: 2, fontSize: 17, fontWeight: '800', color: '#7C2D12' }}>Histórico de localidades</Text>
            </View>
            <Touchable
              onPress={() => setShowLocationHistory(false)}
              accessibilityLabel="Fechar histórico"
              activeScale={0.9}
              style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}
            >
              <X size={16} color="#9A3412" />
            </Touchable>
          </View>
        </View>

        <View style={{ padding: 16 }}>
          <View style={{ marginBottom: 12, paddingHorizontal: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View>
              <Text style={{ fontSize: 12, fontWeight: '800', color: '#304054' }}>Linha do tempo</Text>
              <Text style={{ marginTop: 2, fontSize: 9, color: '#8A97A9' }}>Do registro mais recente ao inicial</Text>
            </View>
            <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: '#FFF7ED' }}>
              <Text style={{ fontSize: 8, fontWeight: '800', color: '#C2410C' }}>3 locais</Text>
            </View>
          </View>

          <View style={{ overflow: 'hidden', borderRadius: 16, borderWidth: 1, borderColor: '#DFE6EF', backgroundColor: '#FFFFFF' }}>
            {[
              { place: `${animal.neighborhood}, ${animal.location}`, date: 'Hoje, 08:45', note: 'Último local confirmado', current: true },
              { place: 'Quadra 306 Sul, Palmas', date: 'Ontem, 17:40', note: 'Avistamento informado', current: false },
              { place: 'Próximo ao Parque Cesamar', date: `${animal.date}, 10:15`, note: 'Local do desaparecimento', current: false },
            ].map((loc, index) => (
              <View
                key={`${loc.place}-${loc.date}`}
                style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 14, borderBottomWidth: index < 2 ? 1 : 0, borderColor: '#EDF1F5', backgroundColor: loc.current ? '#FFFAF7' : '#FFFFFF' }}
              >
                <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: loc.current ? accentBg : '#F1F5F9' }}>
                  <MapPin size={16} color={loc.current ? accentColor : '#94A3B8'} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                    <Text numberOfLines={1} style={{ flex: 1, fontSize: 11, fontWeight: '800', color: '#304054' }}>{loc.place}</Text>
                    {loc.current && (
                      <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, backgroundColor: accentColor }}>
                        <Text style={{ fontSize: 7, fontWeight: '800', color: '#FFFFFF' }}>RECENTE</Text>
                      </View>
                    )}
                  </View>
                  <Text style={{ marginTop: 4, fontSize: 9, fontWeight: '600', color: '#64748B' }}>{loc.note}</Text>
                  <View style={{ marginTop: 6, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Clock size={10} color="#A0AAB6" />
                    <Text style={{ fontSize: 8, color: '#A0AAB6' }}>{loc.date}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>

          <Touchable
            onPress={() => {
              setShowLocationHistory(false);
              openMap();
            }}
            activeScale={0.98}
            style={{ marginTop: 16, height: 48, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: ORANGE, boxShadow: '0 6px 16px rgba(249,115,22,0.22)' }}
          >
            <MapPin size={16} color="#FFFFFF" />
            <Text style={{ fontSize: 11, fontWeight: '800', color: '#FFFFFF' }}>Ver localidades no mapa</Text>
          </Touchable>
        </View>
      </CenterDialog>
    </View>
  );
}
