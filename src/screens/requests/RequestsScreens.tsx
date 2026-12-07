import React, { useState } from 'react';
import { ScrollView, Share, TextInput, View } from 'react-native';
import {
  Calendar, Check, CheckCircle, ChevronRight, ClipboardList, FileText, MapPin, MessageSquare,
  Search, Share2, Shield, X,
} from 'lucide-react-native';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { PawTexture } from '../../components/PawTexture';
import { BackButton, GradientHeader, HeaderButton } from '../../components/headers';
import {
  DEFAULT_TYPE_CONFIG, MOCK_REQUESTS, REQUEST_STATUS_CONFIG, REQUEST_TYPE_CONFIG, REQUEST_TYPE_DETAIL, RequestRecord,
} from '../../data/requests';
import { NavProps } from '../../navigation/types';
import { FONT, PS } from '../../theme/tokens';

// Porta de RequestsScreen, RequestCard e RequestDetailScreen (src/app/App.tsx do protótipo).

function RequestCard({ r, onPress }: { r: RequestRecord; onPress: () => void }) {
  const cfg = REQUEST_TYPE_CONFIG[r.type] ?? DEFAULT_TYPE_CONFIG;
  const status = REQUEST_STATUS_CONFIG[r.status] ?? REQUEST_STATUS_CONFIG.open;

  return (
    <Touchable onPress={onPress} activeScale={0.985}>
      <View style={{ backgroundColor: '#FFFFFF', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: `${cfg.color}24`, boxShadow: '0 5px 16px rgba(15,35,66,0.06)' }}>
        <View style={{ paddingHorizontal: 14, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: cfg.bg, borderBottomWidth: 1, borderBottomColor: `${cfg.color}18` }}>
          <View style={{ width: 32, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: cfg.color, boxShadow: `0 4px 10px ${cfg.color}30` }}>
            <cfg.Icon size={16} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, color: cfg.color }}>{r.type}</Text>
            <Text style={{ fontSize: 9, fontWeight: '600', marginTop: 2, color: '#7E8C9B' }}>Protocolo #{r.id}</Text>
          </View>
          <View style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: `${status.color}24` }}>
            <Text style={{ fontSize: 9, fontWeight: '800', color: status.color }}>{status.label}</Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: 14, paddingTop: 12, paddingBottom: 14 }}>
          <Text display style={{ fontSize: 14, fontWeight: '800', lineHeight: 19, color: '#172033' }}>{r.title}</Text>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 10 }}>
            <View style={{ width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: cfg.bg }}>
              <MapPin size={14} color={cfg.color} />
            </View>
            <Text numberOfLines={1} style={{ flex: 1, fontSize: 11, fontWeight: '600', color: '#607084' }}>{r.location}</Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#EDF1F5' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Calendar size={12} color="#8794A4" />
              <Text style={{ fontSize: 10, fontWeight: '600', color: '#8794A4' }}>{r.date}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Text style={{ fontSize: 10, fontWeight: '800', color: cfg.color }}>Ver perfil</Text>
              <ChevronRight size={14} color={cfg.color} />
            </View>
          </View>
        </View>
      </View>
    </Touchable>
  );
}

const RESOLVED = ['resolved', 'closed', 'found'];

export function RequestsScreen({ navigate }: NavProps) {
  const [typeFilter, setTypeFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const typeFilters = [
    { id: 'all', label: 'Todas', color: PS.blue, Icon: ClipboardList },
    { id: 'Desaparecido', label: 'Desaparecidos', color: '#F97316', Icon: Search },
    { id: 'Encontrado', label: 'Encontrados', color: '#00A651', Icon: Check },
    { id: 'resolved', label: 'Resolvidos', color: '#475569', Icon: CheckCircle },
  ];

  const q = searchQuery.toLowerCase();
  const filtered = MOCK_REQUESTS.filter(r => {
    const matchesType = typeFilter === 'all' ? true : typeFilter === 'resolved' ? RESOLVED.includes(r.status) : r.type === typeFilter;
    const matchesSearch = !q || r.title.toLowerCase().includes(q) || r.location.toLowerCase().includes(q) || r.id.includes(q);
    return matchesType && matchesSearch;
  });

  const counts: Record<string, number> = {
    all: MOCK_REQUESTS.length,
    Desaparecido: MOCK_REQUESTS.filter(r => r.type === 'Desaparecido').length,
    Encontrado: MOCK_REQUESTS.filter(r => r.type === 'Encontrado').length,
    resolved: MOCK_REQUESTS.filter(r => RESOLVED.includes(r.status)).length,
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F3F6FA' }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <PawTexture />

      <GradientHeader gradient="linear-gradient(145deg, #092F61 0%, #064C92 54%, #0066CC 100%)" paddingTop={20} style={{ zIndex: 1 }}>
        <View style={{ marginBottom: 16 }}>
          <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.26, color: '#91C7FF' }}>Animais cadastrados</Text>
          <Text display style={{ fontSize: 24, fontWeight: '800', color: '#FFFFFF', lineHeight: 30, marginTop: 2, letterSpacing: -0.6 }}>Registro</Text>
          <Text style={{ fontSize: 11, marginTop: 4, color: 'rgba(255,255,255,0.64)' }}>Acesse e atualize os perfis de animais registrados</Text>
        </View>

        <View style={{ height: 44, borderRadius: 12, overflow: 'hidden', backgroundColor: '#FFFFFF', boxShadow: '0 7px 20px rgba(4,30,64,0.20)', flexDirection: 'row', alignItems: 'center' }}>
          <Search size={16} color="#7F8EA1" style={{ marginLeft: 14 }} />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Buscar por protocolo, título ou local"
            placeholderTextColor="#7F8EA1"
            style={{ flex: 1, height: '100%', paddingLeft: 10, paddingRight: 8, fontSize: 12, color: '#26364A', fontFamily: FONT.body }}
          />
          {searchQuery ? (
            <Touchable onPress={() => setSearchQuery('')} accessibilityLabel="Limpar busca" style={{ marginRight: 8, width: 32, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F0F4F8' }}>
              <X size={14} color="#64748B" />
            </Touchable>
          ) : null}
        </View>
      </GradientHeader>

      <View style={{ zIndex: 1, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 32 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingBottom: 4 }}>
          {typeFilters.map(filter => {
            const selected = typeFilter === filter.id;
            return (
              <Touchable
                key={filter.id}
                onPress={() => setTypeFilter(filter.id)}
                activeScale={0.95}
                style={{ height: 36, paddingHorizontal: 12, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: selected ? filter.color : '#FFFFFF', borderWidth: 1, borderColor: selected ? 'transparent' : '#DDE5EF', boxShadow: selected ? `0 4px 12px ${filter.color}28` : undefined }}
              >
                <filter.Icon size={14} color={selected ? '#FFFFFF' : '#64748B'} />
                <Text style={{ fontSize: 10, fontWeight: '800', color: selected ? '#FFFFFF' : '#64748B' }}>{filter.label}</Text>
                <View style={{ minWidth: 16, height: 16, paddingHorizontal: 4, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: selected ? 'rgba(255,255,255,0.22)' : '#F0F4F8' }}>
                  <Text style={{ fontSize: 8, color: selected ? '#FFFFFF' : '#64748B', fontWeight: '700' }}>{counts[filter.id]}</Text>
                </View>
              </Touchable>
            );
          })}
        </ScrollView>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20, marginBottom: 12 }}>
          <Text display style={{ fontSize: 16, fontWeight: '800', color: '#172033' }}>
            {typeFilter === 'all' ? 'Todos os registros' : typeFilters.find(f => f.id === typeFilter)?.label}
          </Text>
          <Text style={{ fontSize: 10, fontWeight: '700', color: '#7B899A' }}>
            {filtered.length} {filtered.length === 1 ? 'resultado' : 'resultados'}
          </Text>
        </View>

        {filtered.length === 0 ? (
          <View style={{ borderRadius: 12, paddingVertical: 56, paddingHorizontal: 24, alignItems: 'center', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E0E7EF' }}>
            <View style={{ width: 56, height: 56, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 16, backgroundColor: '#EEF3F8' }}>
              <FileText size={24} color="#8A99AA" />
            </View>
            <Text style={{ fontSize: 14, fontWeight: '800', color: '#26364A' }}>Nenhum registro encontrado</Text>
            <Text style={{ fontSize: 11, marginTop: 6, color: '#8190A1', textAlign: 'center' }}>Tente alterar o filtro ou o termo pesquisado.</Text>
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {filtered.map(r => (
              <RequestCard key={r.id} r={r} onPress={() => navigate('animal-details', { animal: r.animal, fromRegistry: true })} />
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

// ─── DETALHE DA SOLICITAÇÃO ──────────────────────────────────────────────────

export function RequestDetailScreen({ navigate, goBack, params }: NavProps) {
  const request: RequestRecord = params?.r ?? {
    id: '0000', type: 'Denúncia', title: 'Ocorrência', location: 'Palmas, TO', date: '01/06/2026', status: 'analysis',
  };
  const typeConfig = REQUEST_TYPE_CONFIG[request.type] ?? DEFAULT_TYPE_CONFIG;
  const detail = REQUEST_TYPE_DETAIL[request.type] ?? REQUEST_TYPE_DETAIL['Denúncia'];
  const status = REQUEST_STATUS_CONFIG[request.status] ?? REQUEST_STATUS_CONFIG.open;

  const handleShare = () => {
    Share.share({ title: `${request.type} #${request.id}`, message: `${request.type} #${request.id} — ${request.title}` }).catch(() => undefined);
  };

  const card = { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#DFE6EF' } as const;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F3F6FA' }} showsVerticalScrollIndicator={false}>
      <GradientHeader gradient={`linear-gradient(145deg, ${detail.gradient[0]} 0%, ${detail.gradient[1]} 100%)`} paddingBottom={24}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <BackButton onPress={goBack} />
          <Text display numberOfLines={1} style={{ flex: 1, fontSize: 16, fontWeight: '800', color: '#FFFFFF', textAlign: 'center' }}>
            Detalhes da solicitação
          </Text>
          <HeaderButton onPress={handleShare} label="Compartilhar solicitação">
            <Share2 size={17} color="#FFFFFF" />
          </HeaderButton>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.08, color: 'rgba(255,255,255,0.7)' }}>{request.type}</Text>
          <View style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.35)' }} />
          <Text style={{ fontSize: 9, fontWeight: '700', color: 'rgba(255,255,255,0.7)' }}>Protocolo #{request.id}</Text>
        </View>
        <Text display style={{ fontSize: 20, fontWeight: '800', color: '#FFFFFF', lineHeight: 25, letterSpacing: -0.4 }}>{request.title}</Text>
      </GradientHeader>

      <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40, gap: 16 }}>
        <View style={{ borderRadius: 12, padding: 16, backgroundColor: status.bg, borderWidth: 1, borderColor: `${status.color}24`, boxShadow: '0 4px 14px rgba(15,35,66,0.05)' }}>
          <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.9, color: status.color }}>Situação atual</Text>
          <Text style={{ fontSize: 15, fontWeight: '800', marginTop: 2, color: '#26364A' }}>{status.label}</Text>
          <Text style={{ fontSize: 11, lineHeight: 18, marginTop: 12, color: '#5D6D7F' }}>{status.description}</Text>
        </View>

        <View>
          <Text display style={{ fontSize: 16, fontWeight: '800', marginBottom: 12, color: '#172033' }}>Informações do registro</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {[
              { label: 'Protocolo', value: `#${request.id}`, Icon: FileText },
              { label: 'Data', value: request.date, Icon: Calendar },
              { label: 'Tipo', value: request.type, Icon: Shield },
              { label: 'Cidade', value: 'Palmas, TO', Icon: MapPin },
            ].map(item => (
              <View key={item.label} style={[card, { width: '48.5%', padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10 }]}>
                <View style={{ width: 32, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: typeConfig.bg }}>
                  <item.Icon size={16} color={typeConfig.color} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ fontSize: 8, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.2, color: '#95A2B1' }}>{item.label}</Text>
                  <Text numberOfLines={1} style={{ fontSize: 11, fontWeight: '800', marginTop: 2, color: '#304054' }}>{item.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={[card, { overflow: 'hidden', boxShadow: '0 3px 12px rgba(15,35,66,0.04)' }]}>
          <View style={{ paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#EDF1F5' }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: '#304054' }}>Sobre a solicitação</Text>
          </View>
          <Text style={{ paddingHorizontal: 16, paddingVertical: 14, fontSize: 12, lineHeight: 19, color: '#617084' }}>{detail.summary}</Text>
        </View>

        <Touchable
          onPress={() => navigate('map', { requestId: request.id, location: request.location })}
          activeScale={0.985}
          style={[card, { padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, boxShadow: '0 3px 12px rgba(15,35,66,0.04)' }]}
        >
          <View style={{ width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: typeConfig.bg }}>
            <MapPin size={20} color={typeConfig.color} />
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.2, color: '#96A2B1' }}>Local informado</Text>
            <Text numberOfLines={1} style={{ fontSize: 13, fontWeight: '800', marginTop: 2, color: '#304054' }}>{request.location}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
            <Text style={{ fontSize: 9, fontWeight: '800', color: typeConfig.color }}>Ver mapa</Text>
            <ChevronRight size={12} color={typeConfig.color} />
          </View>
        </Touchable>

        <View style={{ borderRadius: 12, padding: 14, backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#D5E7FA' }}>
          <Text style={{ fontSize: 11, fontWeight: '800', color: '#1E4F91' }}>Orientação</Text>
          <Text style={{ fontSize: 10, lineHeight: 16, marginTop: 4, color: '#4770A7' }}>{detail.guidance}</Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 10, paddingTop: 4 }}>
          <Touchable onPress={handleShare} style={{ flex: 1, height: 44, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#E8F0FB' }}>
            <Share2 size={16} color="#0066CC" />
            <Text style={{ fontSize: 11, fontWeight: '800', color: '#0066CC' }}>Compartilhar</Text>
          </Touchable>
          <Touchable style={{ flex: 1, height: 44, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDE5EF' }}>
            <MessageSquare size={16} color="#475569" />
            <Text style={{ fontSize: 11, fontWeight: '800', color: '#475569' }}>Atendimento</Text>
          </Touchable>
        </View>
      </View>
    </ScrollView>
  );
}
