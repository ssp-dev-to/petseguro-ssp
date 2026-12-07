import React, { useState } from 'react';
import { Image, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Bell, Building2, Camera, CheckCircle2, Clock, Globe, HeartHandshake, Home, AtSign, MapPin, MessageSquare, PawPrint, Phone,
  Plus, Send, Shield, ShoppingBag, Stethoscope, X,
} from 'lucide-react-native';
import { NavProps } from '../../navigation/types';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { Input } from '../../components/ui/Input';
import { LoadingSpinner } from '../../components/ui/controls';
import { BackButton, GradientHeader } from '../../components/headers';
import { MapPlaceholder } from '../../components/forms';
import { FocusStatusBar } from '../../components/ui/FocusStatusBar';
import { usePhotoPicker } from '../../lib/usePhotoPicker';
import { CenterDialog } from '../animals/AnimalScreens';
import { SUPPORT_GRADIENT } from './SupportScreens';

// Porta de src/app/screens/AddNetworkScreen.tsx do protótipo.

const TEAL = '#00897B';

const CATS = [
  { id: 'clinic', label: 'Clínica', Icon: Stethoscope },
  { id: 'hospital', label: 'Hospital', Icon: Building2 },
  { id: 'ngo', label: 'ONG', Icon: HeartHandshake },
  { id: 'shelter', label: 'Abrigo', Icon: Home },
  { id: 'feeding', label: 'Alimentação', Icon: ShoppingBag },
  { id: 'castration', label: 'Castração', Icon: PawPrint },
  { id: 'other', label: 'Outro', Icon: Building2 },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View>
      <Text display style={{ marginBottom: 12, fontSize: 17, fontWeight: '800', color: '#1B302A' }}>
        {title}
      </Text>
      <View style={{ gap: 16, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#DCE7E4', backgroundColor: '#FFFFFF', boxShadow: '0 3px 12px rgba(9,70,61,0.04)' }}>
        {children}
      </View>
    </View>
  );
}

function AddButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Touchable
      onPress={onPress}
      activeScale={0.98}
      style={{ height: 44, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderWidth: 1, borderColor: '#BFDCD5', backgroundColor: '#EAF5F2' }}
    >
      <Plus size={16} color="#00776B" />
      <Text style={{ fontSize: 11, fontWeight: '800', color: '#00776B' }}>{label}</Text>
    </Touchable>
  );
}

const icon = (Icon: typeof Phone) => <Icon size={16} color="#9CA3AF" />;

export function AddNetworkScreen({ navigate, goBack }: NavProps) {
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showMapPicker, setShowMapPicker] = useState(false);
  const [mapLocation, setMapLocation] = useState('');
  const [category, setCategory] = useState('clinic');
  const [customCategory, setCustomCategory] = useState('');
  const [name, setName] = useState('');
  const [serviceInput, setServiceInput] = useState('');
  const [services, setServices] = useState<string[]>([]);
  const [specialtyInput, setSpecialtyInput] = useState('');
  const [specialties, setSpecialties] = useState<string[]>([]);
  const { photos, pick } = usePhotoPicker(1);

  const categoryLabel = category === 'other' ? customCategory.trim() || 'Outro estabelecimento' : CATS.find(c => c.id === category)?.label ?? 'Ponto de apoio';

  const addService = () => {
    const s = serviceInput.trim();
    if (!s || services.includes(s)) return;
    setServices(current => [...current, s]);
    setServiceInput('');
  };
  const addSpecialty = () => {
    const s = specialtyInput.trim();
    if (!s || specialties.includes(s)) return;
    setSpecialties(current => [...current, s]);
    setSpecialtyInput('');
  };
  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  if (submitted) {
    return (
      <View style={{ flex: 1, backgroundColor: '#F6F8FB', paddingTop: insets.top + 12 }}>
        <FocusStatusBar style="dark" />
        <View style={{ paddingHorizontal: 20 }}>
          <Touchable onPress={() => navigate('support-points')} accessibilityLabel="Fechar" activeScale={0.9} style={{ width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
            <X size={20} color="#304054" />
          </Touchable>
        </View>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, paddingBottom: 96 }}>
          <View style={{ marginBottom: 28, width: 144, height: 144, borderRadius: 72, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,102,204,0.05)' }}>
            <View style={{ width: 96, height: 96, borderRadius: 30, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F2FC' }}>
              <CheckCircle2 size={48} color="#0066CC" strokeWidth={1.8} />
            </View>
          </View>
          <View style={{ marginBottom: 12, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999, backgroundColor: '#FFF4D6' }}>
            <Text style={{ fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.2, color: '#9A6700' }}>Aguardando análise</Text>
          </View>
          <Text display style={{ fontSize: 24, fontWeight: '800', letterSpacing: -0.72, color: '#172235' }}>Solicitação enviada</Text>
          <Text style={{ marginTop: 12, maxWidth: 310, fontSize: 13, lineHeight: 21, textAlign: 'center', color: '#64748B' }}>
            Seu ponto de apoio será verificado por um administrador antes de aparecer publicamente na rede.
          </Text>

          <View style={{ marginTop: 32, width: '100%', flexDirection: 'row', alignItems: 'flex-start', gap: 12, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: '#DCE6F1', backgroundColor: '#FFFFFF', boxShadow: '0 8px 24px rgba(30,64,105,0.06)' }}>
            <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#EFF6FF' }}>
              <Bell size={16} color="#0066CC" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12, fontWeight: '800', color: '#304054' }}>Você receberá uma notificação</Text>
              <Text style={{ marginTop: 4, fontSize: 11, lineHeight: 17, color: '#738198' }}>Avisaremos quando o cadastro for aprovado ou se forem necessários mais dados.</Text>
            </View>
          </View>

          <Touchable
            onPress={() => navigate('support-points')}
            activeScale={0.98}
            style={{ marginTop: 32, width: '100%', height: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0066CC', boxShadow: '0 8px 20px rgba(0,102,204,0.25)' }}
          >
            <Text style={{ fontSize: 14, fontWeight: '800', color: '#FFFFFF' }}>Voltar para a Rede de Apoio</Text>
          </Touchable>
        </View>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#F3F7F6' }}>
      <GradientHeader gradient={SUPPORT_GRADIENT} paddingBottom={16} decorations={false}>
        <View style={{ position: 'absolute', top: -64, right: -48, width: 160, height: 160, borderRadius: 80, borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)' }} />
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <BackButton onPress={goBack} />
          <View style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.1, color: '#94E7DC' }}>Rede de Apoio</Text>
            <Text display style={{ fontSize: 16, fontWeight: '800', color: '#FFFFFF' }}>Novo ponto de apoio</Text>
          </View>
          <View style={{ width: 40 }} />
        </View>
      </GradientHeader>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 40 + insets.bottom }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <View style={{ height: 246, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', backgroundColor: '#DDF3ED' }}>
          {photos[0] && <Image source={photos[0]} resizeMode="cover" style={{ position: 'absolute', width: '100%', height: '100%' }} />}
          <View style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(to bottom, transparent, transparent, rgba(7,59,51,0.75))' }} />
          <Touchable
            onPress={pick}
            activeScale={0.98}
            accessibilityLabel={photos[0] ? 'Trocar foto' : 'Adicionar foto'}
            style={{ width: 176, height: 96, borderRadius: 16, borderWidth: 1, borderStyle: 'dashed', borderColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,109,99,0.38)', boxShadow: '0 8px 20px rgba(0,0,0,0.12)' }}
          >
            <Camera size={24} color="#FFFFFF" />
            <Text style={{ marginTop: 8, fontSize: 11, fontWeight: '800', color: '#FFFFFF' }}>{photos[0] ? 'Trocar foto' : 'Adicionar foto'}</Text>
            <Text style={{ marginTop: 2, fontSize: 9, color: 'rgba(255,255,255,0.75)' }}>Fachada ou logotipo</Text>
          </Touchable>
          <View style={{ position: 'absolute', left: 16, right: 16, bottom: 16 }}>
            <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.1, color: 'rgba(255,255,255,0.7)' }}>{categoryLabel}</Text>
            <Text numberOfLines={1} style={{ marginTop: 4, fontSize: 20, fontWeight: '800', color: '#FFFFFF' }}>{name.trim() || 'Nome do estabelecimento'}</Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: 16, paddingTop: 16, gap: 20 }}>
          <View style={{ flexDirection: 'row', gap: 12, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#C8E5DD', backgroundColor: '#EAF8F4' }}>
            <Shield size={20} color={TEAL} style={{ marginTop: 2 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 12, fontWeight: '800', color: '#245A50' }}>Cadastro sujeito à aprovação</Text>
              <Text style={{ marginTop: 4, fontSize: 10, lineHeight: 16, color: '#5D756F' }}>As informações serão verificadas antes de o perfil aparecer publicamente na Rede de Apoio.</Text>
            </View>
          </View>

          <Section title="Identificação do local">
            <View>
              <Text style={{ marginBottom: 8, fontSize: 11, fontWeight: '700', color: '#536174' }}>Tipo de estabelecimento</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {CATS.map(c => {
                  const selected = category === c.id;
                  return (
                    <Touchable
                      key={c.id}
                      onPress={() => setCategory(c.id)}
                      activeScale={0.95}
                      accessibilityState={{ selected }}
                      style={{ width: '31.5%', minHeight: 68, borderRadius: 12, alignItems: 'center', justifyContent: 'center', gap: 6, borderWidth: selected ? 2 : 1, borderColor: selected ? TEAL : '#E1E8F0', backgroundColor: selected ? '#EAF5F2' : '#FAFBFC' }}
                    >
                      <c.Icon size={20} color={selected ? TEAL : '#718096'} />
                      <Text style={{ fontSize: 10, fontWeight: '700', color: selected ? '#00776B' : '#64748B' }}>{c.label}</Text>
                    </Touchable>
                  );
                })}
              </View>
            </View>
            {category === 'other' && (
              <Input label="Informe o tipo de estabelecimento *" placeholder="Ex.: Farmácia veterinária, projeto comunitário..." value={customCategory} onChangeText={setCustomCategory} leftIcon={icon(Building2)} />
            )}
            <Input label="Nome do estabelecimento *" placeholder="Ex.: Clínica VetAmigos" value={name} onChangeText={setName} leftIcon={icon(Building2)} />
          </Section>

          <Section title="Informações do local">
            <Input label="Endereço *" placeholder="Rua, avenida e número" leftIcon={icon(MapPin)} />
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <View style={{ flex: 1 }}>
                <Input label="Bairro *" placeholder="Ex.: Centro" />
              </View>
              <View style={{ flex: 1 }}>
                <Input label="Cidade / UF *" placeholder="Ex.: Palmas, TO" />
              </View>
            </View>
            <Touchable
              onPress={() => setShowMapPicker(true)}
              activeScale={0.99}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, borderWidth: 1, borderStyle: mapLocation ? 'solid' : 'dashed', borderColor: mapLocation ? '#9DD4C8' : '#B9C9DD', backgroundColor: mapLocation ? '#EAF8F4' : '#F8FAFC' }}
            >
              <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                <MapPin size={16} color={TEAL} />
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={{ fontSize: 11, fontWeight: '800', color: '#304054' }}>{mapLocation ? 'Localização adicionada' : 'Adicionar localização no mapa'}</Text>
                <Text numberOfLines={1} style={{ marginTop: 2, fontSize: 9, color: '#7B8BA1' }}>{mapLocation || 'Marque o ponto exato do estabelecimento'}</Text>
              </View>
              {!!mapLocation && <CheckCircle2 size={16} color="#00A651" />}
            </Touchable>
            <Input label="Horário de funcionamento *" placeholder="Ex.: Seg–Sex, das 8h às 18h" leftIcon={icon(Clock)} />
          </Section>

          <Section title="Serviços oferecidos">
            {services.length > 0 && (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {services.map(s => (
                  <View key={s} style={{ width: '48%', flexGrow: 1, minHeight: 44, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 8, borderWidth: 1, borderColor: '#DCE7E4', backgroundColor: '#FAFCFB' }}>
                    <CheckCircle2 size={14} color={TEAL} />
                    <Text style={{ flex: 1, fontSize: 10, lineHeight: 13, fontWeight: '700', color: '#4B6058' }}>{s}</Text>
                    <Touchable onPress={() => setServices(current => current.filter(x => x !== s))} accessibilityLabel={`Remover ${s}`} activeScale={0.9}>
                      <X size={14} color="#94A3B8" />
                    </Touchable>
                  </View>
                ))}
              </View>
            )}
            <Input label="Adicionar serviço *" placeholder="Ex.: Consulta veterinária" value={serviceInput} onChangeText={setServiceInput} onSubmitEditing={addService} submitBehavior="submit" returnKeyType="done" />
            <AddButton label="Adicionar serviço" onPress={addService} />
          </Section>

          <Section title="Especialidades">
            {specialties.length > 0 && (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {specialties.map(s => (
                  <View key={s} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: '#C8E5DD', backgroundColor: '#EAF5F2' }}>
                    <Text style={{ fontSize: 10, fontWeight: '800', color: '#00776B' }}>{s}</Text>
                    <Touchable onPress={() => setSpecialties(current => current.filter(x => x !== s))} accessibilityLabel={`Remover ${s}`} activeScale={0.9}>
                      <X size={14} color="#6B9A90" />
                    </Touchable>
                  </View>
                ))}
              </View>
            )}
            <Input label="Adicionar especialidade (opcional)" placeholder="Ex.: Dermatologia" value={specialtyInput} onChangeText={setSpecialtyInput} onSubmitEditing={addSpecialty} submitBehavior="submit" returnKeyType="done" />
            <AddButton label="Adicionar especialidade" onPress={addSpecialty} />
          </Section>

          <Section title="Contato">
            <Input label="Telefone *" placeholder="(63) 9 0000-0000" keyboardType="phone-pad" leftIcon={icon(Phone)} />
            <Input label="WhatsApp (opcional)" placeholder="(63) 9 0000-0000" keyboardType="phone-pad" leftIcon={icon(MessageSquare)} />
            <Input label="Site (opcional)" placeholder="www.estabelecimento.com.br" keyboardType="url" autoCapitalize="none" leftIcon={icon(Globe)} />
            <Input label="Instagram (opcional)" placeholder="@estabelecimento" autoCapitalize="none" leftIcon={icon(AtSign)} />
          </Section>

          <Touchable
            onPress={handleSave}
            disabled={loading}
            activeScale={0.98}
            style={{ height: 56, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: loading ? 0.6 : 1, backgroundColor: TEAL, boxShadow: '0 8px 20px rgba(0,137,123,0.26)' }}
          >
            {loading ? <LoadingSpinner color="rgba(255,255,255,0.8)" /> : <Send size={16} color="#FFFFFF" />}
            <Text style={{ fontSize: 14, fontWeight: '800', color: '#FFFFFF' }}>{loading ? 'Enviando para análise...' : 'Enviar para aprovação'}</Text>
          </Touchable>
          <Text style={{ paddingHorizontal: 16, fontSize: 10, lineHeight: 16, textAlign: 'center', color: '#718096' }}>
            Ao enviar, você confirma que as informações são verdadeiras. O cadastro não será publicado automaticamente.
          </Text>
        </View>
      </ScrollView>

      {/* Seletor de localização (mapa ilustrativo, como no protótipo). */}
      <CenterDialog visible={showMapPicker} onClose={() => setShowMapPicker(false)}>
        <View style={{ padding: 20, gap: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View>
              <Text style={{ fontSize: 16, fontWeight: '800', color: '#203A34' }}>Localização no mapa</Text>
              <Text style={{ marginTop: 2, fontSize: 11, color: '#7B8BA1' }}>Confirme o ponto do estabelecimento</Text>
            </View>
            <Touchable onPress={() => setShowMapPicker(false)} accessibilityLabel="Fechar" style={{ width: 32, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F0F4F2' }}>
              <X size={16} color="#61756E" />
            </Touchable>
          </View>
          <MapPlaceholder accent={TEAL} label="Quadra 210 Sul, Palmas/TO" height={200} />
          <Touchable
            onPress={() => {
              setMapLocation('Quadra 210 Sul, Palmas/TO · -10.1840, -48.3336');
              setShowMapPicker(false);
            }}
            activeScale={0.98}
            style={{ height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: TEAL }}
          >
            <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFFFFF' }}>Confirmar localização</Text>
          </Touchable>
        </View>
      </CenterDialog>
    </View>
  );
}
