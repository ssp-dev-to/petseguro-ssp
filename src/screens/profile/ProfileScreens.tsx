import React, { useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';
import {
  AlertTriangle, BadgeCheck, Bell, BookOpen, Camera, Check, CheckCircle, CheckCircle2, ChevronDown, ChevronRight,
  Edit2, FileText, Globe, Heart, HeartHandshake, HelpCircle, Info, Lock, LogOut, Mail, MapPin, Megaphone, PawPrint,
  Phone, Search, Settings, Shield, Trash2, User, X,
} from 'lucide-react-native';
import { Text } from '../../components/ui/Text';
import { Touchable } from '../../components/ui/Touchable';
import { Input } from '../../components/ui/Input';
import { LoadingSpinner, Switch } from '../../components/ui/controls';
import { ListItem, Row } from '../../components/shared';
import { PawTexture } from '../../components/PawTexture';
import { BackButton, GradientHeader, SubpageHeader } from '../../components/headers';
import { NavProps, Params, Screen } from '../../navigation/types';
import { FONT, PS } from '../../theme/tokens';

// Porta de ProfileScreen, EditProfileScreen, SettingsScreen, NotificationsScreen,
// HelpCenterScreen e AboutScreen (src/app/App.tsx do protótipo).

const CARD = {
  backgroundColor: '#FFFFFF',
  borderRadius: 16,
  borderWidth: 1,
  borderColor: '#E1E8F0',
  boxShadow: '0 4px 16px rgba(15,35,66,0.04)',
} as const;

// ─── PERFIL ──────────────────────────────────────────────────────────────────

export function ProfileScreen({ navigate }: NavProps) {
  const menuSections: Array<{
    title: string;
    items: Array<{ Icon: typeof Bell; color: string; iconBg: string; label: string; screen: Screen; params?: Params }>;
  }> = [
    {
      title: 'Minha conta',
      items: [
        { Icon: Edit2, color: PS.blue, iconBg: PS.blueLt, label: 'Editar Perfil', screen: 'edit-profile' },
        { Icon: PawPrint, color: PS.green, iconBg: PS.greenLt, label: 'Meus Animais', screen: 'my-pets' },
      ],
    },
    {
      title: 'Configurações',
      items: [
        { Icon: Bell, color: PS.orange, iconBg: PS.orLt, label: 'Notificações', screen: 'notifications' },
        { Icon: Settings, color: PS.gray500, iconBg: PS.gray100, label: 'Configurações', screen: 'settings' },
      ],
    },
    {
      title: 'Suporte',
      items: [
        { Icon: BookOpen, color: PS.blue, iconBg: PS.blueLt, label: 'Conheça o Pet Seguro', screen: 'onboarding', params: { fromProfile: true } },
        { Icon: HelpCircle, color: PS.blue, iconBg: PS.blueLt, label: 'Central de Ajuda', screen: 'help-center' },
        { Icon: Info, color: PS.blue, iconBg: PS.blueLt, label: 'Sobre o Aplicativo', screen: 'about' },
      ],
    },
  ];

  const menuCard = { backgroundColor: '#FFFFFF', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: PS.gray200, boxShadow: '0 1px 8px rgba(0,0,0,0.06)' } as const;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: PS.gray50 }} showsVerticalScrollIndicator={false}>
      <PawTexture />

      <GradientHeader gradient="linear-gradient(150deg, #002952 0%, #003D7A 50%, #0066CC 100%)" paddingTop={20} paddingHorizontal={20} paddingBottom={24} decorations={false} style={{ zIndex: 1 }}>
        <View style={{ position: 'absolute', width: 224, height: 224, borderRadius: 112, opacity: 0.05, backgroundColor: '#FFFFFF', top: -40, right: -40 }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <View>
            <View style={{ width: 72, height: 72, borderRadius: 22, alignItems: 'center', justifyContent: 'center', borderWidth: 2, backgroundColor: 'rgba(255,255,255,0.2)', borderColor: 'rgba(255,255,255,0.35)' }}>
              <Text display style={{ fontSize: 26, fontWeight: '800', color: '#FFFFFF' }}>IS</Text>
            </View>
            <Touchable
              onPress={() => navigate('edit-profile')}
              accessibilityLabel="Alterar foto"
              style={{ position: 'absolute', bottom: -4, right: -4, width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: PS.green, borderWidth: 2, borderColor: '#003D7A' }}
            >
              <Camera size={12} color="#FFFFFF" />
            </Touchable>
          </View>

          <View style={{ flex: 1 }}>
            <Text display style={{ fontSize: 20, fontWeight: '800', color: '#FFFFFF', lineHeight: 25, letterSpacing: -0.2 }}>Isaac Souza</Text>
            <Text style={{ color: '#BFDBFE', fontSize: 13 }}>isaac.souza@email.com</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
              <MapPin size={12} color="#93C5FD" />
              <Text style={{ color: '#93C5FD', fontSize: 12 }}>Palmas, TO</Text>
            </View>
          </View>
        </View>
      </GradientHeader>

      <View style={{ zIndex: 1, paddingHorizontal: 16, paddingBottom: 32, paddingTop: 16, gap: 20 }}>
        {menuSections.map(section => (
          <View key={section.title}>
            <Text style={{ fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.88, marginBottom: 8, paddingHorizontal: 8, color: PS.gray400 }}>
              {section.title}
            </Text>
            <View style={menuCard}>
              {section.items.map((item, i) => (
                <React.Fragment key={item.label}>
                  <ListItem icon={<item.Icon size={16} color={item.color} />} iconBg={item.iconBg} title={item.label} onPress={() => navigate(item.screen, item.params)} />
                  {i < section.items.length - 1 && <Row />}
                </React.Fragment>
              ))}
            </View>
          </View>
        ))}

        <View style={menuCard}>
          <ListItem icon={<LogOut size={16} color={PS.red} />} iconBg={PS.redLt} title="Sair da conta" danger right={null} onPress={() => navigate('login')} />
        </View>
      </View>
    </ScrollView>
  );
}

// ─── EDITAR PERFIL ───────────────────────────────────────────────────────────

function SectionTitle({ Icon, color = '#0066CC', bg = '#E8F0FB', title, subtitle }: { Icon: typeof Bell; color?: string; bg?: string; title: string; subtitle: string }) {
  return (
    <View style={{ marginBottom: 16, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <View style={{ width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: bg }}>
        <Icon size={16} color={color} />
      </View>
      <View>
        <Text style={{ fontSize: 13, fontWeight: '800', color: '#304054' }}>{title}</Text>
        <Text style={{ fontSize: 9, color: '#8A97A9' }}>{subtitle}</Text>
      </View>
    </View>
  );
}

const iconGray = '#4B5563';

export function EditProfileScreen({ goBack }: NavProps) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setSaved(false);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 1000);
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F7FB' }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <GradientHeader paddingTop={8} paddingBottom={64} decorations={false}>
        <View style={{ position: 'absolute', right: -64, top: -80, width: 208, height: 208, borderRadius: 104, borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)' }} />
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <BackButton onPress={goBack} />
          <View style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: '800', color: '#FFFFFF' }}>Editar perfil</Text>
            <Text style={{ marginTop: 2, fontSize: 9, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1.08, color: '#BFDBFE' }}>Minha conta</Text>
          </View>
          <View style={{ width: 40 }} />
        </View>
      </GradientHeader>

      <View style={{ marginTop: -44, paddingHorizontal: 16, paddingBottom: 40, gap: 16 }}>
        <View style={[CARD, { borderColor: '#DCE5F0', padding: 16, boxShadow: '0 10px 28px rgba(0,41,82,0.12)' }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View>
              <View style={{ width: 76, height: 76, borderRadius: 38, borderWidth: 4, borderColor: '#FFFFFF', backgroundColor: '#E8F0FB', alignItems: 'center', justifyContent: 'center', boxShadow: '0 5px 16px rgba(15,35,66,0.15)' }}>
                <Text style={{ fontSize: 22, fontWeight: '800', color: '#0066CC' }}>IS</Text>
              </View>
              <Touchable accessibilityLabel="Alterar foto" activeScale={0.9} style={{ position: 'absolute', bottom: -4, right: -4, width: 32, height: 32, borderRadius: 12, borderWidth: 2, borderColor: '#FFFFFF', backgroundColor: '#00A651', alignItems: 'center', justifyContent: 'center' }}>
                <Camera size={14} color="#FFFFFF" />
              </Touchable>
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text numberOfLines={1} style={{ fontSize: 16, fontWeight: '800', color: '#172235' }}>Isaac Souza</Text>
              <Text numberOfLines={1} style={{ marginTop: 2, fontSize: 10, color: '#7B899A' }}>isaac.souza@email.com</Text>
              <Touchable activeScale={1} activeOpacity={0.6} style={{ marginTop: 8 }}>
                <Text style={{ fontSize: 10, fontWeight: '800', color: '#0066CC' }}>Escolher nova foto</Text>
              </Touchable>
            </View>
          </View>
        </View>

        <View style={[CARD, { padding: 16 }]}>
          <SectionTitle Icon={User} title="Dados pessoais" subtitle="Informações de identificação" />
          <View style={{ gap: 16 }}>
            <Input label="Nome completo" defaultValue="Isaac Souza" leftIcon={<User size={16} color={iconGray} />} />
            <View>
              <Input label="CPF" defaultValue="000.000.000-00" disabled leftIcon={<Shield size={16} color={iconGray} />} />
              <Text style={{ marginTop: 6, paddingHorizontal: 4, fontSize: 9, color: '#94A3B8' }}>O CPF não pode ser alterado pelo aplicativo.</Text>
            </View>
          </View>
        </View>

        <View style={[CARD, { padding: 16 }]}>
          <SectionTitle Icon={Mail} title="Contato e localização" subtitle="Mantenha seus dados atualizados" />
          <View style={{ gap: 16 }}>
            <Input label="E-mail" defaultValue="isaac.souza@email.com" keyboardType="email-address" autoCapitalize="none" leftIcon={<Mail size={16} color={iconGray} />} />
            <Input label="Telefone" defaultValue="(63) 9 8765-4321" keyboardType="phone-pad" leftIcon={<Phone size={16} color={iconGray} />} />
            <Input label="Cidade" defaultValue="Palmas, TO" leftIcon={<MapPin size={16} color={iconGray} />} />
          </View>
        </View>

        <View style={[CARD, { padding: 16 }]}>
          <SectionTitle Icon={Lock} color="#F97316" bg="#FFF7ED" title="Segurança" subtitle="Preencha somente se desejar trocar a senha" />
          <View style={{ gap: 16 }}>
            <Input label="Senha atual" secure placeholder="••••••••" leftIcon={<Lock size={16} color={iconGray} />} />
            <Input label="Nova senha" secure placeholder="Mínimo de 8 caracteres" leftIcon={<Lock size={16} color={iconGray} />} />
            <Input label="Confirmar nova senha" secure placeholder="Repita a nova senha" leftIcon={<Lock size={16} color={iconGray} />} />
          </View>
        </View>

        {saved && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 12, borderWidth: 1, borderColor: '#BBE5CC', backgroundColor: '#F0FDF4', padding: 12 }}>
            <CheckCircle2 size={16} color="#15803D" />
            <Text style={{ fontSize: 10, fontWeight: '700', color: '#15803D' }}>Perfil atualizado com sucesso.</Text>
          </View>
        )}

        <Touchable
          onPress={handleSave}
          disabled={saving}
          activeScale={0.98}
          style={{ height: 56, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#0066CC', opacity: saving ? 0.6 : 1, boxShadow: '0 8px 20px rgba(0,102,204,0.25)' }}
        >
          {saving ? <LoadingSpinner color="rgba(255,255,255,0.8)" /> : <Check size={16} color="#FFFFFF" />}
          <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFFFFF' }}>{saving ? 'Salvando alterações...' : 'Salvar alterações'}</Text>
        </Touchable>
      </View>
    </ScrollView>
  );
}

// ─── CONFIGURAÇÕES ───────────────────────────────────────────────────────────

export function SettingsScreen({ goBack }: NavProps) {
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  const [sms, setSms] = useState(false);
  const [location, setLocation] = useState(true);
  const [anonymous, setAnonymous] = useState(false);
  const [cacheCleared, setCacheCleared] = useState(false);

  const sections = [
    {
      title: 'Notificações', subtitle: 'Escolha como deseja receber novidades', Icon: Bell, color: '#0066CC', bg: '#E8F0FB',
      items: [
        { label: 'Notificações no celular', sub: 'Atualizações importantes em tempo real', value: push, onChange: setPush },
        { label: 'E-mail', sub: 'Resumos e comunicados da plataforma', value: email, onChange: setEmail },
        { label: 'SMS', sub: 'Somente alertas urgentes', value: sms, onChange: setSms },
      ],
    },
    {
      title: 'Privacidade', subtitle: 'Controle seus dados e permissões', Icon: Shield, color: '#00A651', bg: '#DCFCE7',
      items: [
        { label: 'Compartilhar localização', sub: 'Exibir serviços e alertas próximos', value: location, onChange: setLocation },
        { label: 'Denúncias anônimas', sub: 'Ocultar meus dados por padrão', value: anonymous, onChange: setAnonymous },
      ],
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: '#F4F7FB' }}>
      <SubpageHeader title="Configurações" subtitle="Preferências do aplicativo" icon={<Settings size={20} color="#FFFFFF" />} goBack={goBack} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40, gap: 20 }} showsVerticalScrollIndicator={false}>
        {sections.map(section => (
          <View key={section.title}>
            <View style={{ marginBottom: 10, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 4 }}>
              <View style={{ width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: section.bg }}>
                <section.Icon size={16} color={section.color} />
              </View>
              <View>
                <Text style={{ fontSize: 12, fontWeight: '800', color: '#304054' }}>{section.title}</Text>
                <Text style={{ fontSize: 9, color: '#8A97A9' }}>{section.subtitle}</Text>
              </View>
            </View>
            <View style={[CARD, { overflow: 'hidden' }]}>
              {section.items.map((item, index) => (
                <View key={item.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14, borderTopWidth: index ? 1 : 0, borderTopColor: '#EDF1F5' }}>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={{ fontSize: 12, fontWeight: '800', color: '#304054' }}>{item.label}</Text>
                    <Text style={{ marginTop: 2, fontSize: 9, lineHeight: 15, color: '#8A97A9' }}>{item.sub}</Text>
                  </View>
                  <Switch checked={item.value} onCheckedChange={item.onChange} />
                </View>
              ))}
            </View>
          </View>
        ))}

        <View>
          <Text style={{ marginBottom: 10, paddingHorizontal: 4, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, color: '#8A97A9' }}>Dados e documentos</Text>
          <View style={[CARD, { overflow: 'hidden' }]}>
            <Touchable onPress={() => setCacheCleared(true)} activeScale={0.99} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14 }}>
              <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FEF2F2' }}>
                <Trash2 size={16} color="#DC2626" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 12, fontWeight: '800', color: '#304054' }}>Limpar cache</Text>
                <Text style={{ marginTop: 2, fontSize: 9, color: '#8A97A9' }}>{cacheCleared ? 'Cache limpo com sucesso' : 'Libere dados temporários do aplicativo'}</Text>
              </View>
              {cacheCleared ? <CheckCircle2 size={16} color="#00A651" /> : <ChevronRight size={16} color="#B0BBC8" />}
            </Touchable>
            {[
              { label: 'Política de privacidade', Icon: Shield },
              { label: 'Termos de uso', Icon: FileText },
            ].map(item => (
              <Touchable key={item.label} activeScale={0.99} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: 1, borderTopColor: '#EDF1F5', paddingHorizontal: 16, paddingVertical: 14 }}>
                <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F5F9' }}>
                  <item.Icon size={16} color="#64748B" />
                </View>
                <Text style={{ flex: 1, fontSize: 12, fontWeight: '800', color: '#304054' }}>{item.label}</Text>
                <ChevronRight size={16} color="#B0BBC8" />
              </Touchable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ─── NOTIFICAÇÕES ────────────────────────────────────────────────────────────

const NOTIFICATIONS = [
  { id: 'n1', date: 'Hoje', kind: 'requests', Icon: CheckCircle, color: '#00A651', bg: '#DCFCE7', title: 'Novo avistamento registrado', body: 'O alerta do animal desaparecido #2298 recebeu uma atualização.', time: '14:35' },
  { id: 'n2', date: 'Hoje', kind: 'news', Icon: Megaphone, color: '#0066CC', bg: '#E8F0FB', title: 'Vacinação gratuita', body: 'A campanha antirrábica acontece em Palmas no dia 22 de junho.', time: '10:00' },
  { id: 'n3', date: 'Ontem', kind: 'alerts', Icon: AlertTriangle, color: '#F97316', bg: '#FFF7ED', title: 'Animal encontrado perto de você', body: 'Um cão com características de animal desaparecido foi localizado.', time: '16:22' },
  { id: 'n4', date: 'Ontem', kind: 'news', Icon: Heart, color: '#EC4899', bg: '#FDF2F8', title: 'Novo animal na rede', body: 'Luna, uma gata de 8 meses, está aguardando um lar responsável.', time: '09:10' },
  { id: 'n5', date: 'Esta semana', kind: 'requests', Icon: FileText, color: '#7C3AED', bg: '#F5F3FF', title: 'Cadastro aprovado', body: 'Seu ponto de apoio foi validado e já aparece na rede.', time: 'Seg' },
];

const NOTIFICATION_FILTERS = [
  { id: 'all', label: 'Todas' },
  { id: 'requests', label: 'Registros' },
  { id: 'alerts', label: 'Alertas' },
  { id: 'news', label: 'Novidades' },
];

export function NotificationsScreen({ goBack }: NavProps) {
  const [readIds, setReadIds] = useState<string[]>([]);
  const [filter, setFilter] = useState('all');
  const unreadCount = NOTIFICATIONS.filter(n => !readIds.includes(n.id)).length;
  const visible = filter === 'all' ? NOTIFICATIONS : NOTIFICATIONS.filter(n => n.kind === filter);
  const dates = [...new Set(visible.map(n => n.date))];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F3F6FA' }} stickyHeaderIndices={[1]} showsVerticalScrollIndicator={false}>
      <GradientHeader paddingTop={8} paddingBottom={28} decorations={false}>
        <View style={{ position: 'absolute', right: -64, top: -80, width: 208, height: 208, borderRadius: 104, borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)' }} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <BackButton onPress={goBack} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.26, color: '#BFDBFE' }}>Central de avisos</Text>
            <Text display style={{ marginTop: 2, fontSize: 21, fontWeight: '800', letterSpacing: -0.5, color: '#FFFFFF' }}>Notificações</Text>
          </View>
          {unreadCount > 0 && (
            <Touchable
              onPress={() => setReadIds(NOTIFICATIONS.map(n => n.id))}
              activeScale={0.95}
              style={{ borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', backgroundColor: 'rgba(255,255,255,0.10)', paddingHorizontal: 12, paddingVertical: 10 }}
            >
              <Text style={{ fontSize: 9, fontWeight: '800', color: '#FFFFFF' }}>Marcar lidas</Text>
            </Touchable>
          )}
        </View>

        <View style={{ marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', backgroundColor: 'rgba(255,255,255,0.10)', padding: 14 }}>
          <View style={{ width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
            <Bell size={20} color="#0066CC" />
            {unreadCount > 0 && (
              <View style={{ position: 'absolute', right: -6, top: -6, height: 20, minWidth: 20, paddingHorizontal: 4, borderRadius: 10, borderWidth: 2, borderColor: '#0055A8', backgroundColor: '#F97316', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 8, fontWeight: '800', color: '#FFFFFF' }}>{unreadCount}</Text>
              </View>
            )}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: '#FFFFFF' }}>
              {unreadCount ? `${unreadCount} ${unreadCount === 1 ? 'aviso novo' : 'avisos novos'}` : 'Você está em dia'}
            </Text>
            <Text style={{ marginTop: 2, fontSize: 9, color: 'rgba(219,234,254,0.75)' }}>Acompanhe atualizações importantes do Pet Seguro.</Text>
          </View>
        </View>
      </GradientHeader>

      {/* Filtros (fixos ao rolar) */}
      <View style={{ borderBottomWidth: 1, borderBottomColor: '#E1E8F0', backgroundColor: 'rgba(243,246,250,0.97)', paddingVertical: 12 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingHorizontal: 16 }}>
          {NOTIFICATION_FILTERS.map(item => {
            const selected = filter === item.id;
            return (
              <Touchable
                key={item.id}
                onPress={() => setFilter(item.id)}
                activeScale={0.95}
                style={{ height: 36, borderRadius: 12, paddingHorizontal: 14, justifyContent: 'center', backgroundColor: selected ? '#0066CC' : '#FFFFFF', borderWidth: 1, borderColor: selected ? '#0066CC' : '#DDE5EF', boxShadow: selected ? '0 4px 12px rgba(0,102,204,0.18)' : undefined }}
              >
                <Text style={{ fontSize: 10, fontWeight: '800', color: selected ? '#FFFFFF' : '#64748B' }}>{item.label}</Text>
              </Touchable>
            );
          })}
        </ScrollView>
      </View>

      <View style={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40, gap: 20 }}>
        {dates.map(date => {
          const dateItems = visible.filter(n => n.date === date);
          return (
            <View key={date}>
              <View style={{ marginBottom: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4 }}>
                <Text style={{ fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.1, color: '#64748B' }}>{date}</Text>
                <Text style={{ fontSize: 9, fontWeight: '700', color: '#A0AAB6' }}>{dateItems.length}</Text>
              </View>
              <View style={[CARD, { overflow: 'hidden', borderColor: '#DFE6EF', boxShadow: '0 5px 18px rgba(15,35,66,0.05)' }]}>
                {dateItems.map((item, index) => {
                  const isRead = readIds.includes(item.id);
                  return (
                    <Touchable
                      key={item.id}
                      onPress={() => setReadIds(ids => (ids.includes(item.id) ? ids : [...ids, item.id]))}
                      activeScale={0.99}
                      style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingHorizontal: 14, paddingVertical: 16, borderTopWidth: index ? 1 : 0, borderTopColor: '#EDF1F5', backgroundColor: isRead ? '#FFFFFF' : `${item.color}06` }}
                    >
                      <View style={{ width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: item.bg }}>
                        <item.Icon size={18} color={item.color} />
                      </View>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                          <Text style={{ flex: 1, fontSize: 12, fontWeight: '800', lineHeight: 16, color: '#304054' }}>{item.title}</Text>
                          <Text style={{ fontSize: 8, fontWeight: '700', color: '#A0AAB6' }}>{item.time}</Text>
                        </View>
                        <Text style={{ marginTop: 6, fontSize: 10, lineHeight: 16, color: '#718096' }}>{item.body}</Text>
                      </View>
                      {!isRead && (
                        <View style={{ position: 'absolute', bottom: 16, left: 31, width: 8, height: 8, borderRadius: 4, borderWidth: 2, borderColor: '#FFFFFF', backgroundColor: item.color }} />
                      )}
                    </Touchable>
                  );
                })}
              </View>
            </View>
          );
        })}

        {!visible.length && (
          <View style={[CARD, { borderColor: '#DFE6EF', paddingHorizontal: 24, paddingVertical: 56, alignItems: 'center' }]}>
            <View style={{ width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F0FB' }}>
              <Bell size={24} color="#0066CC" />
            </View>
            <Text style={{ marginTop: 16, fontSize: 13, fontWeight: '800', color: '#304054' }}>Nenhuma notificação</Text>
            <Text style={{ marginTop: 4, fontSize: 10, color: '#8A97A9' }}>Não há avisos nesta categoria.</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

// ─── CENTRAL DE AJUDA ────────────────────────────────────────────────────────

const FAQS = [
  { id: '1', q: 'Como faço uma denúncia de maus-tratos?', a: 'Na tela inicial, toque em Nova Denúncia. Informe o tipo, a localização, adicione evidências e descreva a ocorrência. Os dados são tratados com segurança.' },
  { id: '2', q: 'Posso fazer uma denúncia anônima?', a: 'Sim. Ative a opção de anonimato durante o registro. Seus dados pessoais não serão exibidos publicamente ou compartilhados com o denunciado.' },
  { id: '3', q: 'Como acesso meus registros?', a: 'Abra Registro e selecione o animal desejado. Você poderá consultar o perfil e editar as informações cadastradas.' },
  { id: '4', q: 'O aplicativo é gratuito?', a: 'Sim. O Pet Seguro é um serviço público gratuito oferecido pela Secretaria da Segurança Pública do Tocantins.' },
  { id: '5', q: 'Como cadastro meu pet?', a: 'Acesse Meus Pets, toque no botão de adicionar e preencha os dados. O cadastro facilita a identificação e a localização do animal.' },
];

export function HelpCenterScreen({ goBack }: NavProps) {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const normalized = search.trim().toLowerCase();
  const filtered = FAQS.filter(i => !normalized || i.q.toLowerCase().includes(normalized) || i.a.toLowerCase().includes(normalized));

  return (
    <View style={{ flex: 1, backgroundColor: '#F4F7FB' }}>
      <SubpageHeader title="Central de ajuda" subtitle="Dúvidas e atendimento" icon={<HelpCircle size={20} color="#FFFFFF" />} goBack={goBack} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40, gap: 20 }} showsVerticalScrollIndicator={false}>
        <View style={{ borderRadius: 16, borderWidth: 1, borderColor: '#D9E5F2', backgroundColor: '#EEF6FF', padding: 16 }}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: '#173F6B' }}>Como podemos ajudar?</Text>
          <Text style={{ marginTop: 4, fontSize: 10, color: '#6684A4' }}>Busque uma dúvida ou fale com nossa equipe.</Text>
          <View style={{ marginTop: 12, height: 44, borderRadius: 12, borderWidth: 1, borderColor: '#D7E3EF', backgroundColor: '#FFFFFF', flexDirection: 'row', alignItems: 'center' }}>
            <Search size={16} color="#8A9AAD" style={{ marginLeft: 14 }} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Buscar uma dúvida"
              placeholderTextColor="#8A9AAD"
              style={{ flex: 1, height: '100%', paddingLeft: 10, fontSize: 11, color: '#304054', fontFamily: FONT.body }}
            />
            {search ? (
              <Touchable onPress={() => setSearch('')} accessibilityLabel="Limpar busca" style={{ marginRight: 8, width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F1F5F9' }}>
                <X size={12} color="#64748B" />
              </Touchable>
            ) : null}
          </View>
        </View>

        <View>
          <View style={{ marginBottom: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4 }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: '#304054' }}>Perguntas frequentes</Text>
            <Text style={{ fontSize: 9, fontWeight: '700', color: '#9AA6B5' }}>{filtered.length} respostas</Text>
          </View>
          <View style={{ gap: 10 }}>
            {filtered.map(item => {
              const open = openItem === item.id;
              return (
                <View key={item.id} style={[CARD, { overflow: 'hidden', boxShadow: '0 3px 12px rgba(15,35,66,0.035)' }]}>
                  <Touchable onPress={() => setOpenItem(open ? null : item.id)} activeScale={0.99} accessibilityState={{ expanded: open }} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 }}>
                    <View style={{ width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F0FB' }}>
                      <Text style={{ fontSize: 11, fontWeight: '800', color: '#0066CC' }}>?</Text>
                    </View>
                    <Text style={{ flex: 1, fontSize: 11, fontWeight: '800', lineHeight: 15, color: '#304054' }}>{item.q}</Text>
                    <ChevronDown size={16} color="#8A97A9" style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }} />
                  </Touchable>
                  {open && (
                    <Text style={{ borderTopWidth: 1, borderTopColor: '#EDF1F5', backgroundColor: '#FAFBFD', paddingHorizontal: 16, paddingVertical: 14, fontSize: 10, lineHeight: 16, color: '#64748B' }}>
                      {item.a}
                    </Text>
                  )}
                </View>
              );
            })}
            {!filtered.length && (
              <View style={[CARD, { paddingHorizontal: 20, paddingVertical: 40, alignItems: 'center' }]}>
                <Search size={24} color="#A0ACBA" />
                <Text style={{ marginTop: 12, fontSize: 11, fontWeight: '800', color: '#536174' }}>Nenhuma resposta encontrada</Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ─── SOBRE ───────────────────────────────────────────────────────────────────

export function AboutScreen({ goBack }: NavProps) {
  return (
    <View style={{ flex: 1, backgroundColor: '#F4F7FB' }}>
      <SubpageHeader title="Sobre o aplicativo" subtitle="Pet Seguro · SSP/TO" icon={<Info size={20} color="#FFFFFF" />} goBack={goBack} />
      <ScrollView contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40, gap: 16 }} showsVerticalScrollIndicator={false}>
        <View style={{ overflow: 'hidden', borderRadius: 24, padding: 20, backgroundImage: 'linear-gradient(135deg, #002952 0%, #003D7A 50%, #0066CC 100%)', boxShadow: '0 12px 30px rgba(0,41,82,0.2)' }}>
          <View style={{ position: 'absolute', right: -40, top: -48, width: 160, height: 160, borderRadius: 80, borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)' }} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View style={{ width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', backgroundColor: 'rgba(255,255,255,0.14)' }}>
              <PawPrint size={40} color="#FFFFFF" />
            </View>
            <View>
              <Text style={{ fontSize: 9, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.26, color: '#BFDBFE' }}>Proteção animal</Text>
              <Text display style={{ marginTop: 4, fontSize: 24, fontWeight: '800', letterSpacing: -0.72, color: '#FFFFFF' }}>Pet Seguro</Text>
              <View style={{ marginTop: 8, alignSelf: 'flex-start', borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.12)', paddingHorizontal: 10, paddingVertical: 4 }}>
                <Text style={{ fontSize: 8, fontWeight: '700', color: '#FFFFFF' }}>Versão 1.0.0 · build 100</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={[CARD, { borderColor: '#D9E5F2', padding: 16 }]}>
          <View style={{ marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F0FB' }}>
              <HeartHandshake size={16} color="#0066CC" />
            </View>
            <Text style={{ fontSize: 13, fontWeight: '800', color: '#304054' }}>Nossa missão</Text>
          </View>
          <Text style={{ fontSize: 11, lineHeight: 19, color: '#64748B' }}>
            O Pet Seguro conecta cidadãos, órgãos públicos e a rede de apoio para proteger animais, facilitar denúncias e ampliar o acesso à informação responsável no Tocantins.
          </Text>
        </View>

        <View style={[CARD, { padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }]}>
          <View style={{ width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8F0FB' }}>
            <Shield size={20} color="#0066CC" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: '#304054' }}>SSP/TO</Text>
            <Text style={{ marginTop: 2, fontSize: 9, lineHeight: 15, color: '#8A97A9' }}>
              Secretaria da Segurança Pública{'\n'}Governo do Estado do Tocantins
            </Text>
          </View>
          <BadgeCheck size={20} color="#00A651" />
        </View>

        <View>
          <Text style={{ marginBottom: 10, paddingHorizontal: 4, fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1, color: '#8A97A9' }}>Informações e documentos</Text>
          <View style={[CARD, { overflow: 'hidden' }]}>
            {[
              { label: 'Política de privacidade', Icon: Shield, color: '#0066CC', bg: '#E8F0FB' },
              { label: 'Termos de uso', Icon: FileText, color: '#64748B', bg: '#F1F5F9' },
              { label: 'ssp.to.gov.br', Icon: Globe, color: '#00A651', bg: '#DCFCE7' },
            ].map((item, index) => (
              <Touchable key={item.label} activeScale={0.99} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14, borderTopWidth: index ? 1 : 0, borderTopColor: '#EDF1F5' }}>
                <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: item.bg }}>
                  <item.Icon size={16} color={item.color} />
                </View>
                <Text style={{ flex: 1, fontSize: 11, fontWeight: '800', color: '#304054' }}>{item.label}</Text>
                <ChevronRight size={16} color="#B0BBC8" />
              </Touchable>
            ))}
          </View>
        </View>

        <View style={{ paddingVertical: 12, alignItems: 'center' }}>
          <Text style={{ fontSize: 9, fontWeight: '600', color: '#8A97A9' }}>© 2026 Governo do Estado do Tocantins</Text>
          <Text style={{ marginTop: 4, fontSize: 8, color: '#A8B2BE' }}>Todos os direitos reservados</Text>
        </View>
      </ScrollView>
    </View>
  );
}
