import React, { useEffect, useState } from "react";
import dogProtectionSilhouette from "@/imports/Silhueta_de_cachorro_branco_em_transpar_ncia.png";
import barkingDogSilhouette from "@/imports/Cachorro_Branco_Uivando_em_Silhueta.png";
import caringKittensSilhouette from "@/imports/Gatinhos_Brancos_em_Carinho__1_.png";
import {
  AlertTriangle, Bell, Calendar, Camera, Check, CheckCircle, Eye, Heart, Lock, Mail,
  MapPin, Navigation, PawPrint, Phone, Shield, Siren, User, UserPlus,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { BackBar, NavProps, PS } from "../shared";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { LoadingSpinner } from "../components/ui/loading-spinner";
import { Switch } from "../components/ui/switch";

// ─── PRE-AUTH SCREENS ────────────────────────────────────────────────────────

function SplashScreen({ navigate }: NavProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setProgress(p => Math.min(p + 4, 100)), 60);
    const hideIntroduction = window.localStorage.getItem("pet-seguro-hide-introduction") === "true";
    const timer = setTimeout(() => navigate(hideIntroduction ? "login" : "onboarding"), 2400);
    return () => { clearInterval(interval); clearTimeout(timer); };
  }, []);

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden"
      style={{ background: "linear-gradient(160deg, #002952 0%, #003D7A 45%, #0066CC 100%)" }}
    >
      {/* Decorative rings */}
      <div className="absolute w-[600px] h-[600px] rounded-full border opacity-[0.04]" style={{ borderColor: "white" }} />
      <div className="absolute w-[420px] h-[420px] rounded-full border opacity-[0.06]" style={{ borderColor: "white" }} />
      <div className="absolute w-[260px] h-[260px] rounded-full border opacity-[0.08]" style={{ borderColor: "white" }} />

      {/* Logo mark */}
      <div className="relative flex flex-col items-center gap-5">
        <div
          className="w-28 h-28 rounded-[32px] flex items-center justify-center"
          style={{
            background: "rgba(255,255,255,0.15)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.3)",
            backdropFilter: "blur(10px)",
          }}
        >
          <PawPrint className="h-14 w-14 text-white" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" }} />
        </div>

        <div className="text-center">
          <h1
            className="text-[32px] font-extrabold text-white tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.02em" }}
          >
            Pet Seguro
          </h1>
          <div className="flex items-center justify-center gap-2 mt-1">
            <div className="h-px w-8 bg-white/30" />
            <p className="text-blue-200 text-xs font-semibold tracking-[0.12em] uppercase">SSP / TO</p>
            <div className="h-px w-8 bg-white/30" />
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="absolute bottom-0 left-0 right-0 px-8 pb-12 flex flex-col items-center gap-5">
        {/* Progress bar */}
        <div className="w-full h-0.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.15)" }}>
          <div
            className="h-full rounded-full transition-all duration-75"
            style={{ width: `${progress}%`, background: "rgba(255,255,255,0.8)" }}
          />
        </div>
        <p
          className="text-[11px] font-medium tracking-wide text-center"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          Secretaria da Segurança Pública do Tocantins
        </p>
      </div>
    </div>
  );
}

const ONBOARDING_SLIDES = [
  {
    gradient: ["#002952", "#0066CC"],
    accent: "#3399FF",
    icon: (
      <div className="relative h-full w-full">
        <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
        <div className="absolute left-1/2 top-1/2 h-84 w-84 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/7" />
        <Shield
          className="absolute -right-2 -top-3 h-40 w-40 text-blue-200/55"
          fill="rgba(255,255,255,0.10)"
          strokeWidth={1.45}
          style={{ filter: "drop-shadow(0 10px 22px rgba(0,30,90,0.18))" }}
        />
        <ImageWithFallback
          src={dogProtectionSilhouette}
          alt="Silhueta branca de um cachorro representando proteção animal"
          className="absolute bottom-0 left-0 z-[1] h-44 w-44 object-contain"
          style={{ filter: "drop-shadow(0 12px 18px rgba(0,25,70,0.22))" }}
        />
      </div>
    ),
    tag: "Proteção",
    title: "Proteja os animais do Tocantins",
    description: "Denuncie maus-tratos, abandono e situações de risco. Sua voz faz diferença real na vida dos animais.",
    stat: null,
  },
  {
    gradient: ["#7F1D1D", "#DC2626"],
    accent: "#F87171",
    icon: (
      <div className="relative h-full w-full">
        <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
        <div className="absolute left-1/2 top-1/2 h-84 w-84 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/7" />
        <AlertTriangle
          className="absolute -left-1 -top-5 h-40 w-40 text-red-100/50"
          fill="rgba(255,255,255,0.09)"
          strokeWidth={1.35}
          style={{ filter: "drop-shadow(0 10px 22px rgba(70,0,0,0.20))" }}
        />
        <ImageWithFallback
          src={barkingDogSilhouette}
          alt="Silhueta branca de um cachorro latindo representando uma situação de urgência"
          className="absolute bottom-0 right-0 z-[1] h-44 w-44 object-contain"
          style={{ filter: "drop-shadow(0 12px 18px rgba(70,0,0,0.24))" }}
        />
      </div>
    ),
    tag: "Urgência",
    title: "Reporte em minutos, não horas",
    description: "Com foto, localização GPS e descrição, sua denúncia é encaminhada diretamente para a Delegacia Virtual.",
    stat: null,
  },
  {
    gradient: ["#064E3B", "#00A651"],
    accent: "#34D399",
    icon: (
      <div className="relative h-full w-full">
        <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
        <div className="absolute left-1/2 top-1/2 h-84 w-84 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/7" />
        <Heart
          className="absolute left-[53%] top-[42%] h-40 w-40 -translate-x-1/2 -translate-y-1/2 text-green-100/50"
          fill="rgba(255,255,255,0.09)"
          strokeWidth={1.25}
          style={{ filter: "drop-shadow(0 10px 22px rgba(0,60,35,0.20))" }}
        />
        <ImageWithFallback
          src={caringKittensSilhouette}
          alt="Silhueta branca de gatinhos juntos representando cuidado e apoio animal"
          className="absolute -bottom-5 left-1/2 z-[1] h-48 w-56 -translate-x-1/2 object-contain"
          style={{ filter: "drop-shadow(0 12px 18px rgba(0,55,30,0.24))" }}
        />
      </div>
    ),
    tag: "Comunidade",
    title: "Uma rede de amor pelos animais",
    description: "Conecte-se com clínicas, ONGs, abrigos e cidadãos que trabalham pela proteção animal em todo o Tocantins.",
    stat: null,
  },
];

function OnboardingScreen({ navigate, goBack, params }: NavProps) {
  const [slide, setSlide] = useState(0);
  const [dontShowAgain, setDontShowAgain] = useState(
    () => window.localStorage.getItem("pet-seguro-hide-introduction") === "true",
  );
  const s = ONBOARDING_SLIDES[slide];
  const isLast = slide === ONBOARDING_SLIDES.length - 1;
  const openedFromProfile = params?.fromProfile === true;

  const finishIntroduction = () => {
    window.localStorage.setItem("pet-seguro-hide-introduction", String(dontShowAgain));
    if (openedFromProfile) {
      goBack();
    } else {
      navigate("login");
    }
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#FFFFFF" }}>
      {/* Hero panel */}
      <div
        className="relative flex flex-col items-center justify-center pt-16 pb-12 px-8 overflow-hidden"
        style={{
          background: `linear-gradient(160deg, ${s.gradient[0]} 0%, ${s.gradient[1]} 100%)`,
          minHeight: "52vh",
          transition: "background 0.4s ease",
        }}
      >
        {openedFromProfile && (
          <button onClick={goBack} aria-label="Fechar introdução" className="absolute left-5 top-12 z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/12 text-white active:scale-90">
            <span className="text-xl leading-none">×</span>
          </button>
        )}

        {/* Decorative ring */}
        {slide > 2 && (
          <>
            <div className="absolute w-72 h-72 rounded-full border-2 opacity-10" style={{ borderColor: "white" }} />
            <div className="absolute w-48 h-48 rounded-full border opacity-15" style={{ borderColor: "white" }} />
          </>
        )}

        {/* Tag */}
        <div
          className="px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase mb-8"
          style={{ background: "rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.9)" }}
        >
          {s.tag}
        </div>

        {/* Icon */}
        <div
          className={`${slide <= 2 ? "h-48 w-48" : "h-32 w-32 rounded-[36px]"} flex items-center justify-center mb-8`}
          style={{
            background: slide <= 2 ? "transparent" : "rgba(255,255,255,0.15)",
            boxShadow: slide <= 2 ? "none" : "0 16px 48px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.3)",
          }}
        >
          {s.icon}
        </div>

        {/* Stat pill */}
        {s.stat && (
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full"
            style={{ background: "rgba(255,255,255,0.12)" }}
          >
            <span className="text-[15px] font-extrabold text-white">{s.stat.value}</span>
            <span className="text-[12px] text-white/70">{s.stat.label}</span>
          </div>
        )}
      </div>

      {/* Content panel */}
      <div className="flex-1 flex flex-col px-7 pt-6 pb-6">
        <div>
          {/* Progress dots */}
          <div className="mb-6 flex justify-center gap-2">
            {ONBOARDING_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === slide ? 24 : 8,
                  height: 8,
                  background: i === slide ? s.gradient[1] : PS.gray200,
                }}
                aria-label={`Ir para a apresentação ${i + 1}`}
              />
            ))}
          </div>

          <h2
            className="text-[26px] font-extrabold leading-tight mb-3"
            style={{
              color: PS.gray900,
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            {s.title}
          </h2>
          <p className="text-[15px] leading-relaxed" style={{ color: PS.gray500 }}>
            {s.description}
          </p>
        </div>

        <div className="space-y-4 mt-6">
          <button
            onClick={() => setDontShowAgain(value => !value)}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl py-1 text-[11px] font-semibold"
            style={{ color: PS.gray500 }}
          >
            <span
              className="flex h-5 w-5 items-center justify-center rounded-md border transition-colors"
              style={{
                background: dontShowAgain ? s.gradient[1] : "#FFFFFF",
                borderColor: dontShowAgain ? s.gradient[1] : PS.gray200,
                color: "#FFFFFF",
              }}
            >
              {dontShowAgain && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
            </span>
            Não mostrar esta introdução novamente
          </button>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => slide > 0 ? setSlide(p => p - 1) : finishIntroduction()}
              className="flex-1 h-14 rounded-xl font-semibold text-[15px] border-2 transition-all active:scale-95"
              style={{ borderColor: PS.gray200, color: PS.gray700, background: "#FFFFFF" }}
            >
              {slide > 0 ? "Voltar" : openedFromProfile ? "Fechar" : "Pular"}
            </button>
            <button
              onClick={() => isLast ? finishIntroduction() : setSlide(p => p + 1)}
              className="flex-1 h-14 rounded-xl font-bold text-[15px] text-white transition-all active:scale-95"
              style={{
                background: `linear-gradient(135deg, ${s.gradient[0]}, ${s.gradient[1]})`,
                boxShadow: `0 8px 24px ${s.gradient[1]}66`,
              }}
            >
              {isLast ? "Começar agora" : "Próximo"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoginScreen({ navigate }: NavProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate("permissions"); }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#FFFFFF" }}>
      {/* Header */}
      <div
        className="relative flex flex-col items-center px-6 pt-12 pb-8 overflow-hidden"
        style={{ background: "linear-gradient(160deg, #002952 0%, #003D7A 50%, #0066CC 100%)" }}
      >
        <div className="absolute w-64 h-64 rounded-full opacity-[0.05]" style={{ background: "white", top: "-40px", right: "-40px" }} />
        <div
          className="w-[72px] h-[72px] rounded-[20px] flex items-center justify-center mb-3"
          style={{
            background: "rgba(255,255,255,0.15)",
            boxShadow: "0 12px 40px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.3)",
          }}
        >
          <PawPrint className="h-9 w-9 text-white" />
        </div>
        <h1
          className="text-[26px] font-extrabold text-white"
          style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.02em" }}
        >
          Pet Seguro
        </h1>
        <p className="text-blue-200 text-[13px] mt-1 font-medium">
          Secretaria da Segurança Pública do Tocantins
        </p>
      </div>

      {/* Form */}
      <div className="flex-1 px-6 py-6 space-y-4">
        <div>
          <h2
            className="text-[22px] font-extrabold"
            style={{ color: PS.gray900, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.01em" }}
          >
            Bem-vindo de volta
          </h2>
          <p className="text-[14px] mt-1" style={{ color: PS.gray500 }}>
            Acesse sua conta com e-mail e senha
          </p>
        </div>

        <div className="space-y-4">
          <Input
            label="E-mail"
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            leftIcon={<Mail className="h-4 w-4" />}
          />
          <div className="relative">
            <Input
              label="Senha"
              type={showPass ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              leftIcon={<Lock className="h-4 w-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPass(p => !p)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPass ? <Eye className="h-4 w-4" /> : <Eye className="h-4 w-4 opacity-40" />}
                </button>
              }
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => navigate("forgot-password")}
            className="text-[13px] font-semibold transition-opacity active:opacity-60"
            style={{ color: PS.blue }}
          >
            Esqueci minha senha
          </button>
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full h-14 rounded-xl border font-bold text-[16px] text-white transition-all duration-150 hover:brightness-105 active:scale-[0.98] active:translate-y-px disabled:opacity-70 flex items-center justify-center gap-2"
          style={{
            background: "linear-gradient(135deg, #0052A3, #0066CC)",
            borderColor: "#0052A3",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.20), 0 3px 7px rgba(15,23,42,0.16)",
          }}
        >
          {loading ? (
            <><LoadingSpinner className="text-white/80" /><span>Entrando...</span></>
          ) : "Entrar"}
        </button>

        <div className="flex items-center gap-4">
          <div className="flex-1 h-px" style={{ background: PS.gray200 }} />
          <span className="text-[10px] font-extrabold uppercase tracking-[0.12em]" style={{ color: PS.gray400 }}>outros acessos</span>
          <div className="flex-1 h-px" style={{ background: PS.gray200 }} />
        </div>

        <button
          onClick={() => navigate("new-complaint", { guest: true })}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-xl border text-[16px] font-bold text-white transition-all duration-150 hover:brightness-105 active:scale-[0.98] active:translate-y-px"
          style={{
            background: "linear-gradient(135deg, #B91C1C, #DC2626)",
            borderColor: "#B91C1C",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.20), 0 3px 7px rgba(15,23,42,0.16)",
          }}
        >
          <Siren className="h-5 w-5" />
          Fazer denúncia anônima
        </button>

        <button
          onClick={() => navigate("register")}
          className="w-full h-12 rounded-xl font-semibold text-[13px] border transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          style={{ borderColor: PS.gray200, color: PS.gray700, background: "#FFFFFF" }}
        >
          <UserPlus className="h-4 w-4" />
          Criar nova conta
        </button>
      </div>

      <div className="px-6 pb-6 text-center">
        <p className="text-[12px] leading-relaxed" style={{ color: PS.gray400 }}>
          Ao continuar você concorda com os{" "}
          <span className="font-semibold" style={{ color: PS.blue }}>Termos de Uso</span>
          {" "}e a{" "}
          <span className="font-semibold" style={{ color: PS.blue }}>Política de Privacidade</span>
        </p>
      </div>
    </div>
  );
}

function RegisterScreen({ navigate, goBack }: NavProps) {
  const [step, setStep] = useState(1);
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate("permissions"); }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <BackBar title="Criar Conta" onBack={goBack} />

      <div className="px-6 py-4">
        <div className="flex gap-1 mb-6">
          {[1, 2].map(s => (
            <div key={s} className={`h-1 flex-1 rounded-full ${s <= step ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-foreground">Dados Pessoais</h2>
              <p className="text-sm text-muted-foreground">Passo 1 de 2</p>
            </div>
            <Input label="Nome completo" placeholder="Seu nome" leftIcon={<User className="h-4 w-4" />} />
            <Input label="CPF" placeholder="000.000.000-00" />
            <Input label="Data de nascimento" placeholder="DD/MM/AAAA" leftIcon={<Calendar className="h-4 w-4" />} />
            <Input label="Telefone" placeholder="(63) 9 0000-0000" leftIcon={<Phone className="h-4 w-4" />} />
            <Button className="w-full" size="lg" onClick={() => setStep(2)}>
              Próximo
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-foreground">Acesso e Endereço</h2>
              <p className="text-sm text-muted-foreground">Passo 2 de 2</p>
            </div>
            <Input label="E-mail" type="email" placeholder="seu@email.com" leftIcon={<Mail className="h-4 w-4" />} />
            <Input label="Cidade" placeholder="Palmas" leftIcon={<MapPin className="h-4 w-4" />} />
            <Input label="Senha" type="password" placeholder="Mínimo 8 caracteres" leftIcon={<Lock className="h-4 w-4" />} />
            <Input label="Confirmar senha" type="password" placeholder="Repita a senha" leftIcon={<Lock className="h-4 w-4" />} />

            <div className="flex items-start gap-3 pt-2">
              <Checkbox
                id="terms"
                checked={accepted}
                onCheckedChange={v => setAccepted(Boolean(v))}
              />
              <label htmlFor="terms" className="text-sm text-muted-foreground leading-snug cursor-pointer">
                Aceito os <span className="text-primary font-medium">Termos de Uso</span> e a{" "}
                <span className="text-primary font-medium">Política de Privacidade</span>
              </label>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>
                Voltar
              </Button>
              <Button className="flex-1" loading={loading} disabled={!accepted} onClick={handleSubmit}>
                Criar Conta
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ForgotPasswordScreen({ navigate, goBack }: NavProps) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <BackBar title="Recuperar Senha" onBack={goBack} />

      <div className="flex-1 px-6 py-8">
        {!sent ? (
          <div className="space-y-6">
            <div className="flex flex-col items-center gap-4 py-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Lock className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center">
                <h2 className="text-xl font-bold text-foreground">Esqueceu a senha?</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Informe seu e-mail e enviaremos um link para redefinir sua senha.
                </p>
              </div>
            </div>
            <Input label="E-mail cadastrado" type="email" placeholder="seu@email.com" leftIcon={<Mail className="h-4 w-4" />} />
            <Button className="w-full" size="lg" loading={loading} onClick={handleSend}>
              Enviar link de recuperação
            </Button>
            <button onClick={goBack} className="w-full text-center text-sm text-muted-foreground">
              Lembrei minha senha
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-6 text-center py-12">
            <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-secondary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">E-mail enviado!</h2>
              <p className="text-sm text-muted-foreground mt-2">
                Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
              </p>
            </div>
            <Button className="w-full" size="lg" onClick={() => navigate("login")}>
              Voltar ao Login
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function PermissionsScreen({ navigate }: NavProps) {
  const [location, setLocation] = useState(false);
  const [camera, setCamera] = useState(false);
  const [notifs, setNotifs] = useState(false);

  const permissions = [
    {
      icon: <Navigation className="h-6 w-6 text-primary" />,
      bg: "bg-primary/10",
      title: "Localização",
      description: "Para mostrar pontos de apoio próximos e registrar coordenadas nas denúncias.",
      required: true,
      value: location,
      onChange: setLocation,
    },
    {
      icon: <Camera className="h-6 w-6 text-[#F97316]" />,
      bg: "bg-orange-50",
      title: "Câmera e Galeria",
      description: "Para tirar e anexar fotos nas denúncias e cadastros de animais.",
      required: false,
      value: camera,
      onChange: setCamera,
    },
    {
      icon: <Bell className="h-6 w-6 text-[#00A651]" />,
      bg: "bg-green-50",
      title: "Notificações",
      description: "Para receber atualizações sobre suas denúncias e alertas importantes.",
      required: false,
      value: notifs,
      onChange: setNotifs,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="px-6 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <PawPrint className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">Permissões</h1>
            <p className="text-sm text-muted-foreground">Pet Seguro precisa do seu OK</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-6">
          Para funcionar corretamente, o aplicativo precisa das seguintes permissões:
        </p>

        <div className="space-y-4">
          {permissions.map(p => (
            <div key={p.title} className="flex items-start gap-4 p-4 bg-card border border-border rounded-xl">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${p.bg}`}>
                {p.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-foreground">{p.title}</p>
                  {p.required && <Badge variant="primary" className="text-[10px]">Necessário</Badge>}
                </div>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{p.description}</p>
              </div>
              <Switch checked={p.value} onCheckedChange={p.onChange} className="mt-1" />
            </div>
          ))}
        </div>
      </div>

      <div className="px-6 pb-8 mt-auto space-y-3">
        <Button className="w-full" size="lg" onClick={() => navigate("home")}>
          Continuar
        </Button>
        <button onClick={() => navigate("home")} className="w-full text-center text-sm text-muted-foreground">
          Configurar depois
        </button>
      </div>
    </div>
  );
}

export {
  SplashScreen, OnboardingScreen, LoginScreen, RegisterScreen,
  ForgotPasswordScreen, PermissionsScreen,
};
