import React, { useEffect, useRef, useState } from 'react';
import { Image, ScrollView, Share, View } from 'react-native';
import type { ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Asset, launchCamera, launchImageLibrary } from 'react-native-image-picker';
import {
  Activity, AlertCircle, AlertTriangle, ArrowLeft, Bell, Calendar, Camera, Check, CheckCircle, CheckCircle2, ChevronRight,
  ClipboardList, Clock, Droplets, Gavel, Home, Image as ImageIcon, Info, Lightbulb, Lock, Mail, MapPin, Navigation, PawPrint,
  Pencil, Phone, Pill, Plus, RotateCcw, Send, Share2, Shield, ShoppingBag, Siren, User, Video, X,
} from 'lucide-react-native';
import { NavProps } from '../../navigation/types';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { Input, Textarea } from '../../components/ui/Input';
import { Badge, LoadingSpinner, Switch } from '../../components/ui/controls';
import { BackButton, GradientHeader, HeaderButton } from '../../components/headers';
import { FieldLabel } from '../../components/forms';
import Svg, { Defs, Line, Pattern, Rect } from 'react-native-svg';

// Porta de src/app/screens/ComplaintScreens.tsx do protótipo.

const RED = '#DC2626';
const RED_GRADIENT = 'linear-gradient(150deg, #991B1B 0%, #DC2626 100%)';

export const COMPLAINT_TYPES = [
  { id: 'abuse', label: 'Maus-tratos', desc: 'Violência física ou psicológica', Icon: AlertTriangle, color: '#DC2626', bg: '#FEF2F2' },
  { id: 'abandon', label: 'Abandono', desc: 'Animal largado sem cuidados', Icon: PawPrint, color: '#F97316', bg: '#FFF7ED' },
  { id: 'injured', label: 'Animal ferido', desc: 'Necessita socorro imediato', Icon: Activity, color: '#DC2626', bg: '#FFF0F0' },
  { id: 'poison', label: 'Envenenamento', desc: 'Intoxicação suspeita', Icon: Pill, color: '#7C3AED', bg: '#F5F3FF' },
  { id: 'illegal', label: 'Comércio Ilegal', desc: 'Venda ilegal de animais', Icon: ShoppingBag, color: '#0066CC', bg: '#EFF6FF' },
  { id: 'fights', label: 'Rinhas', desc: 'Brigas promovidas', Icon: Siren, color: '#991B1B', bg: '#FFF0F0' },
  { id: 'neglect', label: 'Sem água/alimento', desc: 'Privação de necessidades básicas', Icon: Droplets, color: '#0891B2', bg: '#F0FDFF' },
  { id: 'other', label: 'Outro', desc: 'Situação não listada acima', Icon: Info, color: '#6B7280', bg: '#F9FAFB' },
];

export const URGENCY_OPTIONS = [
  { id: 'low', label: 'Baixa', desc: 'Sem risco imediato', color: '#059669', bg: '#D1FAE5' },
  { id: 'medium', label: 'Média', desc: 'Situação preocupante', color: '#D97706', bg: '#FEF3C7' },
  { id: 'high', label: 'Alta', desc: 'Animal em perigo', color: '#DC2626', bg: '#FEF2F2' },
];

const initialForm = {
  typeId: '',
  typeName: '',
  typeColor: '',
  address: '',
  lat: '-10.1840',
  lng: '-48.3336',
  description: '',
  animalCount: '1',
  species: [] as string[],
  urgency: 'medium',
  date: '',
  time: '',
  isAnonymous: false,
  reporterName: '',
  reporterPhone: '',
  reporterEmail: '',
};
type ComplaintForm = typeof initialForm;

/** Mapa ilustrativo com grade e "ruas" (o protótipo também não usa mapa real aqui). */
function StreetGrid({ height, cell = 36, children }: { height: number; cell?: number; children?: React.ReactNode }) {
  return (
    <View style={{ height, borderRadius: 12, overflow: 'hidden', backgroundColor: '#D4E8F0' }}>
      <Svg width="100%" height="100%" style={{ position: 'absolute' }}>
        <Defs>
          <Pattern id={`street-${cell}`} width={cell} height={cell} patternUnits="userSpaceOnUse">
            <Line x1="0" y1="0" x2={cell} y2="0" stroke="#BDDCE8" strokeWidth={1} />
            <Line x1="0" y1="0" x2="0" y2={cell} stroke="#BDDCE8" strokeWidth={1} />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#street-${cell})`} />
      </Svg>
      <View style={{ position: 'absolute', top: '33%', left: 0, right: 0, height: 4, backgroundColor: 'rgba(255,255,255,0.8)' }} />
      <View style={{ position: 'absolute', top: '66%', left: 0, right: 0, height: 2, backgroundColor: 'rgba(255,255,255,0.6)' }} />
      <View style={{ position: 'absolute', left: '33%', top: 0, bottom: 0, width: 4, backgroundColor: 'rgba(255,255,255,0.8)' }} />
      <View style={{ position: 'absolute', right: '33%', top: 0, bottom: 0, width: 2, backgroundColor: 'rgba(255,255,255,0.6)' }} />
      {children}
    </View>
  );
}

function MapPinMarker({ size = 40 }: { size?: number }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{ width: size, height: size, borderRadius: size / 2, borderWidth: size > 32 ? 4 : 2, borderColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', backgroundColor: RED, boxShadow: '0 6px 14px rgba(0,0,0,0.2)' }}>
        <MapPin size={size / 2} color="#FFFFFF" />
      </View>
      <View style={{ width: 8, height: 8, borderRadius: 4, marginTop: 2, backgroundColor: RED }} />
    </View>
  );
}

// ─── Cabeçalho com etapas ───────────────────────────────────────────────────

const STEP_LABELS = ['Tipo', 'Local', 'Fotos', 'Info', 'Dados', 'Revisão'];

export function ComplaintHeader({ step, total, onBack }: { step: number; total: number; onBack: () => void }) {
  return (
    <GradientHeader gradient={RED_GRADIENT} paddingBottom={20} decorations={false}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <BackButton onPress={onBack} />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 12, fontWeight: '500', color: 'rgba(255,255,255,0.6)' }}>Nova Denúncia</Text>
          <Text style={{ fontWeight: '700', color: '#FFFFFF' }}>
            Etapa {step} de {total} — {STEP_LABELS[step - 1]}
          </Text>
        </View>
        <View style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.12)' }}>
          <AlertTriangle size={20} color="rgba(255,255,255,0.7)" />
        </View>
      </View>

      <View style={{ height: 6, borderRadius: 3, marginBottom: 12, backgroundColor: 'rgba(255,255,255,0.2)' }}>
        <View style={{ height: '100%', width: `${(step / total) * 100}%`, borderRadius: 3, backgroundColor: '#FFFFFF' }} />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {STEP_LABELS.map((label, i) => {
          const s = i + 1;
          const done = s < step;
          const active = s === step;
          return (
            <View key={label} style={{ alignItems: 'center', gap: 4 }}>
              <View
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 10,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: done || active ? '#FFFFFF' : 'rgba(255,255,255,0.2)',
                  boxShadow: active ? '0 0 0 3px rgba(255,255,255,0.3)' : undefined,
                }}
              >
                {done ? <Check size={12} color={RED} /> : <Text style={{ fontSize: 9, fontWeight: '700', color: active ? RED : 'rgba(255,255,255,0.5)' }}>{s}</Text>}
              </View>
              <Text style={{ fontSize: 9, fontWeight: '500', color: s <= step ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.35)' }}>{label}</Text>
            </View>
          );
        })}
      </View>
    </GradientHeader>
  );
}

function StepHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View>
      <Text style={{ fontSize: 18, fontWeight: '700', color: '#111827' }}>{title}</Text>
      <Text style={{ fontSize: 14, color: '#6B7280' }}>{subtitle}</Text>
    </View>
  );
}

function EditButton({ onPress, label, size = 32 }: { onPress: () => void; label: string; size?: number }) {
  return (
    <Touchable
      onPress={onPress}
      accessibilityLabel={label}
      activeScale={0.9}
      style={{ width: size, height: size, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F5F9' }}
    >
      <Pencil size={size > 28 ? 14 : 12} color="#0066CC" />
    </Touchable>
  );
}

function RadioDot({ checked, color }: { checked: boolean; color: string }) {
  return (
    <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, alignItems: 'center', justifyContent: 'center', borderColor: checked ? color : '#D1D5DB' }}>
      {checked && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: color }} />}
    </View>
  );
}

// ─── Nova denúncia (6 etapas) ───────────────────────────────────────────────

const MAX_EVIDENCE = 5;

export function NewComplaintScreen({ navigate, goBack, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const TOTAL = 6;
  const anonymousOnly = params?.guest === true;
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<ComplaintForm>(() => ({ ...initialForm, isAnonymous: anonymousOnly }));
  const [gpsState, setGpsState] = useState<'idle' | 'loading' | 'found' | 'error'>('idle');
  const [evidence, setEvidence] = useState<Asset[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const scrollRef = useRef<ScrollViewInstance>(null);

  useEffect(() => scrollRef.current?.scrollTo({ y: 0, animated: false }), [step]);

  const update = <K extends keyof ComplaintForm>(key: K, value: ComplaintForm[K]) => setForm(f => ({ ...f, [key]: value }));
  const next = () => setStep(s => Math.min(s + 1, TOTAL));
  const back = () => (step === 1 ? goBack() : setStep(s => s - 1));

  const handleTypeSelect = (typeId: string, typeName: string, typeColor: string) => {
    setForm(f => ({ ...f, typeId, typeName, typeColor }));
    setTimeout(next, 350);
  };

  // Localização simulada, como no protótipo (integração com GPS real fica para a etapa com backend).
  const handleGPS = () => {
    setGpsState('loading');
    setTimeout(() => {
      setGpsState('found');
      update('address', 'Av. Teotônio Segurado, 1000 — Palmas Sul, TO');
    }, 2200);
  };

  const addEvidence = async (source: 'camera' | 'video' | 'gallery') => {
    const remaining = MAX_EVIDENCE - evidence.length;
    if (remaining <= 0) return;
    const result =
      source === 'camera'
        ? await launchCamera({ mediaType: 'photo', quality: 0.8, saveToPhotos: false })
        : await launchImageLibrary({ mediaType: source === 'video' ? 'video' : 'photo', selectionLimit: remaining, quality: 0.8 });
    const assets = (result.assets ?? []).filter(a => !!a.uri);
    if (assets.length) setEvidence(current => [...current, ...assets].slice(0, MAX_EVIDENCE));
  };

  const toggleSpecies = (s: string) =>
    setForm(f => ({ ...f, species: f.species.includes(s) ? f.species.filter(x => x !== s) : [...f.species, s] }));

  const handleSubmit = () => {
    setSubmitting(true);
    setSubmitError(false);
    setTimeout(() => {
      setSubmitting(false);
      const protocol = `#${String(Math.floor(Math.random() * 9000 + 1000))}`;
      navigate('complaint-success', { protocol, type: form.typeName, anonymous: anonymousOnly });
    }, 2500);
  };

  const canProceed = step === 2 ? form.address.length > 5 : step === 4 ? form.description.length >= 20 : true;
  const urgency = URGENCY_OPTIONS.find(o => o.id === form.urgency);
  const card = { borderRadius: 16, borderWidth: 1, borderColor: '#E1E8F0', backgroundColor: '#FFFFFF' } as const;

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <ComplaintHeader step={step} total={TOTAL} onBack={back} />

      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: step === 1 || step === 6 ? 24 + insets.bottom : 24, gap: 16 }}
      >
        {/* ── Etapa 1: tipo ── */}
        {step === 1 && (
          <>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 12, backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA' }}>
              <Shield size={20} color={RED} style={{ marginTop: 2 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontWeight: '600', color: RED }}>Em caso de emergência</Text>
                <Text style={{ marginTop: 2, fontSize: 12, color: '#6B7280' }}>
                  Se o animal estiver em risco imediato, ligue <Text style={{ fontSize: 12, fontWeight: '700', color: '#6B7280' }}>190</Text> (PM).
                </Text>
              </View>
            </View>

            <StepHeading title="Tipo de Ocorrência" subtitle="Selecione o que está acontecendo" />

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
              {COMPLAINT_TYPES.map(t => {
                const selected = form.typeId === t.id;
                return (
                  <Touchable
                    key={t.id}
                    onPress={() => handleTypeSelect(t.id, t.label, t.color)}
                    activeScale={0.95}
                    accessibilityState={{ selected }}
                    style={{ width: '48.2%', padding: 16, borderRadius: 12, borderWidth: 2, borderColor: selected ? t.color : '#E5E7EB', backgroundColor: selected ? t.bg : '#FFFFFF' }}
                  >
                    <View style={{ width: 40, height: 40, borderRadius: 12, marginBottom: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: selected ? t.color : t.bg }}>
                      <t.Icon size={24} color={selected ? '#FFFFFF' : t.color} />
                    </View>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>{t.label}</Text>
                    <Text style={{ marginTop: 2, fontSize: 11, lineHeight: 14, color: '#9CA3AF' }}>{t.desc}</Text>
                  </Touchable>
                );
              })}
            </View>
          </>
        )}

        {/* ── Etapa 2: localização ── */}
        {step === 2 && (
          <>
            <StepHeading title="Localização" subtitle="Onde ocorreu?" />

            <StreetGrid height={180}>
              <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
                {gpsState === 'found' ? (
                  <MapPinMarker />
                ) : (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.9)' }}>
                    <MapPin size={16} color={RED} />
                    <Text style={{ fontSize: 14, fontWeight: '500', color: '#374151' }}>Toque para marcar o local</Text>
                  </View>
                )}
              </View>
              <View style={{ position: 'absolute', right: 12, top: 12, gap: 4 }}>
                {['+', '−'].map(z => (
                  <View key={z} style={{ width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
                    <Text style={{ fontSize: 14, fontWeight: '700', color: '#4B5563' }}>{z}</Text>
                  </View>
                ))}
              </View>
              {gpsState !== 'idle' && gpsState !== 'error' && (
                <View style={{ position: 'absolute', top: 12, left: 12, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
                  {gpsState === 'loading' ? <LoadingSpinner size="sm" /> : <CheckCircle size={12} color="#22C55E" />}
                  <Text style={{ fontSize: 12, fontWeight: '500', color: gpsState === 'loading' ? '#4B5563' : '#15803D' }}>
                    {gpsState === 'loading' ? 'Obtendo localização…' : 'Localização obtida'}
                  </Text>
                </View>
              )}
            </StreetGrid>

            <Touchable
              onPress={handleGPS}
              disabled={gpsState === 'loading'}
              activeScale={0.98}
              style={{
                height: 44,
                borderRadius: 12,
                borderWidth: 2,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                borderColor: gpsState === 'found' ? '#00A651' : '#0066CC',
                backgroundColor: gpsState === 'found' ? '#F0FDF4' : '#EFF6FF',
              }}
            >
              {gpsState === 'loading' ? (
                <LoadingSpinner size="sm" />
              ) : gpsState === 'found' ? (
                <CheckCircle size={16} color="#00A651" />
              ) : (
                <Navigation size={16} color="#0066CC" />
              )}
              <Text style={{ fontSize: 14, fontWeight: '600', color: gpsState === 'found' ? '#00A651' : '#0066CC' }}>
                {gpsState === 'loading' ? 'Obtendo localização…' : gpsState === 'found' ? 'Localização confirmada' : 'Usar minha localização'}
              </Text>
            </Touchable>

            <Input
              label="Ou informe o endereço"
              placeholder="Ex: Av. Teotônio Segurado, 1000 — Palmas/TO"
              value={form.address}
              onChangeText={v => update('address', v)}
              leftIcon={<MapPin size={16} color="#9CA3AF" />}
            />

            {gpsState === 'found' && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, backgroundColor: '#F0FDF4', borderWidth: 1, borderColor: '#BBF7D0' }}>
                <View style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#DCFCE7' }}>
                  <MapPin size={16} color="#16A34A" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 12, fontWeight: '500', color: '#166534' }}>Coordenadas capturadas</Text>
                  <Text style={{ fontSize: 11, fontFamily: 'monospace', color: '#16A34A' }}>
                    {form.lat}, {form.lng}
                  </Text>
                </View>
              </View>
            )}
          </>
        )}

        {/* ── Etapa 3: evidências ── */}
        {step === 3 && (
          <>
            <StepHeading title="Evidências" subtitle="Fotos e vídeos" />

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 14, fontWeight: '500', color: '#374151' }}>Arquivos anexados</Text>
              <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: evidence.length >= MAX_EVIDENCE ? '#FEF2F2' : '#F0F4F8' }}>
                <Text style={{ fontSize: 12, fontWeight: '600', color: evidence.length >= MAX_EVIDENCE ? RED : '#6B7280' }}>
                  {evidence.length}/{MAX_EVIDENCE}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {evidence.map((asset, i) => {
                const isVideo = asset.type?.startsWith('video');
                return (
                  <View key={`${asset.uri}-${i}`} style={{ width: '31.4%', aspectRatio: 1, borderRadius: 12, overflow: 'hidden', backgroundColor: '#E8F4F8' }}>
                    {isVideo ? (
                      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#1E293B' }}>
                        <Video size={28} color="#CBD5E1" />
                      </View>
                    ) : (
                      <Image source={{ uri: asset.uri }} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
                    )}
                    <View style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.3), transparent)' }} />
                    <Touchable
                      onPress={() => setEvidence(current => current.filter((_, idx) => idx !== i))}
                      accessibilityLabel={`Remover arquivo ${i + 1}`}
                      activeScale={0.9}
                      style={{ position: 'absolute', top: 6, right: 6, width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.6)' }}
                    >
                      <X size={14} color="#FFFFFF" />
                    </Touchable>
                    <View style={{ position: 'absolute', bottom: 6, left: 6 }}>
                      <CheckCircle2 size={16} color="#4ADE80" />
                    </View>
                  </View>
                );
              })}
              {evidence.length < MAX_EVIDENCE && (
                <Touchable
                  onPress={() => addEvidence('gallery')}
                  activeScale={0.95}
                  style={{ width: '31.4%', aspectRatio: 1, borderRadius: 12, borderWidth: 2, borderStyle: 'dashed', borderColor: '#CBD5E1', backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                >
                  <View style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F3F4F6' }}>
                    <Plus size={16} color="#6B7280" />
                  </View>
                  <Text style={{ fontSize: 10, fontWeight: '500', color: '#9CA3AF' }}>Adicionar</Text>
                </Touchable>
              )}
            </View>

            <View style={{ flexDirection: 'row', gap: 8 }}>
              {[
                { Icon: Camera, label: 'Câmera', color: '#0066CC', source: 'camera' as const },
                { Icon: Video, label: 'Vídeo', color: '#DC2626', source: 'video' as const },
                { Icon: ImageIcon, label: 'Galeria', color: '#7C3AED', source: 'gallery' as const },
              ].map(({ Icon, label, color, source }) => (
                <Touchable
                  key={label}
                  onPress={() => addEvidence(source)}
                  disabled={evidence.length >= MAX_EVIDENCE}
                  activeScale={0.95}
                  style={{ flex: 1, alignItems: 'center', gap: 8, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#E5E7EB', backgroundColor: '#FFFFFF', opacity: evidence.length >= MAX_EVIDENCE ? 0.4 : 1 }}
                >
                  <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: `${color}15` }}>
                    <Icon size={20} color={color} />
                  </View>
                  <Text style={{ fontSize: 12, fontWeight: '500', color: '#4B5563' }}>{label}</Text>
                </Touchable>
              ))}
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 12, borderRadius: 12, backgroundColor: '#FFFBEB', borderWidth: 1, borderColor: '#FDE68A' }}>
              <Lightbulb size={16} color="#F59E0B" style={{ marginTop: 2 }} />
              <Text style={{ flex: 1, fontSize: 12, lineHeight: 17, color: '#92400E' }}>
                Fotos e vídeos aumentam muito a efetividade da denúncia. Tente capturar o animal, o local e qualquer evidência visível.
              </Text>
            </View>

            {evidence.length === 0 && <Text style={{ textAlign: 'center', fontSize: 12, color: '#9CA3AF' }}>Evidências são opcionais, mas muito recomendadas.</Text>}
          </>
        )}

        {/* ── Etapa 4: informações ── */}
        {step === 4 && (
          <>
            <StepHeading title="Informações" subtitle="Detalhes da ocorrência" />

            <View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#1F2937' }}>Descrição da ocorrência *</Text>
                <Text style={{ fontSize: 11, color: '#9CA3AF' }}>{form.description.length}/500</Text>
              </View>
              <Textarea
                placeholder="Descreva o que está vendo: condição do animal, comportamento do responsável, há quanto tempo ocorre, etc."
                numberOfLines={5}
                value={form.description}
                onChangeText={v => update('description', v)}
                maxLength={500}
              />
              {form.description.length > 0 && form.description.length < 20 && (
                <Text style={{ marginTop: 4, fontSize: 12, color: '#EF4444' }}>Mínimo de 20 caracteres</Text>
              )}
              <Text style={{ marginTop: 4, fontSize: 11, color: '#9CA3AF' }}>Ex: "Cão amarrado com corrente curta, sem água, aparentemente magro..."</Text>
            </View>

            <View style={{ ...card, borderColor: '#E5E7EB', padding: 16, boxShadow: '0 3px 12px rgba(15,23,42,0.035)' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FEF2F2' }}>
                  <PawPrint size={16} color={RED} />
                </View>
                <View>
                  <Text style={{ fontSize: 13, fontWeight: '800', color: '#304054' }}>Animais envolvidos</Text>
                  <Text style={{ marginTop: 2, fontSize: 9, color: '#8A97A9' }}>Selecione uma ou mais opções</Text>
                </View>
              </View>

              <Text style={{ marginBottom: 8, fontSize: 11, fontWeight: '800', color: '#536174' }}>Espécie</Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {[
                  { value: 'Cão', label: 'Cachorro', emoji: '🐕' },
                  { value: 'Gato', label: 'Gato', emoji: '🐈' },
                  { value: 'Outro', label: 'Outros', emoji: '🐾' },
                ].map(sp => {
                  const selected = form.species.includes(sp.value);
                  return (
                    <Touchable
                      key={sp.value}
                      onPress={() => toggleSpecies(sp.value)}
                      activeScale={0.95}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: selected }}
                      style={{ flex: 1, minHeight: 76, borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 6, borderWidth: selected ? 2 : 1, borderColor: selected ? RED : '#E5E7EB', backgroundColor: selected ? '#FEF2F2' : '#F9FAFB' }}
                    >
                      <Text style={{ fontSize: 24 }}>{sp.emoji}</Text>
                      <Text style={{ fontSize: 10, fontWeight: '800', color: selected ? RED : '#64748B' }}>{sp.label}</Text>
                    </Touchable>
                  );
                })}
              </View>

              <View style={{ marginTop: 16, paddingTop: 16, borderTopWidth: 1, borderColor: '#EDF1F5' }}>
                <Text style={{ marginBottom: 8, fontSize: 11, fontWeight: '800', color: '#536174' }}>Quantidade de animais</Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {['1', '2', '3–5', '5+'].map(value => {
                    const selected = form.animalCount === value;
                    return (
                      <Touchable
                        key={value}
                        onPress={() => update('animalCount', value)}
                        activeScale={0.95}
                        accessibilityState={{ selected }}
                        style={{ flex: 1, height: 40, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center', borderColor: selected ? RED : '#E5E7EB', backgroundColor: selected ? RED : '#F9FAFB' }}
                      >
                        <Text style={{ fontSize: 11, fontWeight: '800', color: selected ? '#FFFFFF' : '#64748B' }}>{value}</Text>
                      </Touchable>
                    );
                  })}
                </View>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Input label="Data da ocorrência" placeholder="DD/MM/AAAA" keyboardType="numbers-and-punctuation" value={form.date} onChangeText={v => update('date', v)} />
              </View>
              <View style={{ flex: 1 }}>
                <Input label="Horário aproximado" placeholder="HH:MM" keyboardType="numbers-and-punctuation" value={form.time} onChangeText={v => update('time', v)} />
              </View>
            </View>

            <View>
              <FieldLabel>Urgência percebida</FieldLabel>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {URGENCY_OPTIONS.map(u => {
                  const selected = form.urgency === u.id;
                  return (
                    <Touchable
                      key={u.id}
                      onPress={() => update('urgency', u.id)}
                      activeScale={0.95}
                      accessibilityState={{ selected }}
                      style={{ flex: 1, alignItems: 'center', gap: 4, padding: 12, borderRadius: 12, borderWidth: 2, borderColor: selected ? u.color : '#E5E7EB', backgroundColor: selected ? u.bg : '#FFFFFF' }}
                    >
                      <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: u.color }} />
                      <Text style={{ fontSize: 12, fontWeight: '700', color: u.color }}>{u.label}</Text>
                      <Text style={{ fontSize: 10, lineHeight: 13, textAlign: 'center', color: '#9CA3AF' }}>{u.desc}</Text>
                    </Touchable>
                  );
                })}
              </View>
            </View>
          </>
        )}

        {/* ── Etapa 5: identificação ── */}
        {step === 5 && (
          <>
            <StepHeading
              title={anonymousOnly ? 'Denúncia anônima' : 'Seus dados'}
              subtitle={anonymousOnly ? 'Nenhum dado pessoal será solicitado' : 'Identificação'}
            />

            {anonymousOnly ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#BBF7D0', backgroundColor: '#F0FDF4' }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#00A651' }}>
                  <Shield size={20} color="#FFFFFF" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#166534' }}>Denúncia Anônima</Text>
                  <Text style={{ fontSize: 12, color: '#57906A' }}>Sua identidade não será solicitada ou enviada</Text>
                </View>
                <CheckCircle size={20} color="#00A651" />
              </View>
            ) : (
              <View style={{ borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#E5E7EB' }}>
                {[
                  { anon: false, title: 'Denúncia Identificada', sub: 'Seus dados serão enviados ao canal oficial', Icon: User, color: '#0066CC', bg: '#EFF6FF' },
                  { anon: true, title: 'Denúncia Anônima', sub: 'Seus dados serão completamente ocultados', Icon: Shield, color: '#00A651', bg: '#F0FDF4' },
                ].map(({ anon, title, sub, Icon, color, bg }, i) => {
                  const selected = form.isAnonymous === anon;
                  return (
                    <Touchable
                      key={title}
                      onPress={() => update('isAnonymous', anon)}
                      activeScale={1}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      style={{ flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16, backgroundColor: selected ? bg : '#FFFFFF', borderTopWidth: i ? 1 : 0, borderColor: '#E5E7EB' }}
                    >
                      <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: selected ? color : '#F3F4F6' }}>
                        <Icon size={20} color={selected ? '#FFFFFF' : '#9CA3AF'} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827' }}>{title}</Text>
                        <Text style={{ fontSize: 12, color: '#6B7280' }}>{sub}</Text>
                      </View>
                      <RadioDot checked={selected} color={color} />
                    </Touchable>
                  );
                })}
              </View>
            )}

            {!form.isAnonymous && (
              <View style={{ gap: 12 }}>
                <Input label="Nome completo" placeholder="Seu nome" autoComplete="name" value={form.reporterName} onChangeText={v => update('reporterName', v)} leftIcon={<User size={16} color="#9CA3AF" />} />
                <Input label="Telefone para contato" placeholder="(63) 9 0000-0000" keyboardType="phone-pad" autoComplete="tel" value={form.reporterPhone} onChangeText={v => update('reporterPhone', v)} leftIcon={<Phone size={16} color="#9CA3AF" />} />
                <Input
                  label="E-mail (opcional)"
                  placeholder="seu@email.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  value={form.reporterEmail}
                  onChangeText={v => update('reporterEmail', v)}
                  leftIcon={<Mail size={16} color="#9CA3AF" />}
                />
              </View>
            )}

            {form.isAnonymous && (
              <View style={{ gap: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 12, backgroundColor: '#F0FDF4', borderWidth: 1, borderColor: '#BBF7D0' }}>
                  <Shield size={20} color="#16A34A" style={{ marginTop: 2 }} />
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: '600', color: '#166534' }}>Seus dados estão protegidos</Text>
                    <Text style={{ marginTop: 4, fontSize: 12, lineHeight: 18, color: '#15803D' }}>
                      Em modo anônimo, suas informações pessoais não serão incluídas no envio nem compartilhadas com terceiros. O sigilo é garantido por lei.
                    </Text>
                  </View>
                </View>
                {!anonymousOnly && (
                  <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 12, backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#BFDBFE' }}>
                    <Info size={20} color="#2563EB" style={{ marginTop: 2 }} />
                    <Text style={{ flex: 1, fontSize: 12, lineHeight: 18, color: '#1D4ED8' }}>
                      Denúncias identificadas aumentam a prioridade de atendimento e permitem que a equipe entre em contato para obter mais informações.
                    </Text>
                  </View>
                )}
              </View>
            )}
          </>
        )}

        {/* ── Etapa 6: revisão ── */}
        {step === 6 && (
          <>
            <View style={{ ...card, overflow: 'hidden', borderColor: '#BBF7D0', boxShadow: '0 5px 18px rgba(0,166,81,0.08)' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 20, backgroundImage: 'linear-gradient(135deg, #F0FDF4, #F7FFF9)' }}>
                <View style={{ width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#00A651', boxShadow: '0 5px 14px rgba(0,166,81,0.22)' }}>
                  <CheckCircle2 size={24} color="#FFFFFF" />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.2, color: '#008541' }}>Etapa final</Text>
                  <Text style={{ marginTop: 2, fontSize: 18, lineHeight: 22, fontWeight: '800', color: '#173E28' }}>Confira antes de enviar</Text>
                  <Text style={{ marginTop: 6, fontSize: 12, lineHeight: 18, color: '#456A52' }}>Revise os dados e edite qualquer informação necessária.</Text>
                </View>
                <View style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: '#FFFFFF' }}>
                  <Text style={{ fontSize: 10, fontWeight: '800', color: '#008541' }}>5/5</Text>
                </View>
              </View>
            </View>

            <View style={{ ...card, padding: 16, boxShadow: '0 5px 18px rgba(15,35,66,0.05)', flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <AlertTriangle size={14} color={form.typeColor || RED} />
                  <Text style={{ fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, color: '#718096' }}>Tipo de ocorrência</Text>
                </View>
                <Text style={{ marginTop: 8, fontSize: 18, fontWeight: '800', color: '#26364A' }}>{form.typeName || 'Não informado'}</Text>
                <View style={{ marginTop: 8, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: urgency?.bg ?? '#F1F5F9' }}>
                  <Text style={{ fontSize: 10, fontWeight: '800', color: urgency?.color ?? '#64748B' }}>Urgência {urgency?.label ?? 'não informada'}</Text>
                </View>
              </View>
              <EditButton onPress={() => setStep(1)} label="Editar tipo de ocorrência" />
            </View>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {[
                { Icon: MapPin, color: '#0066CC', bg: '#EFF6FF', label: 'Localização', value: form.address || 'Não informada', sub: undefined, to: 2, edit: 'Editar localização' },
                { Icon: Calendar, color: '#F97316', bg: '#FFF7ED', label: 'Data e horário', value: form.date || 'Data não informada', sub: form.time || 'Horário aproximado não informado', to: 4, edit: 'Editar data e horário' },
                { Icon: PawPrint, color: RED, bg: '#FEF2F2', label: 'Animais', value: form.species.length ? form.species.join(', ') : 'Não informado', sub: `Quantidade: ${form.animalCount || '—'}`, to: 4, edit: 'Editar animais envolvidos' },
                {
                  Icon: Camera,
                  color: '#7C3AED',
                  bg: '#F5F3FF',
                  label: 'Evidências',
                  value: evidence.length ? `${evidence.length} arquivo${evidence.length > 1 ? 's' : ''}` : 'Nenhum arquivo',
                  sub: evidence.length ? 'Anexos prontos para envio' : 'Envio opcional',
                  to: 3,
                  edit: 'Editar evidências',
                },
              ].map(({ Icon, color, bg, label, value, sub, to, edit }) => (
                <View key={label} style={{ ...card, width: '48.4%', padding: 14 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                    <View style={{ width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: bg }}>
                      <Icon size={16} color={color} />
                    </View>
                    <EditButton onPress={() => setStep(to)} label={edit} size={28} />
                  </View>
                  <Text style={{ marginTop: 12, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.4, color: '#718096' }}>{label}</Text>
                  <Text numberOfLines={3} style={{ marginTop: 4, fontSize: 12, lineHeight: 16, fontWeight: '700', color: '#304054' }}>{value}</Text>
                  {sub && <Text style={{ marginTop: 2, fontSize: 10, lineHeight: 14, color: '#64748B' }}>{sub}</Text>}
                </View>
              ))}
            </View>

            <View style={{ ...card, padding: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <ClipboardList size={16} color="#F97316" />
                  <Text style={{ fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, color: '#718096' }}>Descrição da ocorrência</Text>
                </View>
                <Touchable onPress={() => setStep(4)} activeScale={0.95} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                  <Pencil size={12} color="#0066CC" />
                  <Text style={{ fontSize: 10, fontWeight: '800', color: '#0066CC' }}>Editar</Text>
                </Touchable>
              </View>
              <Text style={{ marginTop: 12, fontSize: 12, lineHeight: 19, color: '#475569' }}>{form.description || 'Não informada'}</Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#D7EBDD', backgroundColor: '#F0FDF4' }}>
              <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
                <Shield size={16} color="#00A651" />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={{ fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.4, color: '#4B855E' }}>Identificação</Text>
                <Text numberOfLines={1} style={{ marginTop: 4, fontSize: 12, fontWeight: '800', color: '#245238' }}>
                  {form.isAnonymous ? 'Denúncia anônima' : form.reporterName || 'Denúncia identificada'}
                </Text>
              </View>
              {!anonymousOnly && <EditButton onPress={() => setStep(5)} label="Editar identificação" />}
            </View>

            {submitError && (
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 12, backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA' }}>
                <AlertCircle size={20} color="#EF4444" style={{ marginTop: 2 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: '600', color: '#B91C1C' }}>Erro ao enviar</Text>
                  <Text style={{ marginTop: 2, fontSize: 12, color: '#EF4444' }}>Verifique sua conexão e tente novamente.</Text>
                </View>
                <Touchable onPress={handleSubmit} accessibilityLabel="Tentar novamente">
                  <RotateCcw size={16} color="#EF4444" />
                </Touchable>
              </View>
            )}

            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#C9DEF3', backgroundColor: '#EFF6FF' }}>
              <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
                <Shield size={16} color="#0066CC" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '800', color: '#1E4F91' }}>Envio para a Delegacia Virtual</Text>
                <Text style={{ marginTop: 4, fontSize: 11, lineHeight: 17, color: '#476B99' }}>
                  Após o envio, a denúncia será encaminhada ao canal oficial. O andamento não será acompanhado pelo Pet Seguro.
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8, padding: 12, borderRadius: 12, backgroundColor: '#F1F5F9' }}>
              <Gavel size={16} color="#94A3B8" style={{ marginTop: 2 }} />
              <Text style={{ flex: 1, fontSize: 11, lineHeight: 17, color: '#64748B' }}>
                Ao enviar, você declara que as informações são verdadeiras. Denúncias falsas podem resultar em sanções legais conforme o art. 340 do Código Penal.
              </Text>
            </View>

            <Touchable
              onPress={handleSubmit}
              disabled={submitting}
              activeScale={0.98}
              style={{
                height: 56,
                borderRadius: 12,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                opacity: submitting ? 0.85 : 1,
                backgroundColor: submitting ? '#EF4444' : undefined,
                backgroundImage: submitting ? undefined : 'linear-gradient(135deg, #DC2626, #991B1B)',
                boxShadow: '0 6px 20px rgba(220,38,38,0.35)',
              }}
            >
              {submitting ? <LoadingSpinner color="#FFFFFF" /> : <Send size={20} color="#FFFFFF" />}
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>{submitting ? 'Enviando denúncia…' : 'Enviar para a Delegacia Virtual'}</Text>
            </Touchable>
          </>
        )}
      </ScrollView>

      {step >= 2 && step <= 5 && (
        <View style={{ flexDirection: 'row', gap: 12, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 + insets.bottom, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: '#F0F2F5', boxShadow: '0 -4px 12px rgba(0,0,0,0.04)' }}>
          <Touchable onPress={back} activeScale={0.95} style={{ height: 48, paddingHorizontal: 20, borderRadius: 12, borderWidth: 2, borderColor: '#E5E7EB', justifyContent: 'center' }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#374151' }}>Voltar</Text>
          </Touchable>
          <Touchable
            onPress={next}
            disabled={!canProceed}
            activeScale={0.95}
            style={{ flex: 1, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', opacity: canProceed ? 1 : 0.5, backgroundColor: canProceed ? undefined : '#EF4444', backgroundImage: canProceed ? 'linear-gradient(135deg, #DC2626, #B91C1C)' : undefined }}
          >
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#FFFFFF' }}>{step === 5 ? 'Revisar denúncia' : 'Próximo'}</Text>
          </Touchable>
        </View>
      )}
    </View>
  );
}

// ─── Denúncia enviada ───────────────────────────────────────────────────────

export function ComplaintSuccessScreen({ navigate, params }: NavProps) {
  const insets = useSafeAreaInsets();
  const type = params?.type || 'Maus-tratos';
  const anonymous = params?.anonymous === true;
  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-BR');
  const timeStr = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const items = [
    { label: 'Data', value: dateStr, Icon: Calendar, color: '#0066CC', bg: '#E8F0FB' },
    { label: 'Horário', value: timeStr, Icon: Clock, color: '#0066CC', bg: '#E8F0FB' },
    { label: 'Tipo', value: type, Icon: AlertTriangle, color: RED, bg: '#FEF2F2' },
    { label: 'Destino', value: 'Delegacia Virtual', Icon: Shield, color: '#00A651', bg: '#DCFCE7' },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F3F6FA' }} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
      <GradientHeader gradient="linear-gradient(135deg, #002952 0%, #003D7A 50%, #0066CC 100%)" paddingTop={24} paddingBottom={56} paddingHorizontal={24} decorations={false}>
        <View style={{ position: 'absolute', right: -80, top: -96, width: 256, height: 256, borderRadius: 128, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' }} />
        <View style={{ position: 'absolute', bottom: -80, left: 32, width: 176, height: 176, borderRadius: 88, backgroundColor: 'rgba(255,255,255,0.05)' }} />
        <View style={{ alignItems: 'center' }}>
          <View style={{ width: 96, height: 96, alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ position: 'absolute', inset: 0, borderRadius: 48, borderWidth: 1, borderColor: 'rgba(52,211,153,0.25)' }} />
            <View style={{ position: 'absolute', inset: 12, borderRadius: 36, borderWidth: 1, borderColor: 'rgba(52,211,153,0.35)' }} />
            <View style={{ width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', backgroundColor: '#00A651', boxShadow: '0 0 0 10px rgba(0,166,81,0.14)' }}>
              <Check size={28} color="#FFFFFF" strokeWidth={3} />
            </View>
          </View>
          <Text style={{ marginTop: 20, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.5, color: '#86EFAC' }}>Envio concluído</Text>
          <Text display style={{ marginTop: 4, fontSize: 25, fontWeight: '800', letterSpacing: -0.75, color: '#FFFFFF' }}>Denúncia enviada</Text>
          <Text style={{ marginTop: 8, maxWidth: 280, fontSize: 11, lineHeight: 17, textAlign: 'center', color: 'rgba(219,234,254,0.75)' }}>
            As informações foram recebidas e encaminhadas ao canal oficial.
          </Text>
        </View>
      </GradientHeader>

      <View style={{ marginTop: -28, paddingHorizontal: 16, paddingBottom: 40 + insets.bottom, gap: 16 }}>
        <View style={{ overflow: 'hidden', borderRadius: 22, borderWidth: 1, borderColor: '#DFE6EF', backgroundColor: '#FFFFFF', boxShadow: '0 10px 30px rgba(15,35,66,0.12)' }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 20, padding: 20 }}>
            {items.map(({ label, value, Icon, color, bg }) => (
              <View key={label} style={{ width: '50%', flexDirection: 'row', alignItems: 'center', gap: 10, paddingRight: 8 }}>
                <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: bg }}>
                  <Icon size={16} color={color} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ fontSize: 8, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.4, color: '#9AA6B5' }}>{label}</Text>
                  <Text numberOfLines={2} style={{ marginTop: 2, fontSize: 11, lineHeight: 14, fontWeight: '800', color: '#304054' }}>{value}</Text>
                </View>
              </View>
            ))}
          </View>
          <View style={{ marginHorizontal: 16, marginBottom: 16, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#BBE5CC', backgroundColor: '#F0FDF4' }}>
            <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
              <CheckCircle2 size={16} color="#00A651" />
            </View>
            <View>
              <Text style={{ fontSize: 11, fontWeight: '800', color: '#15803D' }}>Encaminhamento realizado</Text>
              <Text style={{ marginTop: 2, fontSize: 9, color: '#57906A' }}>Registro enviado ao canal oficial</Text>
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#C9DEF3', backgroundColor: '#EFF6FF' }}>
          <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
            <Shield size={18} color="#0066CC" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: '#1E4F91' }}>Encaminhada à Delegacia Virtual</Text>
            <Text style={{ marginTop: 6, fontSize: 10, lineHeight: 15, color: '#5277A7' }}>
              Após a revisão, sua denúncia foi direcionada para o tratamento oficial. O andamento não é acompanhado pelo Pet Seguro.
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#E1E8F0', backgroundColor: '#FFFFFF' }}>
          <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F5F9' }}>
            <Lock size={16} color="#64748B" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: '#304054' }}>Informações protegidas</Text>
            <Text style={{ marginTop: 4, fontSize: 9, lineHeight: 14, color: '#7B899A' }}>
              Os dados enviados são tratados de acordo com as regras de privacidade e segurança dos órgãos responsáveis.
            </Text>
          </View>
        </View>

        <Touchable
          onPress={() => navigate(anonymous ? 'login' : 'home')}
          activeScale={0.98}
          style={{ height: 52, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#0066CC', boxShadow: '0 7px 20px rgba(0,102,204,0.25)' }}
        >
          {anonymous ? <ArrowLeft size={16} color="#FFFFFF" /> : <Home size={16} color="#FFFFFF" />}
          <Text style={{ fontSize: 12, fontWeight: '800', color: '#FFFFFF' }}>{anonymous ? 'Voltar para o login' : 'Voltar para o início'}</Text>
        </Touchable>
      </View>
    </ScrollView>
  );
}

// ─── Detalhes da denúncia ───────────────────────────────────────────────────

export function ComplaintDetailsScreen({ navigate, goBack }: NavProps) {
  const insets = useSafeAreaInsets();
  const [notify, setNotify] = useState(true);

  const share = () =>
    Share.share({ message: 'Denúncia #2341 — Maus-tratos em animal (Palmas Sul, TO). Acompanhe pelo Pet Seguro.' }).catch(() => undefined);

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <GradientHeader gradient={RED_GRADIENT} paddingBottom={20} decorations={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <BackButton onPress={goBack} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Protocolo</Text>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#FFFFFF' }}>#2341</Text>
          </View>
          <HeaderButton onPress={share} label="Compartilhar">
            <Share2 size={16} color="#FFFFFF" />
          </HeaderButton>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.12)' }}>
          <View style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.15)' }}>
            <AlertTriangle size={20} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#FFFFFF' }}>Maus-tratos em animal</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
              <MapPin size={12} color="rgba(255,255,255,0.6)" />
              <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>Palmas Sul, TO</Text>
            </View>
          </View>
          <View style={{ alignItems: 'flex-end', gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: 'rgba(255,200,0,0.2)' }}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#FDE047' }} />
              <Text style={{ fontSize: 11, fontWeight: '600', color: '#FEF08A' }}>Em análise</Text>
            </View>
            <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>19/06/2026 · 14:30</Text>
          </View>
        </View>
      </GradientHeader>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 32 + insets.bottom, gap: 16 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F0F2F5', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,102,204,0.1)' }}>
            <Shield size={20} color="#0066CC" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 11, fontWeight: '500', color: '#9CA3AF' }}>Órgão responsável</Text>
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#111827' }}>SSP/TO — Proteção Animal</Text>
          </View>
          <Badge variant="primary" fontSize={10}>Ativo</Badge>
        </View>

        <View>
          <Text style={{ marginBottom: 10, fontSize: 14, fontWeight: '700', color: '#111827' }}>Evidências (3)</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {[1, 2, 3].map(i => (
              <View key={i} style={{ flex: 1, aspectRatio: 1, borderRadius: 12, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F4F8' }}>
                <ImageIcon size={32} color="#BFDBFE" />
                <View style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(to top, rgba(0,0,0,0.2), transparent)' }} />
              </View>
            ))}
          </View>
        </View>

        <View>
          <Text style={{ marginBottom: 10, fontSize: 14, fontWeight: '700', color: '#111827' }}>Localização</Text>
          <StreetGrid height={120} cell={30}>
            <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
              <MapPinMarker size={32} />
            </View>
            <Touchable
              onPress={() => navigate('map')}
              activeScale={0.95}
              style={{ position: 'absolute', right: 10, bottom: 10, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}
            >
              <Navigation size={12} color="#0066CC" />
              <Text style={{ fontSize: 11, fontWeight: '600', color: '#0066CC' }}>Ver no mapa</Text>
            </Touchable>
          </StreetGrid>
        </View>

        <View style={{ padding: 16, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F0F2F5' }}>
          <Text style={{ marginBottom: 8, fontSize: 14, fontWeight: '700', color: '#111827' }}>Descrição</Text>
          <Text style={{ fontSize: 14, lineHeight: 22, color: '#4B5563' }}>
            Animal em condições precárias, sem alimentação há dias, amarrado em corrente curta no quintal. Vizinhos relatam que o animal fica sem água durante o calor intenso de Palmas.
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
            {[
              { t: 'Cão', bg: '#FEF2F2', c: RED },
              { t: 'Urgência: Alta', bg: '#FEF3C7', c: '#D97706' },
              { t: '1 animal', bg: '#F0F4F8', c: '#6B7280' },
            ].map(tag => (
              <View key={tag.t} style={{ paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: tag.bg }}>
                <Text style={{ fontSize: 11, fontWeight: '500', color: tag.c }}>{tag.t}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 12, backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#BFDBFE' }}>
          <Bell size={20} color="#3B82F6" />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 14, fontWeight: '600', color: '#1E40AF' }}>Notificações ativas</Text>
            <Text style={{ marginTop: 2, fontSize: 12, color: '#2563EB' }}>Você será avisado a cada atualização do caso.</Text>
          </View>
          <Switch checked={notify} onCheckedChange={setNotify} />
        </View>
      </ScrollView>
    </View>
  );
}

// ─── Minhas denúncias ───────────────────────────────────────────────────────

export const RICH_COMPLAINTS = [
  { id: '2341', type: 'Maus-tratos', address: 'Palmas Sul, TO', date: '19/06/2026', time: '14:30', status: 'analysis', organ: 'SSP/TO — Proteção Animal', urgency: 'high', photos: 3 },
  { id: '2298', type: 'Abandono', address: 'Quadra 304 Sul, Palmas', date: '18/06/2026', time: '09:00', status: 'open', organ: 'Delegacia de Crimes Ambientais', urgency: 'medium', photos: 1 },
  { id: '2201', type: 'Sem água/alimento', address: 'Plano Diretor Norte, TO', date: '15/06/2026', time: '17:30', status: 'resolved', organ: 'Vigilância Sanitária Municipal', urgency: 'medium', photos: 2 },
  { id: '2099', type: 'Comércio Ilegal', address: 'Av. JK, Palmas/TO', date: '05/06/2026', time: '11:00', status: 'closed', organ: 'IBAMA/TO', urgency: 'low', photos: 5 },
];

export const STATUS_META: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  open: { label: 'Recebida', color: '#0066CC', bg: '#EFF6FF', dot: '#0066CC' },
  analysis: { label: 'Em análise', color: '#D97706', bg: '#FFFBEB', dot: '#F59E0B' },
  attend: { label: 'Atendimento', color: '#7C3AED', bg: '#F5F3FF', dot: '#7C3AED' },
  inspect: { label: 'Fiscalização', color: '#F97316', bg: '#FFF7ED', dot: '#F97316' },
  resolved: { label: 'Finalizada', color: '#059669', bg: '#F0FDF4', dot: '#059669' },
  closed: { label: 'Encerrada', color: '#6B7280', bg: '#F9FAFB', dot: '#9CA3AF' },
};

export const URGENCY_META: Record<string, { label: string; color: string }> = {
  low: { label: 'Baixa', color: '#059669' },
  medium: { label: 'Média', color: '#D97706' },
  high: { label: 'Alta', color: '#DC2626' },
};

export function MyComplaintsScreen({ navigate, goBack }: NavProps) {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'Todas' },
    { id: 'open', label: 'Recebidas' },
    { id: 'analysis', label: 'Em Análise' },
    { id: 'resolved', label: 'Finalizadas' },
  ];
  const filtered = filter === 'all' ? RICH_COMPLAINTS : RICH_COMPLAINTS.filter(c => c.status === filter);

  return (
    <View style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
      <GradientHeader gradient={RED_GRADIENT} paddingBottom={20} decorations={false}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <BackButton onPress={goBack} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>Pet Seguro</Text>
            <Text style={{ fontSize: 18, fontWeight: '700', color: '#FFFFFF' }}>Minhas Denúncias</Text>
          </View>
          <HeaderButton onPress={() => navigate('new-complaint')} label="Nova denúncia">
            <Plus size={20} color="#FFFFFF" />
          </HeaderButton>
        </View>

        <View style={{ flexDirection: 'row', gap: 6 }}>
          {[
            { label: 'Total', value: RICH_COMPLAINTS.length, color: 'rgba(255,255,255,0.9)' },
            { label: 'Análise', value: 1, color: '#FCD34D' },
            { label: 'Atend.', value: 0, color: '#6EE7B7' },
            { label: 'Resolv.', value: 1, color: '#86EFAC' },
          ].map(s => (
            <View key={s.label} style={{ flex: 1, alignItems: 'center', padding: 8, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.10)' }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: s.color }}>{s.value}</Text>
              <Text style={{ fontSize: 9, color: 'rgba(255,255,255,0.55)' }}>{s.label}</Text>
            </View>
          ))}
        </View>
      </GradientHeader>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 96 + insets.bottom }} showsVerticalScrollIndicator={false}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 }}>
          {filters.map(f => {
            const active = filter === f.id;
            return (
              <Touchable
                key={f.id}
                onPress={() => setFilter(f.id)}
                activeScale={0.95}
                accessibilityState={{ selected: active }}
                style={{ paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, borderWidth: 1, borderColor: active ? RED : '#E5E7EB', backgroundColor: active ? RED : '#FFFFFF' }}
              >
                <Text style={{ fontSize: 14, fontWeight: '500', color: active ? '#FFFFFF' : '#374151' }}>{f.label}</Text>
              </Touchable>
            );
          })}
        </ScrollView>

        {filtered.length === 0 ? (
          <View style={{ alignItems: 'center', paddingHorizontal: 32, paddingVertical: 80 }}>
            <View style={{ width: 80, height: 80, borderRadius: 40, marginBottom: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FEF2F2' }}>
              <ClipboardList size={40} color="#FECACA" />
            </View>
            <Text style={{ marginBottom: 8, fontSize: 18, fontWeight: '700', color: '#111827' }}>Nenhuma denúncia</Text>
            <Text style={{ marginBottom: 24, fontSize: 14, lineHeight: 21, textAlign: 'center', color: '#9CA3AF' }}>
              {filter === 'all' ? 'Você ainda não registrou nenhuma denúncia. Que tal começar agora?' : 'Não há denúncias com este filtro.'}
            </Text>
          </View>
        ) : (
          <View style={{ paddingHorizontal: 16, paddingTop: 8, gap: 12 }}>
            {filtered.map(c => {
              const sm = STATUS_META[c.status] ?? STATUS_META.open;
              const um = URGENCY_META[c.urgency];
              return (
                <Touchable
                  key={c.id}
                  onPress={() => navigate('complaint-details')}
                  activeScale={0.99}
                  style={{ borderRadius: 12, overflow: 'hidden', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F0F2F5', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 10, backgroundColor: sm.bg }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: sm.dot }} />
                      <Text style={{ fontSize: 12, fontWeight: '700', color: sm.color }}>{sm.label}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <Text style={{ fontSize: 11, fontWeight: '600', color: um.color }}>● {um.label}</Text>
                      <Text style={{ fontSize: 10, fontFamily: 'monospace', color: '#9CA3AF' }}>#{c.id}</Text>
                    </View>
                  </View>

                  <View style={{ paddingHorizontal: 16, paddingVertical: 12 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FEF2F2' }}>
                        <AlertTriangle size={16} color={RED} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 14, fontWeight: '700', color: '#111827' }}>{c.type}</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}>
                          <MapPin size={12} color="#9CA3AF" />
                          <Text style={{ fontSize: 12, color: '#6B7280' }}>{c.address}</Text>
                        </View>
                      </View>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                          <Calendar size={12} color="#9CA3AF" />
                          <Text style={{ fontSize: 11, color: '#9CA3AF' }}>
                            {c.date} · {c.time}
                          </Text>
                        </View>
                        {c.photos > 0 && (
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                            <Camera size={12} color="#9CA3AF" />
                            <Text style={{ fontSize: 11, color: '#9CA3AF' }}>{c.photos}</Text>
                          </View>
                        )}
                      </View>
                      <ChevronRight size={16} color="#D1D5DB" />
                    </View>
                    <Text style={{ marginTop: 8, fontSize: 10, color: '#9CA3AF' }}>{c.organ}</Text>
                  </View>
                </Touchable>
              );
            })}
          </View>
        )}
      </ScrollView>

      <Touchable
        onPress={() => navigate('new-complaint')}
        accessibilityLabel="Nova denúncia"
        activeScale={0.9}
        style={{ position: 'absolute', right: 16, bottom: 24 + insets.bottom, width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', backgroundImage: 'linear-gradient(135deg, #DC2626, #991B1B)', boxShadow: '0 6px 20px rgba(220,38,38,0.4)' }}
      >
        <Plus size={24} color="#FFFFFF" />
      </Touchable>
    </View>
  );
}
