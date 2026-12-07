import React, { useState } from 'react';
import { Image, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BadgeCheck, Calendar, Camera, Check, CheckCircle, Clock, Eye, MapPin, PawPrint, Search, Shield, Sparkles, X } from 'lucide-react-native';
import { NavProps } from '../../navigation/types';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { Button } from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui/Input';
import { Checkbox, Chip } from '../../components/ui/controls';
import { BackBar } from '../../components/shared';
import { BackButton, GradientHeader } from '../../components/headers';
import { FieldLabel, FormHeader, InfoNote, MapPlaceholder, PhotoField } from '../../components/forms';
import { PawTexture } from '../../components/PawTexture';
import { AnimalRecord, MOCK_FOUND, MOCK_LOST } from '../../data/animals';
import { usePhotoPicker } from '../../lib/usePhotoPicker';
import { COLORS } from '../../theme/tokens';

// Telas de animais que no protótipo ficavam em App.tsx.

// ─── Cadastrar animal ───────────────────────────────────────────────────────

const VACCINES = ['Antirrábica', 'Polivalente', 'Giárdia', 'Gripe'];

export function RegisterAnimalScreen({ goBack }: NavProps) {
  const insets = useSafeAreaInsets();
  const [species, setSpecies] = useState('Cão');
  const [sex, setSex] = useState('Macho');
  const [vaccines, setVaccines] = useState<Set<string>>(new Set());
  const photo = usePhotoPicker(1);

  const toggleVaccine = (v: string) =>
    setVaccines(current => {
      const next = new Set(current);
      if (next.has(v)) next.delete(v);
      else next.add(v);
      return next;
    });

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <BackBar title="Cadastrar Animal" onBack={goBack} />
      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 32 + insets.bottom, gap: 20 }}
      >
        <View style={{ alignItems: 'center' }}>
          <Touchable
            onPress={photo.photos.length ? () => photo.remove(0) : photo.pick}
            accessibilityLabel={photo.photos.length ? 'Remover foto' : 'Adicionar foto'}
            style={{ width: 96, height: 96, borderRadius: 48, overflow: 'hidden', borderWidth: 2, borderStyle: 'dashed', borderColor: COLORS.primary, backgroundColor: 'rgba(0,102,204,0.05)', alignItems: 'center', justifyContent: 'center', gap: 4 }}
          >
            {photo.photos[0] ? (
              <Image source={photo.photos[0]} style={{ width: '100%', height: '100%' }} />
            ) : (
              <>
                <Camera size={24} color={COLORS.primary} />
                <Text style={{ fontSize: 12, fontWeight: '500', color: COLORS.primary }}>Foto</Text>
              </>
            )}
          </Touchable>
        </View>

        <Input label="Nome" placeholder="Nome do animal" leftIcon={<PawPrint size={16} color="#9CA3AF" />} />

        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <FieldLabel>Espécie</FieldLabel>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {['Cão', 'Gato'].map(s => (
                <Chip key={s} selected={species === s} onPress={() => setSpecies(s)}>{s}</Chip>
              ))}
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <FieldLabel>Sexo</FieldLabel>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {['Macho', 'Fêmea'].map(s => (
                <Chip key={s} selected={sex === s} onPress={() => setSex(s)}>{s}</Chip>
              ))}
            </View>
          </View>
        </View>

        <Input label="Raça" placeholder="Ex: Golden Retriever, SRD" />
        <Input label="Cor" placeholder="Ex: Dourado, preto e branco" />
        <Input label="Idade aproximada" placeholder="Ex: 2 anos" />
        <Input label="Número do microchip" placeholder="000.000.000.000.000" keyboardType="number-pad" />

        <View style={{ gap: 12, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, backgroundColor: '#FFFFFF' }}>
          <Text style={{ fontSize: 14, fontWeight: '600' }}>Vacinas em dia?</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 12 }}>
            {VACCINES.map(v => (
              <Touchable key={v} onPress={() => toggleVaccine(v)} activeScale={1} accessibilityRole="checkbox" accessibilityState={{ checked: vaccines.has(v) }} style={{ width: '50%', flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Checkbox checked={vaccines.has(v)} onCheckedChange={() => toggleVaccine(v)} />
                <Text style={{ fontSize: 14, color: COLORS.mutedForeground }}>{v}</Text>
              </Touchable>
            ))}
          </View>
        </View>

        <Button size="lg" onPress={goBack}>Cadastrar Animal</Button>
      </ScrollView>
    </View>
  );
}

// ─── Correspondência ────────────────────────────────────────────────────────

const MOCK_MATCH = {
  compatibility: 87,
  distanceBetween: '320 m',
  lost: MOCK_LOST[0],
  found: {
    ...MOCK_FOUND[1],
    breed: 'Labrador mix',
    size: 'Grande',
    color: 'Dourado',
    neighborhood: 'Quadra 304 Sul',
    date: '19/06/2026',
  } as AnimalRecord,
};

const COMPARE_COLS = { field: 72, mid: 28 };

export function AnimalMatchScreen({ navigate, goBack }: NavProps) {
  const insets = useSafeAreaInsets();
  const { lost, found, compatibility, distanceBetween } = MOCK_MATCH;
  const [confirmed, setConfirmed] = useState<null | 'yes' | 'no'>(null);

  const comparisons = [
    { label: 'Espécie', lostVal: lost.species, foundVal: found.species, match: lost.species === found.species },
    { label: 'Porte', lostVal: lost.size, foundVal: found.size, match: lost.size === found.size },
    { label: 'Cor', lostVal: lost.color, foundVal: found.color, match: false },
    { label: 'Bairro', lostVal: lost.neighborhood, foundVal: found.neighborhood, match: false },
  ];

  const card = { borderRadius: 16, borderWidth: 1, borderColor: '#DFE6EF', backgroundColor: '#FFFFFF', boxShadow: '0 5px 18px rgba(15,35,66,0.05)' } as const;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F7FB' }} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
      <PawTexture zIndex={1} />
      <GradientHeader gradient="linear-gradient(135deg, #092F61 0%, #164D9A 50%, #5130A9 100%)" paddingBottom={64} decorations={false} style={{ zIndex: 1 }}>
        <View style={{ position: 'absolute', right: -64, top: -80, width: 208, height: 208, borderRadius: 104, borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)' }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <BackButton onPress={goBack} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.2, color: '#BFDBFE' }}>Análise inteligente</Text>
            <Text display style={{ marginTop: 2, fontSize: 20, fontWeight: '800', letterSpacing: -0.5, color: '#FFFFFF' }}>Possível correspondência</Text>
          </View>
          <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)', backgroundColor: 'rgba(255,255,255,0.10)' }}>
            <Sparkles size={18} color="#FFFFFF" />
          </View>
        </View>
      </GradientHeader>

      <View style={{ zIndex: 2, marginTop: -40, paddingHorizontal: 16, paddingBottom: 40 + insets.bottom, gap: 16 }}>
        {/* Compatibilidade */}
        <View style={{ ...card, borderColor: '#DCE5F2', flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, boxShadow: '0 12px 30px rgba(15,35,66,0.14)' }}>
          <View style={{ width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F3FF', boxShadow: 'inset 0 0 0 6px #EDE9FE' }}>
            <Text style={{ fontSize: 23, lineHeight: 25, fontWeight: '800', color: '#6D28D9' }}>{compatibility}%</Text>
            <Text style={{ marginTop: 2, fontSize: 8, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.4, color: '#8B5CF6' }}>similar</Text>
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ fontSize: 14, fontWeight: '800', color: '#26354A' }}>Alta compatibilidade</Text>
            <Text style={{ marginTop: 4, fontSize: 10, lineHeight: 15, color: '#718096' }}>Os registros possuem características físicas e localização próximas.</Text>
            <View style={{ marginTop: 8, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: '#EEF3FF' }}>
              <MapPin size={12} color="#2353B3" />
              <Text style={{ fontSize: 9, fontWeight: '800', color: '#2353B3' }}>{distanceBetween} entre os registros</Text>
            </View>
          </View>
        </View>

        {/* Os dois registros */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {[
            { animal: lost, label: 'Desaparecido', color: '#F97316', Icon: Search },
            { animal: found, label: 'Encontrado', color: '#00A651', Icon: Check },
          ].map(({ animal, label, color, Icon }) => (
            <Touchable
              key={label}
              onPress={() => navigate('animal-details', { animal })}
              activeScale={0.98}
              style={{ flex: 1, overflow: 'hidden', borderRadius: 16, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: `${color}35`, boxShadow: '0 5px 18px rgba(15,35,66,0.07)' }}
            >
              <View style={{ height: 144, overflow: 'hidden', backgroundImage: animal.bg }}>
                {animal.photo ? (
                  <Image source={animal.photo} accessibilityLabel={`${label}: ${animal.name ?? animal.species}`} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
                ) : (
                  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: 48 }}>{animal.emoji}</Text>
                  </View>
                )}
                <View style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent)' }} />
                <View style={{ position: 'absolute', left: 10, bottom: 10, flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, backgroundColor: color }}>
                  <Icon size={14} color="#FFFFFF" />
                  <Text style={{ fontSize: 8, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.4, color: '#FFFFFF' }}>{label}</Text>
                </View>
              </View>
              <View style={{ padding: 12 }}>
                <Text numberOfLines={1} style={{ fontSize: 14, fontWeight: '800', color: '#26354A' }}>{animal.name ?? 'Sem identificação'}</Text>
                <Text numberOfLines={1} style={{ marginTop: 2, fontSize: 9, fontWeight: '600', color: '#718096' }}>{animal.breed}</Text>
                <View style={{ marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <MapPin size={12} color={color} />
                  <Text numberOfLines={1} style={{ flex: 1, fontSize: 9, color: '#8A97A9' }}>{animal.neighborhood}</Text>
                </View>
              </View>
            </Touchable>
          ))}
        </View>

        {/* Comparativo */}
        <View style={{ ...card, overflow: 'hidden' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderColor: '#EDF1F5' }}>
            <View>
              <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, color: '#7C3AED' }}>Comparativo</Text>
              <Text style={{ marginTop: 2, fontSize: 14, fontWeight: '800', color: '#26354A' }}>Características dos registros</Text>
            </View>
            <BadgeCheck size={20} color="#7C3AED" />
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 8, backgroundColor: '#F8FAFC' }}>
            {['Campo', 'Desaparecido', '', 'Encontrado'].map((h, i) => (
              <Text
                key={i}
                style={{
                  width: i === 0 ? COMPARE_COLS.field : i === 2 ? COMPARE_COLS.mid : undefined,
                  flex: i === 1 || i === 3 ? 1 : undefined,
                  textAlign: i === 1 ? 'right' : 'left',
                  fontSize: 8,
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  letterSpacing: 0.4,
                  color: '#94A3B8',
                }}
              >
                {h}
              </Text>
            ))}
          </View>
          {comparisons.map((c, index) => (
            <View key={c.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: index ? 1 : 0, borderColor: '#EDF1F5' }}>
              <Text style={{ width: COMPARE_COLS.field, fontSize: 10, fontWeight: '700', color: '#8A97A9' }}>{c.label}</Text>
              <Text numberOfLines={1} style={{ flex: 1, textAlign: 'right', fontSize: 10, fontWeight: '800', color: '#3D4A5D' }}>{c.lostVal}</Text>
              <View style={{ width: 24, marginHorizontal: 2, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: c.match ? '#DCFCE7' : '#FEF3C7' }}>
                {c.match ? <Check size={14} color="#00A651" /> : <Text style={{ fontSize: 10, fontWeight: '800', color: '#D97706' }}>≈</Text>}
              </View>
              <Text numberOfLines={1} style={{ flex: 1, fontSize: 10, fontWeight: '800', color: '#3D4A5D' }}>{c.foundVal}</Text>
            </View>
          ))}
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#DDD6FE', backgroundColor: '#F5F3FF' }}>
          <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
            <Sparkles size={16} color="#7C3AED" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: '#5B21B6' }}>Análise automática</Text>
            <Text style={{ marginTop: 4, fontSize: 10, lineHeight: 15, color: '#6D5A94' }}>
              A semelhança é uma estimativa. Compare as fotos e confirme características que somente o tutor reconheceria.
            </Text>
          </View>
        </View>

        {confirmed === null ? (
          <View style={{ ...card, padding: 16 }}>
            <Text style={{ textAlign: 'center', fontSize: 15, fontWeight: '800', color: '#26354A' }}>É o mesmo animal?</Text>
            <Text style={{ marginTop: 4, textAlign: 'center', fontSize: 10, color: '#8A97A9' }}>Sua confirmação ajuda a aproximar o animal do tutor.</Text>
            <View style={{ marginTop: 16, flexDirection: 'row', gap: 10 }}>
              <Touchable
                onPress={() => setConfirmed('no')}
                style={{ flex: 1, height: 48, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1, borderColor: '#DDE5EF', backgroundColor: '#FFFFFF' }}
              >
                <X size={16} color="#64748B" />
                <Text style={{ fontSize: 11, fontWeight: '800', color: '#64748B' }}>Não corresponde</Text>
              </Touchable>
              <Touchable
                onPress={() => setConfirmed('yes')}
                style={{ flex: 1, height: 48, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#00A651', boxShadow: '0 6px 16px rgba(0,166,81,0.25)' }}
              >
                <Check size={16} color="#FFFFFF" />
                <Text style={{ fontSize: 11, fontWeight: '800', color: '#FFFFFF' }}>Confirmar</Text>
              </Touchable>
            </View>
          </View>
        ) : confirmed === 'yes' ? (
          <View style={{ alignItems: 'center', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#BBF7D0', backgroundColor: '#F0FDF4' }}>
            <View style={{ width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#00A651' }}>
              <CheckCircle size={24} color="#FFFFFF" />
            </View>
            <Text style={{ marginTop: 12, fontSize: 15, fontWeight: '800', color: '#166534' }}>Correspondência confirmada</Text>
            <Text style={{ marginTop: 4, fontSize: 10, lineHeight: 15, textAlign: 'center', color: '#57906A' }}>
              Os responsáveis serão notificados para validar o reencontro com segurança.
            </Text>
            <Touchable onPress={goBack} style={{ marginTop: 16, alignSelf: 'stretch', height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#00A651' }}>
              <Text style={{ fontSize: 11, fontWeight: '800', color: '#FFFFFF' }}>Concluir</Text>
            </Touchable>
          </View>
        ) : (
          <View style={{ alignItems: 'center', padding: 20, borderRadius: 16, borderWidth: 1, borderColor: '#DFE6EF', backgroundColor: '#FFFFFF' }}>
            <View style={{ width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F5F9' }}>
              <X size={24} color="#64748B" />
            </View>
            <Text style={{ marginTop: 12, fontSize: 14, fontWeight: '800', color: '#304054' }}>Correspondência descartada</Text>
            <Text style={{ marginTop: 4, fontSize: 10, textAlign: 'center', color: '#8A97A9' }}>O sistema continuará procurando outras possibilidades.</Text>
            <Touchable onPress={goBack} style={{ marginTop: 16, alignSelf: 'stretch', height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0066CC' }}>
              <Text style={{ fontSize: 11, fontWeight: '800', color: '#FFFFFF' }}>Voltar à lista</Text>
            </Touchable>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

// ─── Informar avistamento ───────────────────────────────────────────────────

export function ReportSightingScreen({ goBack, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const animal: AnimalRecord = params?.animal ?? MOCK_LOST[0];
  const isLost = animal.type === 'lost';
  const accentColor = isLost ? '#F97316' : '#00A651';
  const accentBg = isLost ? '#FFF7ED' : '#F0FDF4';
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const photos = usePhotoPicker(3);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 1500);
  };

  if (done) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24, paddingHorizontal: 32, backgroundColor: COLORS.background }}>
        <View style={{ width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F0FDF4' }}>
          <CheckCircle size={40} color="#22C55E" />
        </View>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontSize: 20, fontWeight: '700', color: '#111827' }}>Avistamento registrado!</Text>
          <Text style={{ marginTop: 8, fontSize: 14, lineHeight: 20, textAlign: 'center', color: '#6B7280' }}>
            O tutor e a equipe da SSP/TO foram notificados. Muito obrigado pela colaboração!
          </Text>
        </View>
        <Button size="lg" style={{ alignSelf: 'stretch' }} onPress={goBack}>Voltar aos detalhes</Button>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.background }}>
      <FormHeader
        title="Informar Avistamento"
        subtitle={animal.name ? `Vi ${animal.name}!` : 'Registre onde você viu este animal'}
        gradient={isLost ? 'linear-gradient(135deg, #C2410C, #F97316)' : 'linear-gradient(135deg, #006431, #00A651)'}
        goBack={goBack}
      />

      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 32 + insets.bottom, gap: 20 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#F0F2F5', backgroundColor: '#FFFFFF' }}>
          <View style={{ width: 48, height: 48, borderRadius: 12, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundImage: animal.bg }}>
            {animal.photo ? <Image source={animal.photo} style={{ width: '100%', height: '100%' }} /> : <Text style={{ fontSize: 24 }}>{animal.emoji}</Text>}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>{animal.name ?? 'Animal sem nome'}</Text>
            <Text style={{ fontSize: 12, color: '#6B7280' }}>{animal.species} · {animal.breed}</Text>
          </View>
          <View style={{ paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, backgroundColor: accentBg }}>
            <Text style={{ fontSize: 10, fontWeight: '700', color: accentColor }}>{isLost ? 'PERDIDO' : 'ENCONTRADO'}</Text>
          </View>
        </View>

        <View style={{ gap: 12 }}>
          <View>
            <FieldLabel>Onde você viu este animal?</FieldLabel>
            <MapPlaceholder accent={accentColor} cell={25} />
          </View>
          <Input label="Endereço / Bairro" placeholder="Ex: Jardim Aureny III, Palmas/TO" leftIcon={<MapPin size={16} color="#9CA3AF" />} />
        </View>

        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <Input label="Data do avistamento" placeholder="DD/MM/AAAA" leftIcon={<Calendar size={16} color="#9CA3AF" />} />
          </View>
          <View style={{ flex: 1 }}>
            <Input label="Horário" placeholder="HH:MM" leftIcon={<Clock size={16} color="#9CA3AF" />} />
          </View>
        </View>

        <View>
          <FieldLabel>Foto (opcional, mas recomendada)</FieldLabel>
          <PhotoField
            photos={photos.photos}
            onPick={photos.pick}
            onRemove={photos.remove}
            max={3}
            accent={accentColor}
            accentBg={accentBg}
            height={128}
            title="Adicionar foto do avistamento"
            hint="Toque para escolher da galeria"
          />
        </View>

        <Textarea label="Observações" placeholder="Descreva a situação do animal, comportamento, se estava com alguém, etc." numberOfLines={3} />

        <InfoNote icon={<Shield size={16} color="#9CA3AF" />} bg="#F0F4F8" color="#6B7280">
          Seu avistamento será verificado e notificará automaticamente o tutor cadastrado.
        </InfoNote>

        <Button size="lg" loading={loading} style={{ backgroundColor: accentColor }} onPress={handleSubmit} leftIcon={<Eye size={20} color="#FFFFFF" />}>
          Registrar Avistamento
        </Button>
      </ScrollView>
    </View>
  );
}
