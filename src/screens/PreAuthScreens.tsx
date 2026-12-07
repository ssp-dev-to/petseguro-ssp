import React, { useEffect, useState } from 'react';
import { Image, ScrollView, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  AlertTriangle, Bell, Calendar, Camera, Check, CheckCircle, Eye, Heart, Lock, Mail,
  MapPin, Navigation, PawPrint, Phone, Shield, Siren, User, UserPlus,
} from 'lucide-react-native';
import { BackBar } from '../components/shared';
import { Text } from '../components/ui/Text';
import { Touchable } from '../components/ui/Touchable';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge, Checkbox, LoadingSpinner, Switch } from '../components/ui/controls';
import { FocusStatusBar } from '../components/ui/FocusStatusBar';
import { IMG } from '../assets/images';
import { getItem, setItem, STORAGE_KEYS } from '../lib/storage';
import { NavProps } from '../navigation/types';
import { COLORS, PS } from '../theme/tokens';

// Porta de src/app/screens/PreAuthScreens.tsx do protótipo.

// ─── SPLASH ──────────────────────────────────────────────────────────────────

export function SplashScreen({ navigate }: NavProps) {
  const [progress, setProgress] = useState(0);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const interval = setInterval(() => setProgress(p => Math.min(p + 4, 100)), 60);
    let cancelled = false;
    const started = Date.now();
    getItem(STORAGE_KEYS.hideIntroduction).then(value => {
      const wait = Math.max(0, 2400 - (Date.now() - started));
      setTimeout(() => {
        if (!cancelled) navigate(value === 'true' ? 'login' : 'onboarding');
      }, wait);
    });
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        backgroundImage: 'linear-gradient(160deg, #002952 0%, #003D7A 45%, #0066CC 100%)',
      }}
    >
      <FocusStatusBar style="light" />
      {/* Anéis decorativos */}
      {[
        { size: 600, opacity: 0.04 },
        { size: 420, opacity: 0.06 },
        { size: 260, opacity: 0.08 },
      ].map(r => (
        <View
          key={r.size}
          style={{
            position: 'absolute',
            width: r.size,
            height: r.size,
            borderRadius: r.size / 2,
            borderWidth: 1,
            borderColor: '#FFFFFF',
            opacity: r.opacity,
          }}
        />
      ))}

      {/* Marca */}
      <View style={{ alignItems: 'center', gap: 20 }}>
        <View
          style={{
            width: 112,
            height: 112,
            borderRadius: 32,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(255,255,255,0.15)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.3)',
          }}
        >
          <View style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}>
            <PawPrint size={56} color="#FFFFFF" />
          </View>
        </View>

        <View style={{ alignItems: 'center' }}>
          <Text display style={{ fontSize: 32, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.64 }}>
            Pet Seguro
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 4 }}>
            <View style={{ height: 1, width: 32, backgroundColor: 'rgba(255,255,255,0.3)' }} />
            <Text style={{ color: '#BFDBFE', fontSize: 12, fontWeight: '600', letterSpacing: 1.44 }}>SSP / TO</Text>
            <View style={{ height: 1, width: 32, backgroundColor: 'rgba(255,255,255,0.3)' }} />
          </View>
        </View>
      </View>

      {/* Rodapé */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          paddingHorizontal: 32,
          paddingBottom: 48 + insets.bottom,
          alignItems: 'center',
          gap: 20,
        }}
      >
        <View style={{ width: '100%', height: 2, borderRadius: 999, overflow: 'hidden', backgroundColor: 'rgba(255,255,255,0.15)' }}>
          <View style={{ height: '100%', width: `${progress}%`, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.8)' }} />
        </View>
        <Text style={{ fontSize: 11, fontWeight: '500', letterSpacing: 0.3, textAlign: 'center', color: 'rgba(255,255,255,0.5)' }}>
          Secretaria da Segurança Pública do Tocantins
        </Text>
      </View>
    </View>
  );
}

// ─── ONBOARDING ──────────────────────────────────────────────────────────────

/** Anéis concêntricos atrás da ilustração (container 192×192). */
function Rings() {
  return (
    <>
      {[
        { size: 176, color: 'rgba(255,255,255,0.15)' },
        { size: 256, color: 'rgba(255,255,255,0.10)' },
        { size: 336, color: 'rgba(255,255,255,0.07)' },
      ].map(r => (
        <View
          key={r.size}
          style={{
            position: 'absolute',
            left: 96 - r.size / 2,
            top: 96 - r.size / 2,
            width: r.size,
            height: r.size,
            borderRadius: r.size / 2,
            borderWidth: 1,
            borderColor: r.color,
          }}
        />
      ))}
    </>
  );
}

const ONBOARDING_SLIDES = [
  {
    gradient: ['#002952', '#0066CC'],
    icon: (
      <View style={{ width: 192, height: 192 }}>
        <Rings />
        <View style={{ position: 'absolute', right: -8, top: -12, filter: 'drop-shadow(0 10px 22px rgba(0,30,90,0.18))' }}>
          <Shield size={160} color="rgba(191,219,254,0.55)" fill="rgba(255,255,255,0.10)" strokeWidth={1.45} />
        </View>
        <Image
          source={IMG.dogProtectionSilhouette}
          accessibilityLabel="Silhueta branca de um cachorro representando proteção animal"
          resizeMode="contain"
          style={{ position: 'absolute', bottom: 0, left: 0, width: 176, height: 176, zIndex: 1 }}
        />
      </View>
    ),
    tag: 'Proteção',
    title: 'Proteja os animais do Tocantins',
    description: 'Denuncie maus-tratos, abandono e situações de risco. Sua voz faz diferença real na vida dos animais.',
  },
  {
    gradient: ['#7F1D1D', '#DC2626'],
    icon: (
      <View style={{ width: 192, height: 192 }}>
        <Rings />
        <View style={{ position: 'absolute', left: -4, top: -20, filter: 'drop-shadow(0 10px 22px rgba(70,0,0,0.20))' }}>
          <AlertTriangle size={160} color="rgba(254,226,226,0.5)" fill="rgba(255,255,255,0.09)" strokeWidth={1.35} />
        </View>
        <Image
          source={IMG.barkingDogSilhouette}
          accessibilityLabel="Silhueta branca de um cachorro latindo representando uma situação de urgência"
          resizeMode="contain"
          style={{ position: 'absolute', bottom: 0, right: 0, width: 176, height: 176, zIndex: 1 }}
        />
      </View>
    ),
    tag: 'Urgência',
    title: 'Reporte em minutos, não horas',
    description:
      'Com foto, localização GPS e descrição, sua denúncia é encaminhada diretamente para a Delegacia Virtual.',
  },
  {
    gradient: ['#064E3B', '#00A651'],
    icon: (
      <View style={{ width: 192, height: 192 }}>
        <Rings />
        <View style={{ position: 'absolute', left: 22, top: 1, filter: 'drop-shadow(0 10px 22px rgba(0,60,35,0.20))' }}>
          <Heart size={160} color="rgba(220,252,231,0.5)" fill="rgba(255,255,255,0.09)" strokeWidth={1.25} />
        </View>
        <Image
          source={IMG.caringKittensSilhouette}
          accessibilityLabel="Silhueta branca de gatinhos juntos representando cuidado e apoio animal"
          resizeMode="contain"
          style={{ position: 'absolute', bottom: -20, left: -16, width: 224, height: 192, zIndex: 1 }}
        />
      </View>
    ),
    tag: 'Comunidade',
    title: 'Uma rede de amor pelos animais',
    description:
      'Conecte-se com clínicas, ONGs, abrigos e cidadãos que trabalham pela proteção animal em todo o Tocantins.',
  },
];

export function OnboardingScreen({ navigate, goBack, params }: NavProps) {
  const [slide, setSlide] = useState(0);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const s = ONBOARDING_SLIDES[slide];
  const isLast = slide === ONBOARDING_SLIDES.length - 1;
  const openedFromProfile = params?.fromProfile === true;

  useEffect(() => {
    getItem(STORAGE_KEYS.hideIntroduction).then(v => setDontShowAgain(v === 'true'));
  }, []);

  const finishIntroduction = () => {
    setItem(STORAGE_KEYS.hideIntroduction, String(dontShowAgain));
    if (openedFromProfile) goBack();
    else navigate('login');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }} contentContainerStyle={{ flexGrow: 1 }} bounces={false}>
      <FocusStatusBar style="light" />
      {/* Hero */}
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 64 + insets.top,
          paddingBottom: 48,
          paddingHorizontal: 32,
          overflow: 'hidden',
          minHeight: height * 0.52,
          backgroundImage: `linear-gradient(160deg, ${s.gradient[0]} 0%, ${s.gradient[1]} 100%)`,
        }}
      >
        {openedFromProfile && (
          <Touchable
            onPress={goBack}
            accessibilityLabel="Fechar introdução"
            activeScale={0.9}
            style={{
              position: 'absolute',
              left: 20,
              top: 48 + insets.top,
              zIndex: 10,
              width: 40,
              height: 40,
              borderRadius: 12,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.15)',
              backgroundColor: 'rgba(255,255,255,0.12)',
            }}
          >
            <Text style={{ fontSize: 20, lineHeight: 22, color: '#FFFFFF' }}>×</Text>
          </Touchable>
        )}

        <View style={{ paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999, marginBottom: 32, backgroundColor: 'rgba(255,255,255,0.18)' }}>
          <Text style={{ fontSize: 11, fontWeight: '700', letterSpacing: 1.1, textTransform: 'uppercase', color: 'rgba(255,255,255,0.9)' }}>
            {s.tag}
          </Text>
        </View>

        <View style={{ width: 192, height: 192, alignItems: 'center', justifyContent: 'center', marginBottom: 32 }}>{s.icon}</View>
      </View>

      {/* Conteúdo */}
      <View style={{ flex: 1, paddingHorizontal: 28, paddingTop: 24, paddingBottom: 24 + insets.bottom }}>
        <View>
          <View style={{ marginBottom: 24, flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
            {ONBOARDING_SLIDES.map((_, i) => (
              <Touchable
                key={i}
                onPress={() => setSlide(i)}
                accessibilityLabel={`Ir para a apresentação ${i + 1}`}
                hitSlop={8}
                style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 999, backgroundColor: i === slide ? s.gradient[1] : PS.gray200 }}
              />
            ))}
          </View>

          <Text display style={{ fontSize: 26, fontWeight: '800', lineHeight: 32, marginBottom: 12, color: PS.gray900, letterSpacing: -0.52 }}>
            {s.title}
          </Text>
          <Text style={{ fontSize: 15, lineHeight: 24, color: PS.gray500 }}>{s.description}</Text>
        </View>

        <View style={{ gap: 16, marginTop: 24 }}>
          <Touchable
            onPress={() => setDontShowAgain(v => !v)}
            activeScale={1}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: dontShowAgain }}
            style={{ flexDirection: 'row', width: '100%', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 4 }}
          >
            <View
              style={{
                width: 20,
                height: 20,
                borderRadius: 6,
                borderWidth: 1,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: dontShowAgain ? s.gradient[1] : '#FFFFFF',
                borderColor: dontShowAgain ? s.gradient[1] : PS.gray200,
              }}
            >
              {dontShowAgain && <Check size={14} color="#FFFFFF" strokeWidth={3} />}
            </View>
            <Text style={{ fontSize: 11, fontWeight: '600', color: PS.gray500 }}>Não mostrar esta introdução novamente</Text>
          </Touchable>

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Touchable
              onPress={() => (slide > 0 ? setSlide(p => p - 1) : finishIntroduction())}
              activeScale={0.95}
              style={{ flex: 1, height: 56, borderRadius: 12, borderWidth: 2, borderColor: PS.gray200, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}
            >
              <Text style={{ fontSize: 15, fontWeight: '600', color: PS.gray700 }}>
                {slide > 0 ? 'Voltar' : openedFromProfile ? 'Fechar' : 'Pular'}
              </Text>
            </Touchable>
            <Touchable
              onPress={() => (isLast ? finishIntroduction() : setSlide(p => p + 1))}
              activeScale={0.95}
              style={{
                flex: 1,
                height: 56,
                borderRadius: 12,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundImage: `linear-gradient(135deg, ${s.gradient[0]}, ${s.gradient[1]})`,
                boxShadow: `0 8px 24px ${s.gradient[1]}66`,
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: '700', color: '#FFFFFF' }}>{isLast ? 'Começar agora' : 'Próximo'}</Text>
            </Touchable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

// ─── LOGIN ───────────────────────────────────────────────────────────────────

export function LoginScreen({ navigate }: NavProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const insets = useSafeAreaInsets();

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('permissions');
    }, 1500);
  };

  const strongButton = {
    width: '100%' as const,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: 8,
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.20), 0 3px 7px rgba(15,23,42,0.16)',
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }} contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
      <FocusStatusBar style="light" />
      {/* Cabeçalho */}
      <View
        style={{
          alignItems: 'center',
          paddingHorizontal: 24,
          paddingTop: 48 + insets.top,
          paddingBottom: 32,
          overflow: 'hidden',
          backgroundImage: 'linear-gradient(160deg, #002952 0%, #003D7A 50%, #0066CC 100%)',
        }}
      >
        <View style={{ position: 'absolute', width: 256, height: 256, borderRadius: 128, opacity: 0.05, backgroundColor: '#FFFFFF', top: -40, right: -40 }} />
        <View
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 12,
            backgroundColor: 'rgba(255,255,255,0.15)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3)',
          }}
        >
          <PawPrint size={36} color="#FFFFFF" />
        </View>
        <Text display style={{ fontSize: 26, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.52 }}>
          Pet Seguro
        </Text>
        <Text style={{ color: '#BFDBFE', fontSize: 13, marginTop: 4, fontWeight: '500' }}>
          Secretaria da Segurança Pública do Tocantins
        </Text>
      </View>

      {/* Formulário */}
      <View style={{ flex: 1, paddingHorizontal: 24, paddingVertical: 24, gap: 16 }}>
        <View>
          <Text display style={{ fontSize: 22, fontWeight: '800', color: PS.gray900, letterSpacing: -0.22 }}>
            Bem-vindo de volta
          </Text>
          <Text style={{ fontSize: 14, marginTop: 4, color: PS.gray500 }}>Acesse sua conta com e-mail e senha</Text>
        </View>

        <View style={{ gap: 16 }}>
          <Input
            label="E-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            placeholder="seu@email.com"
            value={email}
            onChangeText={setEmail}
            leftIcon={<Mail size={16} color={COLORS.mutedForeground} />}
          />
          <Input
            label="Senha"
            secure={!showPass}
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            leftIcon={<Lock size={16} color={COLORS.mutedForeground} />}
            rightIcon={
              <Touchable
                onPress={() => setShowPass(p => !p)}
                hitSlop={10}
                accessibilityLabel={showPass ? 'Ocultar senha' : 'Mostrar senha'}
              >
                <Eye size={16} color="#9CA3AF" style={{ opacity: showPass ? 1 : 0.4 }} />
              </Touchable>
            }
          />
        </View>

        <View style={{ alignItems: 'flex-end' }}>
          <Touchable onPress={() => navigate('forgot-password')} activeOpacity={0.6} activeScale={1}>
            <Text style={{ fontSize: 13, fontWeight: '600', color: PS.blue }}>Esqueci minha senha</Text>
          </Touchable>
        </View>

        <Touchable
          onPress={handleLogin}
          disabled={loading}
          activeScale={0.98}
          style={[
            strongButton,
            {
              backgroundImage: 'linear-gradient(135deg, #0052A3, #0066CC)',
              borderColor: '#0052A3',
              opacity: loading ? 0.7 : 1,
            },
          ]}
        >
          {loading ? (
            <>
              <LoadingSpinner color="rgba(255,255,255,0.8)" />
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>Entrando...</Text>
            </>
          ) : (
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>Entrar</Text>
          )}
        </Touchable>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <View style={{ flex: 1, height: 1, backgroundColor: PS.gray200 }} />
          <Text style={{ fontSize: 10, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1.2, color: PS.gray400 }}>
            outros acessos
          </Text>
          <View style={{ flex: 1, height: 1, backgroundColor: PS.gray200 }} />
        </View>

        <Touchable
          onPress={() => navigate('new-complaint', { guest: true })}
          activeScale={0.98}
          style={[strongButton, { backgroundImage: 'linear-gradient(135deg, #B91C1C, #DC2626)', borderColor: '#B91C1C' }]}
        >
          <Siren size={20} color="#FFFFFF" />
          <Text style={{ fontSize: 16, fontWeight: '700', color: '#FFFFFF' }}>Fazer denúncia anônima</Text>
        </Touchable>

        <Touchable
          onPress={() => navigate('register')}
          activeScale={0.98}
          style={{
            width: '100%',
            height: 48,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: PS.gray200,
            backgroundColor: '#FFFFFF',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <UserPlus size={16} color={PS.gray700} />
          <Text style={{ fontSize: 13, fontWeight: '600', color: PS.gray700 }}>Criar nova conta</Text>
        </Touchable>
      </View>

      <View style={{ paddingHorizontal: 24, paddingBottom: 24 + insets.bottom }}>
        <Text style={{ fontSize: 12, lineHeight: 19, textAlign: 'center', color: PS.gray400 }}>
          Ao continuar você concorda com os{' '}
          <Text style={{ fontWeight: '600', color: PS.blue }}>Termos de Uso</Text> e a{' '}
          <Text style={{ fontWeight: '600', color: PS.blue }}>Política de Privacidade</Text>
        </Text>
      </View>
    </ScrollView>
  );
}

// ─── CADASTRO ────────────────────────────────────────────────────────────────

const iconMuted = COLORS.mutedForeground;

export function RegisterScreen({ navigate, goBack }: NavProps) {
  const [step, setStep] = useState(1);
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('permissions');
    }, 1500);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackBar title="Criar Conta" onBack={goBack} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 16, paddingBottom: 40 }}>
        <View style={{ flexDirection: 'row', gap: 4, marginBottom: 24 }}>
          {[1, 2].map(s => (
            <View key={s} style={{ height: 4, flex: 1, borderRadius: 999, backgroundColor: s <= step ? COLORS.primary : COLORS.muted }} />
          ))}
        </View>

        {step === 1 && (
          <View style={{ gap: 16 }}>
            <View>
              <Text style={{ fontSize: 18, fontWeight: '700' }}>Dados Pessoais</Text>
              <Text style={{ fontSize: 14, color: iconMuted }}>Passo 1 de 2</Text>
            </View>
            <Input label="Nome completo" placeholder="Seu nome" leftIcon={<User size={16} color={iconMuted} />} />
            <Input label="CPF" placeholder="000.000.000-00" keyboardType="number-pad" />
            <Input label="Data de nascimento" placeholder="DD/MM/AAAA" keyboardType="number-pad" leftIcon={<Calendar size={16} color={iconMuted} />} />
            <Input label="Telefone" placeholder="(63) 9 0000-0000" keyboardType="phone-pad" leftIcon={<Phone size={16} color={iconMuted} />} />
            <Button size="lg" onPress={() => setStep(2)}>
              Próximo
            </Button>
          </View>
        )}

        {step === 2 && (
          <View style={{ gap: 16 }}>
            <View>
              <Text style={{ fontSize: 18, fontWeight: '700' }}>Acesso e Endereço</Text>
              <Text style={{ fontSize: 14, color: iconMuted }}>Passo 2 de 2</Text>
            </View>
            <Input label="E-mail" keyboardType="email-address" autoCapitalize="none" placeholder="seu@email.com" leftIcon={<Mail size={16} color={iconMuted} />} />
            <Input label="Cidade" placeholder="Palmas" leftIcon={<MapPin size={16} color={iconMuted} />} />
            <Input label="Senha" secure placeholder="Mínimo 8 caracteres" leftIcon={<Lock size={16} color={iconMuted} />} />
            <Input label="Confirmar senha" secure placeholder="Repita a senha" leftIcon={<Lock size={16} color={iconMuted} />} />

            <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingTop: 8 }}>
              <Checkbox checked={accepted} onCheckedChange={setAccepted} />
              <Text onPress={() => setAccepted(a => !a)} style={{ flex: 1, fontSize: 14, lineHeight: 19, color: iconMuted }}>
                Aceito os <Text style={{ color: COLORS.primary, fontWeight: '500' }}>Termos de Uso</Text> e a{' '}
                <Text style={{ color: COLORS.primary, fontWeight: '500' }}>Política de Privacidade</Text>
              </Text>
            </View>

            <View style={{ flexDirection: 'row', gap: 12 }}>
              <Button variant="outline" style={{ flex: 1 }} onPress={() => setStep(1)}>
                Voltar
              </Button>
              <Button style={{ flex: 1 }} loading={loading} disabled={!accepted} onPress={handleSubmit}>
                Criar Conta
              </Button>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

// ─── RECUPERAR SENHA ─────────────────────────────────────────────────────────

export function ForgotPasswordScreen({ navigate, goBack }: NavProps) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <BackBar title="Recuperar Senha" onBack={goBack} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingVertical: 32 }}>
        {!sent ? (
          <View style={{ gap: 24 }}>
            <View style={{ alignItems: 'center', gap: 16, paddingVertical: 24 }}>
              <View style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: 'rgba(0,102,204,0.1)', alignItems: 'center', justifyContent: 'center' }}>
                <Lock size={32} color={COLORS.primary} />
              </View>
              <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 20, fontWeight: '700' }}>Esqueceu a senha?</Text>
                <Text style={{ fontSize: 14, color: iconMuted, marginTop: 4, textAlign: 'center' }}>
                  Informe seu e-mail e enviaremos um link para redefinir sua senha.
                </Text>
              </View>
            </View>
            <Input label="E-mail cadastrado" keyboardType="email-address" autoCapitalize="none" placeholder="seu@email.com" leftIcon={<Mail size={16} color={iconMuted} />} />
            <Button size="lg" loading={loading} onPress={handleSend}>
              Enviar link de recuperação
            </Button>
            <Touchable onPress={goBack} activeScale={1} activeOpacity={0.6}>
              <Text style={{ textAlign: 'center', fontSize: 14, color: iconMuted }}>Lembrei minha senha</Text>
            </Touchable>
          </View>
        ) : (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24, paddingVertical: 48 }}>
            <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(0,166,81,0.1)', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle size={40} color={COLORS.secondary} />
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: '700' }}>E-mail enviado!</Text>
              <Text style={{ fontSize: 14, color: iconMuted, marginTop: 8, textAlign: 'center' }}>
                Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
              </Text>
            </View>
            <Button size="lg" style={{ width: '100%' }} onPress={() => navigate('login')}>
              Voltar ao Login
            </Button>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

// ─── PERMISSÕES ──────────────────────────────────────────────────────────────

export function PermissionsScreen({ navigate }: NavProps) {
  const [location, setLocation] = useState(false);
  const [camera, setCamera] = useState(false);
  const [notifs, setNotifs] = useState(false);
  const insets = useSafeAreaInsets();

  const permissions = [
    {
      icon: <Navigation size={24} color={COLORS.primary} />,
      bg: 'rgba(0,102,204,0.1)',
      title: 'Localização',
      description: 'Para mostrar pontos de apoio próximos e registrar coordenadas nas denúncias.',
      required: true,
      value: location,
      onChange: setLocation,
    },
    {
      icon: <Camera size={24} color="#F97316" />,
      bg: '#FFF7ED',
      title: 'Câmera e Galeria',
      description: 'Para tirar e anexar fotos nas denúncias e cadastros de animais.',
      required: false,
      value: camera,
      onChange: setCamera,
    },
    {
      icon: <Bell size={24} color="#00A651" />,
      bg: '#F0FDF4',
      title: 'Notificações',
      description: 'Para receber atualizações sobre suas denúncias e alertas importantes.',
      required: false,
      value: notifs,
      onChange: setNotifs,
    },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#FFFFFF' }} contentContainerStyle={{ flexGrow: 1 }}>
      <View style={{ paddingHorizontal: 24, paddingTop: 48 + insets.top, paddingBottom: 24 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' }}>
            <PawPrint size={20} color="#FFFFFF" />
          </View>
          <View>
            <Text style={{ fontSize: 20, fontWeight: '700' }}>Permissões</Text>
            <Text style={{ fontSize: 14, color: iconMuted }}>Pet Seguro precisa do seu OK</Text>
          </View>
        </View>

        <Text style={{ fontSize: 14, color: iconMuted, marginBottom: 24 }}>
          Para funcionar corretamente, o aplicativo precisa das seguintes permissões:
        </Text>

        <View style={{ gap: 16 }}>
          {permissions.map(p => (
            <View
              key={p.title}
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                gap: 16,
                padding: 16,
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: COLORS.border,
                borderRadius: 12,
              }}
            >
              <View style={{ width: 48, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: p.bg }}>
                {p.icon}
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <Text style={{ fontWeight: '600', fontSize: 16 }}>{p.title}</Text>
                  {p.required && (
                    <Badge variant="primary" fontSize={10}>
                      Necessário
                    </Badge>
                  )}
                </View>
                <Text style={{ fontSize: 12, lineHeight: 19, color: iconMuted, marginTop: 4 }}>{p.description}</Text>
              </View>
              <Switch checked={p.value} onCheckedChange={p.onChange} />
            </View>
          ))}
        </View>
      </View>

      <View style={{ paddingHorizontal: 24, paddingBottom: 32 + insets.bottom, marginTop: 'auto', gap: 12 }}>
        <Button size="lg" onPress={() => navigate('home')}>
          Continuar
        </Button>
        <Touchable onPress={() => navigate('home')} activeScale={1} activeOpacity={0.6}>
          <Text style={{ textAlign: 'center', fontSize: 14, color: iconMuted }}>Configurar depois</Text>
        </Touchable>
      </View>
    </ScrollView>
  );
}
