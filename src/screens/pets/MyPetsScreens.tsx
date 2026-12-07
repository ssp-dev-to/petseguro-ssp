import React, { useState } from 'react';
import { Image, ImageSourcePropType, ScrollView, Share, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { launchImageLibrary } from 'react-native-image-picker';
import {
  BadgeCheck, Calendar, Camera, CheckCircle2, ChevronRight, Droplets, Edit2, Gauge, MessageSquare,
  PawPrint, Plus, Search, Share2, Shield, Star, Stethoscope, User, X,
} from 'lucide-react-native';
import { NavProps } from '../../navigation/types';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { Input, Textarea } from '../../components/ui/Input';
import { LoadingSpinner, Switch } from '../../components/ui/controls';
import { BackButton, GradientHeader, HeaderButton } from '../../components/headers';
import { PawTexture } from '../../components/PawTexture';
import { MY_PETS_INITIAL, Pet } from '../../data/pets';
import { MOCK_LOST } from '../../data/animals';

// Porta do módulo "Meus Pets" do protótipo (MyPetsScreen, MyPetDetailsScreen, MyPetFormScreen).

const GREEN_GRADIENT = 'linear-gradient(145deg, #043D2C 0%, #00613A 54%, #008F4C 100%)';
const ORANGE_GRADIENT = 'linear-gradient(145deg, #9A3412 0%, #C2410C 55%, #F97316 100%)';
const CARD_BORDER = { borderWidth: 1, borderColor: '#DCE5E2', boxShadow: '0 4px 16px rgba(15,50,38,0.05)' } as const;

function Eyebrow({ children, color = '#008447' }: { children: React.ReactNode; color?: string }) {
  return <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.2, color }}>{children}</Text>;
}

function IconBox({ size = 40, bg, children }: { size?: number; bg: string; children: React.ReactNode }) {
  return (
    <View style={{ width: size, height: size, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: bg }}>
      {children}
    </View>
  );
}

// ─── Card ───────────────────────────────────────────────────────────────────

function PetCard({ pet, onPress }: { pet: Pet; onPress: () => void }) {
  const cardAccent = pet.missing ? '#F97316' : '#008447';
  const careItems = [
    { label: 'Vacina', value: pet.vaccinated ? 'Em dia' : 'Pendente', active: pet.vaccinated, Icon: Shield },
    { label: 'Castração', value: pet.castrated ? 'Realizada' : 'Não realizada', active: pet.castrated, Icon: CheckCircle2 },
    { label: 'Microchip', value: pet.microchip ? 'Cadastrado' : 'Não cadastrado', active: !!pet.microchip, Icon: BadgeCheck },
  ];

  return (
    <Touchable onPress={onPress} accessibilityLabel={`Abrir ${pet.name}`} style={{ flex: 1 }}>
      <View
        style={{
          aspectRatio: 1,
          overflow: 'hidden',
          borderRadius: 16,
          borderWidth: 2,
          borderColor: pet.missing ? '#F97316' : '#D9E4DF',
          boxShadow: pet.missing ? '0 7px 20px rgba(249,115,22,0.18)' : '0 7px 20px rgba(15,50,38,0.11)',
          backgroundImage: pet.bg,
        }}
      >
        {pet.photo ? (
          <Image source={pet.photo} accessibilityLabel={`Foto de ${pet.name}`} resizeMode="cover" style={{ position: 'absolute', width: '100%', height: '100%' }} />
        ) : (
          <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 60 }}>{pet.emoji}</Text>
          </View>
        )}
        <View
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: pet.missing
              ? 'linear-gradient(to top, rgba(67,20,7,0.95), rgba(124,45,18,0.05) 50%, rgba(0,0,0,0.10))'
              : 'linear-gradient(to top, rgba(6,27,19,0.95), rgba(6,27,19,0.05) 50%, rgba(0,0,0,0.10))',
          }}
        />

        {pet.missing && (
          <View style={{ position: 'absolute', left: 10, top: 10, borderRadius: 999, backgroundColor: '#F97316', paddingHorizontal: 8, paddingVertical: 4 }}>
            <Text style={{ fontSize: 8, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.4, color: '#FFFFFF' }}>Desaparecido</Text>
          </View>
        )}
        <View
          style={{ position: 'absolute', right: 10, top: 10, width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)', backgroundColor: 'rgba(0,0,0,0.25)' }}
        >
          <ChevronRight size={16} color="#FFFFFF" />
        </View>

        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 12 }}>
          <Text display numberOfLines={1} style={{ fontSize: 19, lineHeight: 21, fontWeight: '800', letterSpacing: -0.5, color: '#FFFFFF' }}>
            {pet.name}
          </Text>
          <Text numberOfLines={1} style={{ marginTop: 4, fontSize: 9, fontWeight: '600', color: 'rgba(255,255,255,0.7)' }}>
            {pet.breed} · {pet.age}
          </Text>
          <View style={{ marginTop: 8, flexDirection: 'row', gap: 6 }}>
            {careItems.map(({ label, value, active, Icon }) => (
              <View
                key={label}
                accessibilityLabel={`${label}: ${value}`}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 8,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 1,
                  backgroundColor: active ? `${cardAccent}D1` : 'rgba(255,255,255,0.16)',
                  borderColor: active ? `${cardAccent}66` : 'rgba(255,255,255,0.18)',
                }}
              >
                <Icon size={14} color="#FFFFFF" />
              </View>
            ))}
          </View>
        </View>
      </View>
    </Touchable>
  );
}

// ─── Lista ──────────────────────────────────────────────────────────────────

export function MyPetsScreen({ navigate }: NavProps) {
  const [pets] = useState<Pet[]>(MY_PETS_INITIAL);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F3F7F5' }} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
      <PawTexture zIndex={1} />

      <GradientHeader gradient={GREEN_GRADIENT} paddingBottom={24} style={{ zIndex: 2 }}>
        <Text display style={{ fontSize: 25, lineHeight: 30, fontWeight: '800', letterSpacing: -0.75, color: '#FFFFFF' }}>
          Meus Pets
        </Text>
        <Text style={{ marginTop: 6, fontSize: 11, color: 'rgba(255,255,255,0.68)' }}>Identificação, saúde e cuidados em um só lugar</Text>
      </GradientHeader>

      <View style={{ zIndex: 2, paddingHorizontal: 16, paddingTop: 20, paddingBottom: 24 }}>
        {pets.length === 0 ? (
          <View style={{ alignItems: 'center', paddingVertical: 80 }}>
            <View style={{ width: 80, height: 80, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 20, backgroundColor: '#E6F6ED' }}>
              <PawPrint size={36} color="#008447" />
            </View>
            <Text display style={{ fontSize: 18, fontWeight: '800', color: '#1C3029' }}>Nenhum pet cadastrado</Text>
            <Text style={{ marginTop: 8, marginBottom: 24, maxWidth: 240, fontSize: 12, lineHeight: 19, textAlign: 'center', color: '#75857F' }}>
              Cadastre seu primeiro pet para manter identificação e dados de saúde sempre à mão.
            </Text>
            <Touchable onPress={() => navigate('my-pet-form')} style={{ height: 44, paddingHorizontal: 24, borderRadius: 12, justifyContent: 'center', backgroundColor: '#008447' }}>
              <Text style={{ fontSize: 12, fontWeight: '800', color: '#FFFFFF' }}>Cadastrar primeiro pet</Text>
            </Touchable>
          </View>
        ) : (
          <>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
              <Text display style={{ fontSize: 17, fontWeight: '800', color: '#1A2C26' }}>Companheiros cadastrados</Text>
              <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: '#E3F5EB' }}>
                <Text style={{ fontSize: 11, fontWeight: '800', color: '#007A3D' }}>
                  {pets.length} {pets.length === 1 ? 'pet' : 'pets'}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              {pets.map(pet => (
                <View key={pet.id} style={{ width: '47.9%' }}>
                  <PetCard pet={pet} onPress={() => navigate('my-pet-details', { pet })} />
                </View>
              ))}
            </View>

            <Touchable
              onPress={() => navigate('my-pet-form')}
              activeScale={0.98}
              style={{ marginTop: 12, height: 48, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: 'rgba(255,255,255,0.68)', borderWidth: 1, borderStyle: 'dashed', borderColor: '#9FCDB6' }}
            >
              <Plus size={16} color="#007A3D" />
              <Text style={{ fontSize: 11, fontWeight: '800', color: '#007A3D' }}>Adicionar outro pet</Text>
            </Touchable>

            <View style={{ marginTop: 20, borderRadius: 12, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#FFF8E8', borderWidth: 1, borderColor: '#F5DFAF' }}>
              <IconBox size={36} bg="#FFEDC2">
                <BadgeCheck size={16} color="#B56700" />
              </IconBox>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 11, fontWeight: '800', color: '#754500' }}>Identificação reforça a proteção</Text>
                <Text style={{ marginTop: 2, fontSize: 9, lineHeight: 14, color: '#9A650F' }}>Adicione o número do microchip para facilitar reencontros.</Text>
              </View>
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
}

// ─── Detalhes ───────────────────────────────────────────────────────────────

export function MyPetDetailsScreen({ navigate, goBack, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const pet: Pet = params?.pet ?? MY_PETS_INITIAL[0];
  const missingProfile = pet.missing ? MOCK_LOST.find(animal => animal.name === pet.name) : undefined;

  const healthItems = [
    { label: 'Vacinas', value: pet.vaccinated, positive: 'Em dia', negative: 'Pendente', Icon: Shield },
    { label: 'Castração', value: pet.castrated, positive: 'Realizada', negative: 'Não realizada', Icon: CheckCircle2 },
    { label: 'Microchip', value: !!pet.microchip, positive: 'Cadastrado', negative: 'Não cadastrado', Icon: BadgeCheck },
  ];

  const profileItems = [
    { label: 'Espécie', value: pet.species, Icon: PawPrint },
    { label: 'Sexo', value: pet.sex, Icon: User },
    { label: 'Nascimento', value: pet.birthday, Icon: Calendar },
    { label: 'Cor', value: pet.color, Icon: Droplets },
    { label: 'Peso', value: pet.weight, Icon: Gauge },
    { label: 'Raça', value: pet.breed, Icon: Star },
  ];

  const handleSharePet = () => {
    Share.share({ title: `${pet.name} — Meu pet`, message: `Conheça ${pet.name}, meu pet.` }).catch(() => undefined);
  };

  const openMissing = () =>
    missingProfile ? navigate('animal-details', { animal: missingProfile, fromRegistry: true }) : navigate('lost-animal');

  return (
    <View style={{ flex: 1, backgroundColor: pet.missing ? '#FFF7ED' : '#F3F7F5' }}>
      <GradientHeader gradient={pet.missing ? ORANGE_GRADIENT : GREEN_GRADIENT} paddingBottom={16} decorations={false}>
        <View style={{ position: 'absolute', top: -64, right: -48, width: 160, height: 160, borderRadius: 80, borderWidth: 1, borderColor: 'rgba(255,255,255,0.09)' }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <BackButton onPress={goBack} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Eyebrow color={pet.missing ? '#FED7AA' : '#8BE7B8'}>{pet.missing ? 'Alerta ativo' : 'Perfil cadastrado'}</Eyebrow>
            <Text display numberOfLines={1} style={{ fontSize: 18, fontWeight: '800', color: '#FFFFFF' }}>Meu pet</Text>
          </View>
          <HeaderButton onPress={() => navigate('my-pet-form', { pet })} label="Editar pet">
            <Edit2 size={17} color="#FFFFFF" />
          </HeaderButton>
          <HeaderButton onPress={handleSharePet} label="Compartilhar pet">
            <Share2 size={17} color="#FFFFFF" />
          </HeaderButton>
        </View>
      </GradientHeader>

      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <View style={{ height: 250, overflow: 'hidden', backgroundImage: pet.bg }}>
          {pet.photo ? (
            <Image source={pet.photo} accessibilityLabel={`Foto de ${pet.name}`} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
          ) : (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontSize: 96 }}>{pet.emoji}</Text>
            </View>
          )}
          <View
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: pet.missing
                ? 'linear-gradient(180deg, transparent 38%, rgba(67,20,7,0.88) 100%)'
                : 'linear-gradient(180deg, transparent 38%, rgba(5,30,21,0.82) 100%)',
            }}
          />
          {pet.missing && (
            <View style={{ position: 'absolute', left: 16, top: 16, borderRadius: 999, backgroundColor: '#F97316', paddingHorizontal: 12, paddingVertical: 6, boxShadow: '0 6px 14px rgba(0,0,0,0.2)' }}>
              <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.4, color: '#FFFFFF' }}>Desaparecido</Text>
            </View>
          )}
          <Text
            display
            numberOfLines={1}
            style={{ position: 'absolute', left: 16, right: 16, bottom: 20, fontSize: 28, lineHeight: 32, fontWeight: '800', letterSpacing: -0.84, color: '#FFFFFF' }}
          >
            {pet.name}
          </Text>
        </View>

        <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24, gap: 20 }}>
          {pet.missing && missingProfile && (
            <Touchable
              onPress={openMissing}
              activeScale={0.99}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 12, borderWidth: 1, borderColor: '#FED7AA', backgroundColor: '#FFF7ED', padding: 16, boxShadow: '0 5px 16px rgba(249,115,22,0.10)' }}
            >
              <IconBox bg="#F97316">
                <Search size={20} color="#FFFFFF" />
              </IconBox>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={{ fontSize: 12, fontWeight: '800', color: '#9A3412' }}>{pet.name} está desaparecido</Text>
                <Text style={{ marginTop: 2, fontSize: 10, lineHeight: 15, color: '#C2410C' }}>
                  O alerta está ativo para a comunidade. Toque para abrir e atualizar o perfil de busca.
                </Text>
              </View>
              <ChevronRight size={16} color="#F97316" />
            </Touchable>
          )}

          {/* Resumo */}
          <View style={{ flexDirection: 'row', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE5E2', boxShadow: '0 5px 18px rgba(15,50,38,0.06)' }}>
            {[
              { label: 'Idade', value: pet.age },
              { label: 'Peso', value: pet.weight },
              { label: 'Sexo', value: pet.sex },
            ].map((item, i) => (
              <View key={item.label} style={{ flex: 1, paddingHorizontal: 8, alignItems: 'center', borderLeftWidth: i ? 1 : 0, borderColor: '#DCE5E2' }}>
                <Text style={{ fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4, color: '#98A59F' }}>{item.label}</Text>
                <Text style={{ marginTop: 4, fontSize: 13, fontWeight: '800', color: '#2B4038' }}>{item.value}</Text>
              </View>
            ))}
          </View>

          {/* Saúde */}
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 12 }}>
              <View>
                <Eyebrow>Cuidados</Eyebrow>
                <Text display style={{ marginTop: 2, fontSize: 17, fontWeight: '800', color: '#1A2D26' }}>Saúde e proteção</Text>
              </View>
              <Touchable onPress={() => navigate('my-pet-form', { pet })} activeScale={1} activeOpacity={0.5}>
                <Text style={{ fontSize: 10, fontWeight: '800', color: '#008447' }}>Atualizar</Text>
              </Touchable>
            </View>

            <View style={{ gap: 8 }}>
              {healthItems.map(({ label, value, positive, negative, Icon }) => (
                <View
                  key={label}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 12, padding: 12, backgroundColor: value ? '#FFFFFF' : '#FAFBFA', borderWidth: 1, borderColor: value ? '#C9EBD7' : '#EEF1F0' }}
                >
                  <IconBox bg={value ? '#E8F7EF' : '#F5F7F6'}>
                    <Icon size={20} color={value ? '#008447' : '#B2BCB8'} />
                  </IconBox>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 12, fontWeight: '800', color: value ? '#2B4038' : '#9CA8A3' }}>{label}</Text>
                    <Text style={{ marginTop: 2, fontSize: 10, fontWeight: '600', color: value ? '#008447' : '#B0BAB6' }}>{value ? positive : negative}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Dados */}
          <View>
            <Text display style={{ marginBottom: 12, fontSize: 17, fontWeight: '800', color: '#1A2D26' }}>Dados do pet</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {profileItems.map(({ label, value, Icon }) => (
                <View
                  key={label}
                  style={{ width: '48.4%', flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 12, padding: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DFE6E3' }}
                >
                  <IconBox size={32} bg="#EAF6EF">
                    <Icon size={16} color="#008447" />
                  </IconBox>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={{ fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4, color: '#94A19C' }}>{label}</Text>
                    <Text numberOfLines={1} style={{ marginTop: 2, fontSize: 11, fontWeight: '800', color: '#30443C' }}>{value || '—'}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {!!pet.microchip && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 12, padding: 16, backgroundColor: '#EAF8F0', borderWidth: 1, borderColor: '#C8EBD7' }}>
              <IconBox bg="#D7F1E1">
                <BadgeCheck size={18} color="#008447" />
              </IconBox>
              <View>
                <Text style={{ fontSize: 10, fontWeight: '700', color: '#42805F' }}>Número do microchip</Text>
                <Text style={{ marginTop: 2, fontSize: 12, fontWeight: '800', color: '#075F37' }}>{pet.microchip}</Text>
              </View>
            </View>
          )}

          {!!pet.vet && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 12, padding: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DFE6E3' }}>
              <IconBox bg="#EAF4FC">
                <Stethoscope size={20} color="#0369A1" />
              </IconBox>
              <View>
                <Text style={{ fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4, color: '#94A3AF' }}>Veterinário de confiança</Text>
                <Text style={{ marginTop: 2, fontSize: 12, fontWeight: '800', color: '#30443C' }}>{pet.vet}</Text>
              </View>
            </View>
          )}

          {!!pet.notes && (
            <View style={{ overflow: 'hidden', borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DFE6E3' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderColor: '#EDF1EF' }}>
                <MessageSquare size={16} color="#008447" />
                <Text style={{ fontSize: 12, fontWeight: '800', color: '#30443C' }}>Observações</Text>
              </View>
              <Text style={{ paddingHorizontal: 16, paddingVertical: 14, fontSize: 12, lineHeight: 19, color: '#61736C' }}>{pet.notes}</Text>
            </View>
          )}
        </View>
      </ScrollView>

      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 16 + insets.bottom, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#E1E8E5', boxShadow: '0 -8px 24px rgba(15,50,38,0.08)' }}>
        <Touchable
          onPress={openMissing}
          style={{ height: 48, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#FFF4E8', borderWidth: 1, borderColor: '#FED7AA' }}
        >
          <Search size={16} color="#C2410C" />
          <Text style={{ fontSize: 11, fontWeight: '800', color: '#C2410C' }}>{pet.missing ? 'Ver perfil de desaparecido' : 'Informar perda'}</Text>
        </Touchable>
      </View>
    </View>
  );
}

// ─── Formulário ─────────────────────────────────────────────────────────────

const MAX_PHOTOS = 5;

function FormSection({ eyebrow, title, children }: { eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <View style={{ borderRadius: 12, padding: 16, gap: 16, backgroundColor: '#FFFFFF', ...CARD_BORDER }}>
      <View>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Text style={{ marginTop: eyebrow ? 2 : 0, fontSize: 15, fontWeight: '800', color: '#1B3028' }}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <Text style={{ marginBottom: 8, fontSize: 14, fontWeight: '500', color: '#374151' }}>{children}</Text>;
}

export function MyPetFormScreen({ navigate, goBack, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const editing: Pet | undefined = params?.pet;
  const editingIsOtherSpecies = !!editing && !['Cão', 'Gato'].includes(editing.species);
  const [name, setName] = useState(editing?.name ?? '');
  const [species, setSpecies] = useState(editingIsOtherSpecies ? 'Outro' : editing?.species ?? 'Cão');
  const [otherSpecies, setOtherSpecies] = useState(editingIsOtherSpecies ? editing?.species ?? '' : '');
  const [breed, setBreed] = useState(editing?.breed ?? '');
  const [age, setAge] = useState(editing?.age ?? '');
  const [sex, setSex] = useState(editing?.sex ?? 'Macho');
  const [color, setColor] = useState(editing?.color ?? '');
  const [weight, setWeight] = useState(editing?.weight ?? '');
  const [vaccinated, setVaccinated] = useState(editing?.vaccinated ?? false);
  const [castrated, setCastrated] = useState(editing?.castrated ?? false);
  const [microchip, setMicrochip] = useState(editing?.microchip ?? '');
  const [vet, setVet] = useState(editing?.vet ?? '');
  const [notes, setNotes] = useState(editing?.notes ?? '');
  const [photos, setPhotos] = useState<ImageSourcePropType[]>(editing?.photo ? [editing.photo] : []);
  const [loading, setLoading] = useState(false);

  const pickPhotos = async () => {
    const remaining = MAX_PHOTOS - photos.length;
    if (remaining <= 0) return;
    const result = await launchImageLibrary({ mediaType: 'photo', selectionLimit: remaining, quality: 0.8 });
    const picked = (result.assets ?? []).filter(a => !!a.uri).map(a => ({ uri: a.uri! }));
    if (picked.length) setPhotos(current => [...current, ...picked].slice(0, MAX_PHOTOS));
  };

  const removePhoto = (index: number) => setPhotos(current => current.filter((_, i) => i !== index));

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('my-pets');
    }, 1200);
  };

  const canSave = !!name.trim() && (species !== 'Outro' || !!otherSpecies.trim());

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F7F5' }}>
      <GradientHeader gradient={GREEN_GRADIENT} paddingBottom={24}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <BackButton onPress={goBack} />
          <View>
            <Eyebrow color="#89E8B7">{editing ? 'Atualizar cadastro' : 'Novo cadastro'}</Eyebrow>
            <Text display style={{ fontSize: 20, lineHeight: 25, fontWeight: '800', color: '#FFFFFF' }}>{editing ? 'Editar pet' : 'Adicionar pet'}</Text>
          </View>
        </View>
      </GradientHeader>

      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 40 + insets.bottom, gap: 16 }}
      >
        {/* Galeria */}
        <View style={{ borderRadius: 12, padding: 16, backgroundColor: '#FFFFFF', ...CARD_BORDER }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: '800', color: '#1B3028' }}>Fotos do pet</Text>
              <Text style={{ marginTop: 2, fontSize: 10, color: '#7C8C86' }}>Adicione até 5 fotos de ângulos diferentes</Text>
            </View>
            <View style={{ paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, backgroundColor: '#E8F6EE' }}>
              <Text style={{ fontSize: 10, fontWeight: '800', color: '#007A3D' }}>{photos.length}/{MAX_PHOTOS}</Text>
            </View>
          </View>

          {photos.length === 0 ? (
            <Touchable
              onPress={pickPhotos}
              activeScale={0.99}
              style={{ height: 128, borderRadius: 12, borderWidth: 2, borderStyle: 'dashed', borderColor: '#AAD7BE', backgroundColor: '#F3FBF6', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            >
              <IconBox size={44} bg="#DDF3E6">
                <Camera size={20} color="#008447" />
              </IconBox>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 11, fontWeight: '800', color: '#008447' }}>Selecionar fotos</Text>
                <Text style={{ marginTop: 2, fontSize: 9, color: '#6C897B' }}>A primeira será usada como capa</Text>
              </View>
            </Touchable>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 4 }}>
              {photos.map((photo, index) => (
                <View key={index} style={{ width: 104, height: 104, borderRadius: 12, overflow: 'hidden', backgroundColor: '#E8EEEB' }}>
                  <Image source={photo} accessibilityLabel={`Foto ${index + 1} do pet`} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
                  {index === 0 && (
                    <View style={{ position: 'absolute', left: 6, bottom: 6, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: 'rgba(4,61,44,0.76)' }}>
                      <Text style={{ fontSize: 8, fontWeight: '800', color: '#FFFFFF' }}>CAPA</Text>
                    </View>
                  )}
                  <Touchable
                    onPress={() => removePhoto(index)}
                    accessibilityLabel={`Remover foto ${index + 1}`}
                    activeScale={0.9}
                    style={{ position: 'absolute', top: 6, right: 6, width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(15,23,42,0.68)' }}
                  >
                    <X size={14} color="#FFFFFF" />
                  </Touchable>
                </View>
              ))}
              {photos.length < MAX_PHOTOS && (
                <Touchable
                  onPress={pickPhotos}
                  style={{ width: 104, height: 104, borderRadius: 12, borderWidth: 2, borderStyle: 'dashed', borderColor: '#B9DCC8', backgroundColor: '#F4FAF6', alignItems: 'center', justifyContent: 'center', gap: 4 }}
                >
                  <Plus size={20} color="#008447" />
                  <Text style={{ fontSize: 9, fontWeight: '800', color: '#008447' }}>Outra foto</Text>
                </Touchable>
              )}
            </ScrollView>
          )}
        </View>

        {/* Identificação */}
        <FormSection eyebrow="Identificação" title="Informações principais">
          <Input label="Nome do pet" placeholder="Ex: Mel, Simba, Thor..." value={name} onChangeText={setName} leftIcon={<PawPrint size={16} color="#9CA3AF" />} />

          <View>
            <FieldLabel>Espécie</FieldLabel>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {[
                { id: 'Cão', emoji: '🐕' },
                { id: 'Gato', emoji: '🐈' },
                { id: 'Outro', emoji: '🐾' },
              ].map(option => {
                const selected = species === option.id;
                return (
                  <Touchable
                    key={option.id}
                    onPress={() => setSpecies(option.id)}
                    activeScale={0.95}
                    accessibilityState={{ selected }}
                    style={{ flex: 1, height: 64, borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 4, borderWidth: 2, backgroundColor: selected ? '#E8F7EF' : '#F5F7F6', borderColor: selected ? '#00A651' : '#E3E8E6' }}
                  >
                    <Text style={{ fontSize: 20 }}>{option.emoji}</Text>
                    <Text style={{ fontSize: 10, fontWeight: '800', color: selected ? '#007A3D' : '#617069' }}>{option.id}</Text>
                  </Touchable>
                );
              })}
            </View>
          </View>

          {species === 'Outro' && (
            <Input label="Qual é a espécie?" placeholder="Ex: Ave, coelho, tartaruga..." value={otherSpecies} onChangeText={setOtherSpecies} />
          )}

          <Input label="Raça" placeholder="Ex: SRD, Labrador, Persa..." value={breed} onChangeText={setBreed} />

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Input label="Idade" placeholder="Ex: 2 anos" value={age} onChangeText={setAge} />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="Peso" placeholder="Ex: 8 kg" value={weight} onChangeText={setWeight} />
            </View>
          </View>

          <View>
            <FieldLabel>Sexo</FieldLabel>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {['Macho', 'Fêmea'].map(option => {
                const selected = sex === option;
                return (
                  <Touchable
                    key={option}
                    onPress={() => setSex(option)}
                    activeScale={0.95}
                    accessibilityState={{ selected }}
                    style={{ flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, backgroundColor: selected ? '#007A3D' : '#F1F5F3', borderColor: selected ? '#007A3D' : '#E0E7E3' }}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '800', color: selected ? '#FFFFFF' : '#566860' }}>{option}</Text>
                  </Touchable>
                );
              })}
            </View>
          </View>

          <Input label="Cor predominante" placeholder="Ex: Preto e branco, dourado..." value={color} onChangeText={setColor} />
        </FormSection>

        {/* Saúde */}
        <FormSection eyebrow="Cuidados" title="Saúde e identificação">
          {[
            { label: 'Vacinas em dia', sub: 'Carteira de vacinação atualizada', value: vaccinated, onChange: setVaccinated, Icon: Shield },
            { label: 'Castrado ou esterilizado', sub: 'Procedimento já realizado', value: castrated, onChange: setCastrated, Icon: CheckCircle2 },
          ].map(({ label, sub, value, onChange, Icon }) => (
            <View
              key={label}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 12, padding: 12, borderWidth: 1, backgroundColor: value ? '#EDF9F2' : '#F6F8F7', borderColor: value ? '#C5EBD5' : '#E4E9E7' }}
            >
              <IconBox size={36} bg={value ? '#D6F2E1' : '#E9EEEC'}>
                <Icon size={16} color={value ? '#008447' : '#88968F'} />
              </IconBox>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={{ fontSize: 12, fontWeight: '800', color: '#273A33' }}>{label}</Text>
                <Text style={{ marginTop: 2, fontSize: 9, color: '#7B8A84' }}>{sub}</Text>
              </View>
              <Switch checked={value} onCheckedChange={onChange} />
            </View>
          ))}

          <Input label="Número do microchip (opcional)" placeholder="Digite os 15 dígitos" keyboardType="number-pad" maxLength={15} value={microchip} onChangeText={setMicrochip} />
        </FormSection>

        {/* Informações adicionais */}
        <FormSection title="Informações adicionais">
          <Input label="Veterinário de confiança (opcional)" placeholder="Nome e telefone" value={vet} onChangeText={setVet} leftIcon={<Stethoscope size={16} color="#9CA3AF" />} />
          <Textarea label="Observações (opcional)" placeholder="Alergias, comportamento, medicamentos..." value={notes} onChangeText={setNotes} numberOfLines={3} />
        </FormSection>

        <Touchable
          onPress={handleSave}
          disabled={!canSave || loading}
          activeScale={0.98}
          style={{ height: 56, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: !canSave || loading ? 0.5 : 1, backgroundImage: 'linear-gradient(135deg, #045237, #00A651)', boxShadow: '0 7px 20px rgba(0,166,81,0.28)' }}
        >
          {loading && <LoadingSpinner color="rgba(255,255,255,0.8)" />}
          <Text style={{ fontSize: 14, fontWeight: '800', color: '#FFFFFF' }}>{loading ? 'Salvando...' : editing ? 'Salvar alterações' : 'Cadastrar pet'}</Text>
        </Touchable>
      </ScrollView>
    </View>
  );
}
