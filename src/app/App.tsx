import React, { useState, useEffect, useRef, useCallback } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import carouselImg1 from "@/imports/IMG-20261027-WA0006.jpg";
import carouselImg2 from "@/imports/IMG-20261027-WA0007.jpg";
import carouselImg3 from "@/imports/IMG-20261027-WA0008.jpg";
import carouselImg4 from "@/imports/IMG-20261027-WA0009.jpg";
import carouselEducationImg from "@/imports/Pastor_Belga_com_Guia_Azul_no_Gramado.png";
import carouselPhonesImg from "@/imports/C_o_atento_no_piso_azulejado__1_.png";
import carouselTravelImg from "@/imports/C_o_feliz_na_janela_do_carro.png";
import carouselCozyCatImg from "@/imports/Gato_tigrado_aconchegado_na_manta_floral.png";
import carouselWhiteCatImg from "@/imports/WhatsApp_Image_2026-11-15_at_11.25.58.jpeg";
import carouselCatFriendsImg from "@/imports/WhatsApp_Image_2026-11-15_at_11.25.58__1_.jpeg";
import campaignVaccinationImg from "@/imports/4-_VACINA.png";
import campaignCastrationImg from "@/imports/IMG-20261027-WA0007-1.jpg";
import campaignProtectionImg from "@/imports/maus-tratos.jpg";
import campaignIdentificationImg from "@/imports/animal_segura.jpg";
import petImg13 from "@/imports/image-13.png";  // Romeu — gato preto
import petImg14 from "@/imports/image-14.png";  // Bob — pinscher preto
import vetAmigosImg from "@/imports/image-11.png"; // Clínica VetAmigos
import {
  Home, Map, FileText, User, AlertTriangle, Heart, Search, Bell,
  Phone, MapPin, Calendar, PawPrint, Camera, ChevronRight, ArrowLeft,
  Plus, Settings, Edit2, LogOut, Shield, Info, HelpCircle,
  BookOpen, Star, Share2, Check, X, Clock, Eye, Trash2,
  Users, Building2, Megaphone, CheckCircle, AlertCircle,
  Mail, Lock, SlidersHorizontal, Award, Globe,
  HeartHandshake, PhoneCall, ChevronDown, Filter, Navigation,
  Image, Zap, MessageSquare, BarChart2, Stethoscope, Siren,
  UserPlus, RefreshCw, ChevronLeft, Lightbulb, TrendingUp, Sparkles, BadgeCheck,
  Video, WifiOff, Flame, Activity, Gauge, Send, CheckCircle2,
  ClipboardList, Pill, Droplets, Gavel, ShoppingBag, Pencil, RotateCcw, PartyPopper,
} from "lucide-react";

import { Screen, NavProps, PS, BackBar, SectionHeader, SeeAll, StatusBadge, ListItem, FAB, Row, EmptyCard, Shimmer, ScreenShell, QuickAction } from "./shared";
import { NewComplaintScreen, ComplaintSuccessScreen } from "./screens/ComplaintScreens";
import { AnimalCard, AnimalListScreen, LostAnimalScreen, FoundAnimalScreen, AnimalDetailsScreen, AnimalRecord, MOCK_LOST, MOCK_FOUND } from "./screens/AnimalScreens";
import { EducationScreen, ArticleScreen, EduVideosScreen, EduEventsScreen, EduQuizScreen, EduFavoritesScreen } from "./screens/EducationScreens";
import AddNetworkScreen from "./screens/AddNetworkScreen";
import { CampaignDetailsScreen, CreateCampaignScreen } from "./screens/CampaignFlowScreens";
import { SplashScreen, OnboardingScreen, LoginScreen, RegisterScreen, ForgotPasswordScreen, PermissionsScreen } from "./screens/PreAuthScreens";

import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { SearchInput } from "./components/ui/search-input";
import { Textarea } from "./components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Chip } from "./components/ui/chip";
import { Checkbox } from "./components/ui/checkbox";
import { Switch } from "./components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Progress } from "./components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "./components/ui/alert";
import { EmptyState } from "./components/ui/empty-state";
import { BottomNavigation, BottomNavigationItem } from "./components/ui/bottom-navigation";
import { TopAppBar } from "./components/ui/top-app-bar";
import { Avatar, AvatarFallback } from "./components/ui/avatar";
import { Divider } from "./components/ui/divider";
import { StatusTimeline, TimelineItem } from "./components/ui/status-timeline";
import { LoadingSpinner } from "./components/ui/loading-spinner";

// ─── MAIN TAB SCREENS ────────────────────────────────────────────────────────

// ─── HOME DATA ───────────────────────────────────────────────────────────────

// Linha 1 — 3 ações primárias (Nova Denúncia é a principal)
const HOME_ROW1_ACTIONS = [
  {
    icon: <AlertTriangle className="h-7 w-7 text-white" />,
    label: "Nova\nDenúncia",
    color: "#E53935",
    shadow: "rgba(229,57,53,0.40)",
    screen: "new-complaint" as Screen,
    // Grande sup-dir + pequeno inf-esq
    deco: <>
      <div className="absolute -top-5 -right-5 w-20 h-20 rounded-full" style={{ background: "rgba(255,255,255,0.09)" }} />
      <div className="absolute -bottom-4 -left-4 w-12 h-12 rounded-full" style={{ background: "rgba(0,0,0,0.07)" }} />
    </>,
  },
  {
    icon: <Search className="h-7 w-7 text-white" />,
    label: "Animal\nDesaparecido",
    color: "#EF6C00",
    shadow: "rgba(239,108,0,0.38)",
    screen: "lost-animal" as Screen,
    // Grande sup-esq + pequeno inf-dir
    deco: <>
      <div className="absolute -top-5 -left-5 w-20 h-20 rounded-full" style={{ background: "rgba(255,255,255,0.09)" }} />
      <div className="absolute -bottom-4 -right-4 w-11 h-11 rounded-full" style={{ background: "rgba(0,0,0,0.07)" }} />
    </>,
  },
  {
    icon: <Check className="h-7 w-7 text-white" />,
    label: "Animal\nEncontrado",
    color: "#2E7D32",
    shadow: "rgba(46,125,50,0.38)",
    screen: "found-animal" as Screen,
    // Grande inf-dir + pequeno sup-esq
    deco: <>
      <div className="absolute -bottom-5 -right-5 w-18 h-18 rounded-full" style={{ background: "rgba(255,255,255,0.09)" }} />
      <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full" style={{ background: "rgba(0,0,0,0.07)" }} />
    </>,
  },
];

// Linha 2 — 4 ações secundárias
const HOME_ROW2_ACTIONS = [
  {
    icon: <Stethoscope className="h-6 w-6 text-white" />,
    label: "Rede de\nApoio",
    color: "#00897B",
    shadow: "rgba(0,137,123,0.36)",
    screen: "support-points" as Screen,
    // Grande sup-dir + médio inf-esq
    deco: <>
      <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full" style={{ background: "rgba(255,255,255,0.09)" }} />
      <div className="absolute -bottom-3 -left-3 w-12 h-12 rounded-full" style={{ background: "rgba(0,0,0,0.07)" }} />
    </>,
  },
  {
    icon: <Megaphone className="h-6 w-6 text-white" />,
    label: "Campanhas",
    color: "#2D5CC4",
    shadow: "rgba(45,92,196,0.36)",
    screen: "campaigns" as Screen,
    // Grande inf-esq + pequeno sup-dir
    deco: <>
      <div className="absolute -bottom-5 -left-5 w-16 h-16 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }} />
      <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full" style={{ background: "rgba(0,0,0,0.07)" }} />
    </>,
  },
  {
    icon: <BookOpen className="h-6 w-6 text-white" />,
    label: "Educação",
    color: "#5C51BC",
    shadow: "rgba(92,81,188,0.36)",
    screen: "education" as Screen,
    // Grande sup-esq + médio inf-dir
    deco: <>
      <div className="absolute -top-5 -left-4 w-16 h-16 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }} />
      <div className="absolute -bottom-4 -right-4 w-13 h-13 rounded-full" style={{ background: "rgba(0,0,0,0.07)" }} />
    </>,
  },
  {
    icon: <Phone className="h-6 w-6 text-white" />,
    label: "Telefones\nÚteis",
    color: "#9C2A3E",
    shadow: "rgba(156,42,62,0.36)",
    screen: "useful-phones" as Screen,
    // Médio sup-dir + grande inf-esq
    deco: <>
      <div className="absolute -top-3 -right-5 w-14 h-14 rounded-full" style={{ background: "rgba(255,255,255,0.09)" }} />
      <div className="absolute -bottom-5 -left-5 w-18 h-18 rounded-full" style={{ background: "rgba(0,0,0,0.07)" }} />
    </>,
  },
];

const HOME_CAMPAIGNS = [
  {
    title: "Vacinação Antirrábica",
    date: "22 de junho",
    day: "22",
    month: "JUN",
    location: "Palmas — todos os bairros",
    category: "Saúde",
    status: "Em andamento",
    image: campaignVaccinationImg,
    iconBg: "#DCFCE7", iconColor: "#15803D",
    icon: <Shield className="h-5 w-5" />,
    screen: "campaigns" as Screen,
  },
  {
    title: "Campanha de Castração",
    date: "Durante julho",
    day: "01",
    month: "JUL",
    location: "Centro Veterinário Municipal",
    category: "Saúde",
    status: "Inscrições abertas",
    image: campaignCastrationImg,
    iconBg: "#F3E8FF", iconColor: "#7C3AED",
    icon: <Stethoscope className="h-5 w-5" />,
    screen: "campaigns" as Screen,
  },
  {
    title: "Combate aos Maus-Tratos",
    date: "14 de julho",
    day: "14",
    month: "JUL",
    location: "Praça dos Girassóis",
    category: "Proteção",
    status: "Programada",
    image: campaignProtectionImg,
    iconBg: "#FEE2E2", iconColor: "#DC2626",
    icon: <Shield className="h-5 w-5" />,
    screen: "campaigns" as Screen,
  },
  {
    title: "Identificação Animal Segura",
    date: "20 de julho",
    day: "20",
    month: "JUL",
    location: "Parque Cesamar, Palmas",
    category: "Cidadania",
    status: "Em breve",
    image: campaignIdentificationImg,
    iconBg: "#FEF3C7", iconColor: "#D97706",
    icon: <BadgeCheck className="h-5 w-5" />,
    screen: "campaigns" as Screen,
  },
];

const PINNED_ANIMALS_KEY = "pet-seguro-pinned-animals";
const HOME_RECENT_ANIMALS: AnimalRecord[] = [...MOCK_LOST, ...MOCK_FOUND];

function readHomePinnedAnimalIds() {
  if (typeof window === "undefined") return new Set<string>();
  try {
    return new Set<string>(JSON.parse(window.localStorage.getItem(PINNED_ANIMALS_KEY) ?? "[]"));
  } catch {
    return new Set<string>();
  }
}

function homeAnimalRegistrationTime(animal: AnimalRecord) {
  const [day, month, year] = animal.date.split("/").map(Number);
  return new Date(year || 0, (month || 1) - 1, day || 1).getTime();
}

const HOME_TIPS = [
  { icon: "🏠", text: "Guarda responsável" },
  { icon: "🚫", text: "Identificar maus-tratos" },
  { icon: "📋", text: "Como denunciar" },
  { icon: "❤️", text: "Adoção responsável" },
];

// ─── HOME SCREEN ─────────────────────────────────────────────────────────────

// ─── HOME CAROUSEL ───────────────────────────────────────────────────────────

const CAROUSEL_SLIDES = [
  {
    img: carouselImg1,
    alt: "Dois cães da raça Pug sentados juntos em uma cadeira azul",
    title: "🐾 Como podemos ajudar seu pet hoje?",
    body: "Encontre serviços, registre ocorrências e ajude a proteger os animais do Tocantins.",
    cta: "Explorar serviços",
    screen: "support-points" as Screen,
  },
  {
    img: carouselWhiteCatImg,
    alt: "Gato branco de olhos azuis descansando em uma área externa",
    title: "Encontrou um animal sozinho?",
    body: "Registre as informações e ajude a localizar o tutor com segurança.",
    cta: "Registrar encontrado",
    screen: "found-animal" as Screen,
  },
  {
    img: carouselEducationImg,
    alt: "Pastor-belga usando guia azul enquanto descansa no gramado",
    title: "Cuidado também se aprende.",
    body: "Veja orientações sobre passeios seguros, saúde, bem-estar e proteção animal.",
    cta: "Acessar Educação",
    screen: "education" as Screen,
  },
  {
    img: carouselImg2,
    alt: "Dois gatos, um preto e um tigrado, sobre um fundo azul",
    title: "Cada denúncia pode salvar uma vida.",
    body: "Denuncie maus-tratos, abandono ou situações de risco com rapidez, segurança e sigilo.",
    cta: "Fazer denúncia",
    screen: "new-complaint" as Screen,
  },
  {
    img: carouselTravelImg,
    alt: "Cão feliz usando uma bandana enquanto observa a paisagem pela janela do carro",
    title: "Vai sair com seu pet?",
    body: "Consulte no mapa os pontos de apoio e serviços próximos durante o trajeto.",
    cta: "Abrir mapa",
    screen: "map" as Screen,
  },
  {
    img: carouselCozyCatImg,
    alt: "Gato tigrado aconchegado sobre uma manta floral",
    title: "Os cuidados do seu pet sempre à mão.",
    body: "Mantenha identificação, saúde e informações importantes organizadas em um só lugar.",
    cta: "Acessar Meus Pets",
    screen: "my-pets" as Screen,
  },
  {
    img: carouselImg3,
    alt: "Cão pequeno caramelo descansando em uma poltrona",
    title: "Seu melhor amigo merece voltar para casa.",
    body: "Cadastre animais desaparecidos ou ajude a identificar animais encontrados pela comunidade.",
    cta: "Localizar animal",
    screen: "animal-list" as Screen,
  },
  {
    img: carouselCatFriendsImg,
    alt: "Dois gatos juntos sobre um sofá",
    title: "Acompanhe ações que fazem diferença.",
    body: "Veja campanhas de saúde, cidadania e proteção animal em todo o Tocantins.",
    cta: "Ver campanhas",
    screen: "campaigns" as Screen,
  },
  {
    img: carouselPhonesImg,
    alt: "Cão atento deitado sobre um piso azulejado",
    imagePosition: "72% 55%",
    imageScale: 1.3,
    title: "Precisa de ajuda? Saiba para quem ligar.",
    body: "Encontre contatos de emergência, proteção animal e serviços públicos do Tocantins.",
    cta: "Ver telefones úteis",
    screen: "useful-phones" as Screen,
  },
  {
    img: carouselImg4,
    alt: "Filhote de Yorkshire sentado sobre uma manta azul",
    title: "Juntos protegemos quem não pode pedir ajuda.",
    body: "Conectando cidadãos, instituições e órgãos públicos para fortalecer a proteção animal.",
    cta: "Saiba mais",
    screen: "about" as Screen,
  },
];

// ─── PAW TEXTURE ─────────────────────────────────────────────────────────────
// Textura institucional Pet Seguro — pegadas minimalistas como elemento de apoio.
// Opacidade máxima 5%. Posicionadas em cantos/bordas, nunca sobre conteúdo.

// Textura de fundo — pegadas quase invisíveis, somente na Home.
// Opacidade 2–3% para quebrar o branco sem chamar atenção.
function HomePawTexture({
  dense = false,
  zIndex = 0,
}: {
  dense?: boolean;
  zIndex?: number;
} = {}) {
  // Patas estilo outline inspirado na imagem de referência:
  // traço fino, formas arredondadas, sem preenchimento sólido.
  // 55 patas em escala menor (0.7–1.4×), opacidade 4–8%.

  const paws: Array<{ x: number; y: number; s: number; r: number; o: number }> = [
    // ── Topo ──────────────────────────────────────────────────
    { x:  14, y:  18, s: 1.2, r: -15, o: .068 },
    { x:  48, y:  10, s: 0.9, r:  22, o: .052 },
    { x:  90, y:  26, s: 1.0, r:  -8, o: .058 },
    { x: 140, y:  14, s: 0.8, r:  18, o: .044 },
    { x: 188, y:  30, s: 1.1, r: -12, o: .060 },
    { x: 238, y:  12, s: 0.9, r:  28, o: .048 },
    { x: 282, y:  28, s: 1.0, r: -20, o: .055 },
    { x: 330, y:  16, s: 1.2, r:  10, o: .065 },
    { x: 372, y:  32, s: 0.8, r: -25, o: .048 },

    // ── Faixa 80–160 ──────────────────────────────────────────
    { x:  22, y:  90, s: 1.0, r:  14, o: .055 },
    { x:  72, y: 108, s: 0.8, r: -28, o: .044 },
    { x: 125, y:  85, s: 1.1, r:   6, o: .060 },
    { x: 175, y: 112, s: 0.9, r:  20, o: .050 },
    { x: 225, y:  88, s: 1.2, r: -14, o: .062 },
    { x: 272, y: 106, s: 0.8, r:  24, o: .045 },
    { x: 318, y:  90, s: 1.0, r:  -8, o: .056 },
    { x: 365, y: 110, s: 1.1, r:  16, o: .060 },

    // ── Faixa 175–265 ─────────────────────────────────────────
    { x:  16, y: 185, s: 1.1, r:  -6, o: .058 },
    { x:  62, y: 208, s: 0.9, r:  22, o: .048 },
    { x: 112, y: 180, s: 1.2, r: -18, o: .064 },
    { x: 160, y: 212, s: 0.8, r:   8, o: .044 },
    { x: 210, y: 185, s: 1.0, r:  30, o: .055 },
    { x: 258, y: 215, s: 1.1, r: -10, o: .060 },
    { x: 305, y: 188, s: 0.9, r:  16, o: .050 },
    { x: 355, y: 210, s: 1.0, r: -22, o: .056 },

    // ── Faixa 300–390 ─────────────────────────────────────────
    { x:  28, y: 312, s: 0.9, r:  10, o: .050 },
    { x:  78, y: 338, s: 1.1, r: -20, o: .062 },
    { x: 132, y: 305, s: 0.8, r:  25, o: .044 },
    { x: 185, y: 340, s: 1.0, r:  -5, o: .056 },
    { x: 238, y: 312, s: 1.2, r:  18, o: .065 },
    { x: 285, y: 342, s: 0.9, r: -14, o: .050 },
    { x: 335, y: 318, s: 1.0, r:  22, o: .058 },
    { x: 375, y: 345, s: 0.8, r:  -8, o: .046 },

    // ── Faixa 430–520 ─────────────────────────────────────────
    { x:  14, y: 445, s: 1.1, r: -16, o: .058 },
    { x:  65, y: 468, s: 0.8, r:  28, o: .044 },
    { x: 118, y: 440, s: 1.2, r:  -6, o: .064 },
    { x: 168, y: 472, s: 0.9, r:  14, o: .050 },
    { x: 220, y: 445, s: 1.0, r: -22, o: .056 },
    { x: 270, y: 470, s: 1.1, r:  10, o: .062 },
    { x: 318, y: 444, s: 0.8, r:  20, o: .046 },
    { x: 365, y: 468, s: 1.0, r: -12, o: .055 },

    // ── Faixa 565–650 ─────────────────────────────────────────
    { x:  22, y: 578, s: 1.0, r:   8, o: .055 },
    { x:  72, y: 602, s: 0.9, r: -24, o: .048 },
    { x: 125, y: 572, s: 1.1, r:  20, o: .060 },
    { x: 178, y: 606, s: 0.8, r:  -8, o: .044 },
    { x: 228, y: 578, s: 1.2, r:  15, o: .065 },
    { x: 278, y: 608, s: 1.0, r: -18, o: .055 },
    { x: 325, y: 580, s: 0.9, r:  26, o: .048 },
    { x: 372, y: 610, s: 1.1, r:  -6, o: .060 },

    // ── Faixa 700–800 ─────────────────────────────────────────
    { x:  16, y: 715, s: 1.2, r: -10, o: .065 },
    { x:  65, y: 745, s: 0.9, r:  22, o: .050 },
    { x: 118, y: 722, s: 1.0, r: -18, o: .058 },
    { x: 170, y: 752, s: 1.1, r:  12, o: .062 },
    { x: 225, y: 718, s: 0.8, r:  -8, o: .046 },
    { x: 275, y: 748, s: 1.0, r:  24, o: .056 },
    { x: 325, y: 724, s: 1.2, r: -20, o: .064 },
    { x: 372, y: 750, s: 0.9, r:  14, o: .050 },
  ];

  const densePaws: typeof paws = [];
  let seed = 24731;
  let attempts = 0;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  while (densePaws.length < 130 && attempts < 12000) {
    attempts += 1;
    const candidate = {
      x: 14 + random() * 362,
      y: 14 + random() * 772,
      s: 0.62 + random() * 0.34,
      r: -35 + random() * 70,
      o: 0.11 + random() * 0.025,
    };

    const hasOverlap = densePaws.some(paw => {
      const minimumDistance = 17 + (candidate.s + paw.s) * 8;
      return Math.hypot(candidate.x - paw.x, candidate.y - paw.y) < minimumDistance;
    });

    if (!hasOverlap) densePaws.push(candidate);
  }

  // A versão padrão reutiliza uma amostra da mesma distribuição validada.
  // Assim, nenhuma textura do app cria patas sobrepostas.
  const standardPaws = densePaws.filter((_, index) => index % 2 === 0);
  const visiblePaws = dense ? densePaws : standardPaws;
  const patternId = dense ? "paw-pattern-dense" : "paw-pattern-standard";

  return (
    <div
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex }}
    >
      <svg
        width="100%" height="100%"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      >
        <defs>
          {/* Path exato do ícone PawPrint do Lucide React — mesmo usado na aba Meus Pets */}
          <symbol id="paw" viewBox="0 0 24 24" overflow="visible">
            <circle cx="11" cy="4" r="2" fill="none" stroke="#0066CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="18" cy="8" r="2" fill="none" stroke="#0066CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="20" cy="16" r="2" fill="none" stroke="#0066CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"
              fill="none" stroke="#0066CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
            />
          </symbol>

          <pattern id={patternId} width="390" height="800" patternUnits="userSpaceOnUse">
            {visiblePaws.map((p, i) => (
              <use
                key={i}
                href="#paw"
                width={24 * p.s}
                height={24 * p.s}
                x={p.x - 12 * p.s}
                y={p.y - 12 * p.s}
                transform={`rotate(${p.r},${p.x},${p.y})`}
                opacity={p.o}
              />
            ))}
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

function HomeCarousel({ navigate }: { navigate: (s: Screen) => void }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const touchStartX = useRef(0);
  const touchDeltaX = useRef(0);
  const total = CAROUSEL_SLIDES.length;

  const goTo = useCallback((idx: number) => {
    setActive(((idx % total) + total) % total);
  }, [total]);

  // Auto-advance a cada 6 s, pausar quando o usuário interagir
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => goTo(active + 1), 6000);
    return () => clearTimeout(id);
  }, [active, paused, goTo]);

  // Touch handlers para swipe
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
    setPaused(true);
    setDragging(true);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };
  const onTouchEnd = () => {
    const delta = touchDeltaX.current;
    if (Math.abs(delta) > 40) goTo(active + (delta < 0 ? 1 : -1));
    setDragging(false);
    // Retomar auto-play após 3 s de inatividade
    setTimeout(() => setPaused(false), 3000);
  };

  const slide = CAROUSEL_SLIDES[active];

  return (
    <div className="relative px-4 mb-5">
      <div
        className="relative z-[1] overflow-hidden rounded-xl"
        style={{ height: 200, boxShadow: "0 4px 20px rgba(0,0,0,0.14)" }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Slides — posicionados absolutamente, apenas o ativo é visível via opacity */}
        {CAROUSEL_SLIDES.map((s, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-500"
            style={{ opacity: i === active ? 1 : 0, zIndex: i === active ? 1 : 0 }}
          >
            {/* Foto */}
            <ImageWithFallback
              src={s.img}
              alt={s.alt}
              className="w-full h-full object-cover"
              style={{
                display: "block",
                objectPosition: "imagePosition" in s ? s.imagePosition : "center",
                transform: "imageScale" in s ? `scale(${s.imageScale})` : "scale(1)",
                transformOrigin: "imagePosition" in s ? s.imagePosition : "center",
              }}
            />

            {/* Overlay gradiente — legibilidade do texto, não esconde o animal */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.08) 100%)",
              }}
            />
          </div>
        ))}

        {/* Conteúdo textual — sobre todos os slides */}
        <div
          className="absolute inset-x-0 bottom-0 z-10 px-4 pb-3.5"
          style={{ pointerEvents: "none" }}
        >
          <h2
            className="text-white font-extrabold leading-snug mb-1"
            style={{
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: 14,
              letterSpacing: "-0.01em",
              textShadow: "0 1px 4px rgba(0,0,0,0.5)",
            }}
          >
            {slide.title}
          </h2>
          <p
            className="text-white/80 leading-snug mb-3"
            style={{ fontSize: 11, textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}
          >
            {slide.body}
          </p>

          {/* Botão de ação */}
          <div style={{ pointerEvents: "auto" }}>
            <button
              onClick={() => navigate(slide.screen)}
              className="flex items-center gap-1.5 h-8 px-4 rounded-full text-[12px] font-bold transition-all active:scale-95"
              style={{
                background: "rgba(255,255,255,0.95)",
                color: "#0066CC",
                boxShadow: "0 2px 8px rgba(0,0,0,0.20)",
              }}
            >
              {slide.cta}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Indicadores */}
      <div className="relative z-[1] flex justify-center gap-1.5 mt-2.5">
        {CAROUSEL_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => { goTo(i); setPaused(true); setTimeout(() => setPaused(false), 3000); }}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === active ? 20 : 6,
              height: 6,
              background: i === active ? "#0066CC" : "#CBD5E1",
            }}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function HomeScreen({ navigate }: NavProps) {
  const [pinnedAnimalIds] = useState(() => readHomePinnedAnimalIds());
  const recentAnimals = [...HOME_RECENT_ANIMALS].sort((a, b) => {
    const pinDifference = Number(pinnedAnimalIds.has(b.id)) - Number(pinnedAnimalIds.has(a.id));
    return pinDifference || homeAnimalRegistrationTime(b) - homeAnimalRegistrationTime(a);
  });
  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Bom dia";
    if (h < 18) return "Boa tarde";
    return "Boa noite";
  })();

  return (
    <div className="min-h-screen" style={{ background: "#F0F4F8", position: "relative" }}>
      <HomePawTexture dense zIndex={1} />

      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <div className="relative px-5 pt-12 pb-6">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(150deg, #002952 0%, #003D7A 40%, #0066CC 100%)", zIndex: 0 }}
        />
        {/* Decorative circles — rgba puro, sem background: "white" */}
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none" style={{ background: "rgba(255,255,255,0.06)", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-28 h-28 rounded-full pointer-events-none" style={{ background: "rgba(255,255,255,0.04)", transform: "translate(-30%, 30%)" }} />

        {/* Top row */}
        <div className="relative z-[2] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-0.5">
              <p className="text-blue-300 text-sm font-medium">{greeting},</p>
              <span className="text-base">👋</span>
            </div>
            <h2 className="text-white text-2xl font-bold tracking-tight leading-none">Isaac</h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("notifications")}
              className="relative w-10 h-10 rounded-full flex items-center justify-center transition-all active:scale-90"
              style={{ background: "rgba(255,255,255,0.12)" }}
            >
              <Bell className="h-5 w-5 text-white" />
              <span
                className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full border-2"
                style={{ background: "#F97316", borderColor: "#003D7A" }}
              />
            </button>

            <button onClick={() => navigate("profile")} className="transition-all active:scale-90">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white border-2"
                style={{ background: "rgba(255,255,255,0.2)", borderColor: "rgba(255,255,255,0.4)" }}
              >
                IS
              </div>
            </button>
          </div>
        </div>

      </div>

      {/* ── CONTEÚDO — fluxo normal sem overflow aninhado ──────────── */}
      <div className="pt-5" style={{ position: "relative", zIndex: 2 }}>

        {/* ── CAROUSEL INSTITUCIONAL ── */}
        <HomeCarousel navigate={navigate} />

        {/* ── QUICK ACTIONS ────────── */}
        <div className="px-4 mb-6">

          {/* Cabeçalho da seção */}
          <div className="flex items-center justify-between mb-4">
            <h3
              className="text-[15px] font-bold tracking-tight"
              style={{ color: "#0F172A", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
            >
              Ações Rápidas
            </h3>
          </div>

          {/* ── LINHA 1: 3 ações primárias ────────────────── */}
          <div className="flex gap-3 mb-4">
            {HOME_ROW1_ACTIONS.map(a => (
              <button
                key={a.screen}
                onClick={() => navigate(a.screen)}
                className="flex-1 flex flex-col items-center gap-2 group"
              >
                <div
                  className="w-full h-[62px] rounded-xl relative overflow-hidden flex items-center justify-center transition-all duration-150 group-active:scale-[0.92] group-active:opacity-85"
                  style={{ background: a.color, boxShadow: "0 2px 6px rgba(0,0,0,0.18)" }}
                >
                  {a.deco}
                  <span className="relative z-10">{a.icon}</span>
                </div>
                <span
                  className="text-center leading-tight whitespace-pre-line"
                  style={{ fontSize: 11, fontWeight: 600, color: "#374151", maxWidth: 76 }}
                >
                  {a.label}
                </span>
              </button>
            ))}
          </div>

          {/* Separador sutil entre linhas */}
          <div className="h-px mb-4 mx-1" style={{ background: "#EEF1F5" }} />

          {/* ── LINHA 2: 4 ações secundárias ──────────────── */}
          <div className="grid grid-cols-4 gap-x-2">
            {HOME_ROW2_ACTIONS.map(a => (
              <button
                key={a.screen}
                onClick={() => navigate(a.screen)}
                className="flex flex-col items-center gap-2 group"
              >
                <div
                  className="w-[60px] h-[60px] rounded-xl relative overflow-hidden flex items-center justify-center transition-all duration-150 group-active:scale-90 group-active:opacity-80"
                  style={{ background: a.color, boxShadow: "0 2px 6px rgba(0,0,0,0.18)" }}
                >
                  {a.deco}
                  <span className="relative z-10">{a.icon}</span>
                </div>
                <span
                  className="text-[11px] font-semibold text-center leading-tight whitespace-pre-line"
                  style={{ color: "#374151", maxWidth: 68 }}
                >
                  {a.label}
                </span>
              </button>
            ))}
          </div>
        </div>


        {/* ── ANIMAIS PRÓXIMOS DE VOCÊ ─ mini mapa + stat ── */}
        <div className="px-4 mb-5">
          <div className="flex items-center justify-between mb-3">
            <h3
              className="text-[15px] font-bold tracking-tight"
              style={{ color: "#0F172A", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
            >
              Animais próximos de você
            </h3>
          </div>

          <div
            className="overflow-hidden rounded-xl p-2"
            style={{ border: "1px solid #E2E8F0", boxShadow: "0 3px 14px rgba(15,23,42,0.08)", background: "#FFFFFF" }}
          >
            {/* ── Mini mapa ─────────────────────── */}
            <div
              className="relative overflow-hidden rounded-lg"
              style={{ width: "100%", height: 132 }}
              onClick={() => navigate("map")}
            >
              {/* Base do mapa — mesmo estilo do MapScreen */}
              <div className="absolute inset-0" style={{
                background: "linear-gradient(170deg,#E8EEF5 0%,#EDF1F7 100%)",
              }} />

              {/* Lago */}
              <div className="absolute" style={{
                right: 0, top: 0, width: "28%", height: "60%",
                background: "#90CAF9", borderBottomLeftRadius: "60% 80%", opacity: 0.7,
              }} />

              {/* Grade de ruas — SVG */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                {[20,35,50,65,80].map(x => (
                  <line key={`v${x}`} x1={`${x}%`} y1="0%" x2={`${x}%`} y2="100%"
                    stroke="white" strokeWidth={x === 35 || x === 65 ? 2.5 : 1.2} />
                ))}
                {[20,38,55,72,88].map(y => (
                  <line key={`h${y}`} x1="0%" y1={`${y}%`} x2="100%" y2={`${y}%`}
                    stroke="white" strokeWidth={y === 38 || y === 72 ? 2.5 : 1.2} />
                ))}
              </svg>

              {/* Marcadores — animais perdidos (laranja) e encontrados (verde) */}
              {[
                { left: "18%", top: "28%", color: "#F97316", emoji: "🐾" },
                { left: "48%", top: "18%", color: "#F97316", emoji: "🐾" },
                { left: "32%", top: "60%", color: "#00A651", emoji: "🐾" },
                { left: "62%", top: "52%", color: "#0066CC", emoji: "♥" },
                { left: "72%", top: "28%", color: "#F97316", emoji: "🐾" },
              ].map((m, i) => (
                <div
                  key={i}
                  className="absolute flex flex-col items-center"
                  style={{ left: m.left, top: m.top, transform: "translate(-50%,-100%)" }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] border-2 border-white shadow-md"
                    style={{ background: m.color }}
                  >
                    <PawPrint className="h-3.5 w-3.5 text-white" />
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full -mt-0.5" style={{ background: m.color }} />
                </div>
              ))}

              {/* Label de localização */}
              <div
                className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                style={{ background: "rgba(255,255,255,0.88)", color: "#374151" }}
              >
                Palmas, TO
              </div>
            </div>

            {/* ── Painel lateral ────────────────── */}
            <div className="px-1 pt-3 pb-1">
              <div
                className="flex items-center justify-center gap-1.5 whitespace-nowrap"
                style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
              >
                <span className="text-[18px] font-extrabold leading-none" style={{ color: "#F97316" }}>13</span>
                <span className="text-[12px] font-bold" style={{ color: "#0F172A" }}>
                  animais desaparecidos perto de você
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── RECENT ANIMALS ─────────── */}
        <div className="mb-5">
          <div className="px-4 flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-gray-900">Animais Recentes</h3>
            <button
              onClick={() => navigate("animal-list")}
              className="flex items-center gap-1 text-xs font-semibold"
              style={{ color: "#0066CC" }}
            >
              Ver todos <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            className="flex gap-2.5 overflow-x-auto pb-3 px-4"
            style={{ scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
          >
            {recentAnimals.map(a => (
              <button
                key={a.id}
                onClick={() => navigate("animal-details", { animal: a })}
                className="shrink-0 w-40 rounded-xl overflow-hidden text-left transition-all active:scale-[0.97]"
                style={{
                  background: "#FFFFFF",
                  boxShadow: "0 3px 14px rgba(15,23,42,0.08)",
                  border: pinnedAnimalIds.has(a.id) ? "1px solid #FCA5A5" : "1px solid #E2E8F0",
                }}
              >
                {/* Foto interna com respiro, mantendo visíveis as bordas do card */}
                <div className="p-2 pb-0">
                  <div className="overflow-hidden rounded-lg">
                    <div className="aspect-square relative overflow-hidden" style={{ background: a.bg }}>
                      {pinnedAnimalIds.has(a.id) && (
                        <span className="absolute right-2 top-2 z-[2] flex h-7 w-7 items-center justify-center rounded-lg bg-white/90 text-[#DC2626] shadow-sm">
                          <Pin className="h-3.5 w-3.5" fill="#FEE2E2" />
                        </span>
                      )}
                      {a.photo ? (
                        <ImageWithFallback
                          src={a.photo}
                          alt={a.name ?? a.species}
                          className="w-full h-full object-cover object-center"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-5xl">
                          <span role="img">{a.emoji}</span>
                        </div>
                      )}
                    </div>

                    {/* Status abaixo da foto */}
                    <div
                      className="h-5 flex items-center justify-center"
                      style={{
                        background: a.type === "lost"
                          ? "#F97316"
                          : "#00A651",
                      }}
                    >
                      <span className="text-white text-[9px] font-bold tracking-wider uppercase">
                        {a.type === "lost" ? "Desaparecido" : "Encontrado"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Informações essenciais — sem raça */}
                <div className="px-3 pt-2.5 pb-3" style={{ background: "#FFFFFF" }}>
                  <p className="font-bold text-gray-900 text-[14px] leading-tight mb-2">{a.name ?? "Sem identificação"}</p>
                  <div className="flex items-center gap-1 mb-1.5">
                    <MapPin className="h-3 w-3 text-gray-400 shrink-0" />
                    <span className="text-[11px] text-gray-500 truncate">{a.neighborhood}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3 text-gray-400 shrink-0" />
                    <span className="text-[11px] text-gray-400">{a.timeAgo}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── CAMPANHAS E ALERTAS — compacto, após Animais Recentes ── */}
        <div className="mb-5">
          <div className="px-4 flex items-center justify-between mb-3">
            <h3
              className="text-[15px] font-bold tracking-tight"
              style={{ color: "#0F172A", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
            >
              Campanhas e Alertas
            </h3>
            <button
              onClick={() => navigate("campaigns")}
              className="flex items-center gap-0.5 text-[12px] font-semibold transition-opacity active:opacity-60"
              style={{ color: "#0066CC" }}
            >
              Ver todas <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex gap-3 overflow-x-auto px-4 pb-3 scrollbar-none">
            {HOME_CAMPAIGNS.map(c => (
              <button
                key={c.title}
                onClick={() => navigate(c.screen)}
                className="shrink-0 w-[218px] rounded-xl overflow-hidden text-left transition-all active:scale-[0.97]"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #DCE5EF",
                  boxShadow: "0 5px 18px rgba(15,35,66,0.09)",
                }}
              >
                <div className="relative h-[116px] overflow-hidden" style={{ background: c.iconBg }}>
                  <ImageWithFallback
                    src={c.image}
                    alt={`Imagem da campanha ${c.title}`}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, rgba(8,22,45,0.02) 35%, rgba(8,22,45,0.72) 100%)" }}
                  />
                  <span
                    className="absolute top-2.5 left-2.5 px-2 py-1 rounded-full text-[8px] font-extrabold text-white uppercase tracking-wide"
                    style={{ background: "rgba(8,22,45,0.68)", backdropFilter: "blur(6px)" }}
                  >
                    {c.category}
                  </span>
                  <div
                    className="absolute right-2.5 bottom-2.5 w-11 h-11 rounded-xl flex flex-col items-center justify-center bg-white"
                    style={{ color: c.iconColor, boxShadow: "0 4px 12px rgba(0,0,0,0.20)" }}
                  >
                    <span className="text-[16px] font-extrabold leading-none">{c.day}</span>
                    <span className="text-[8px] font-extrabold tracking-wider mt-0.5">{c.month}</span>
                  </div>
                </div>

                <div className="p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className="font-extrabold leading-snug min-h-[34px]"
                      style={{
                        color: "#172033",
                        fontSize: 13,
                        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
                      }}
                    >
                      {c.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 mt-2">
                    <MapPin className="h-3 w-3 shrink-0" style={{ color: c.iconColor }} />
                    <span className="text-[10px] font-medium truncate" style={{ color: "#64748B" }}>{c.location}</span>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-2.5" style={{ borderTop: "1px solid #EDF1F5" }}>
                    <span className="text-[9px] font-extrabold" style={{ color: c.iconColor }}>
                      {c.status}
                    </span>
                    <span className="flex items-center gap-0.5 text-[9px] font-bold" style={{ color: "#2D5CC4" }}>
                      Detalhes <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── TIPS CARD ────────────── */}
        <div className="px-4 mb-5">
          <div
            className="rounded-xl p-5 relative overflow-hidden"
            style={{ background: "linear-gradient(140deg, #002952 0%, #003D7A 50%, #0052A3 100%)" }}
          >
            {/* Decoration */}
            <div
              className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-[0.08]"
              style={{ background: "white", transform: "translate(30%, -30%)" }}
            />
            <div
              className="absolute bottom-0 left-1/2 w-20 h-20 rounded-full opacity-[0.06]"
              style={{ background: "white", transform: "translate(-50%, 40%)" }}
            />

            <div className="relative">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(255,221,51,0.2)" }}
                  >
                    <Lightbulb className="h-4 w-4 text-yellow-300" />
                  </div>
                  <span className="font-bold text-white text-sm">Dica da Semana</span>
                </div>
                <button
                  onClick={() => navigate("education")}
                  className="flex items-center gap-1 text-[11px] font-semibold"
                  style={{ color: "rgba(255,255,255,0.6)" }}
                >
                  Ver mais <ChevronRight className="h-3 w-3" />
                </button>
              </div>

              {/* Tip highlight */}
              <div
                className="rounded-xl p-3 mb-4"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <p className="text-sm text-blue-100 leading-relaxed">
                  Animais domésticos devem ter <span className="font-semibold text-white">microchip e vacinação em dia</span>. Isso facilita a identificação em caso de desaparecimento e protege contra doenças.
                </p>
              </div>

              {/* Tip chips */}
              <div className="flex flex-wrap gap-2">
                {HOME_TIPS.map(t => (
                  <button
                    key={t.text}
                    onClick={() => navigate("education")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium text-white transition-all active:scale-95"
                    style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.18)" }}
                  >
                    <span>{t.icon}</span>
                    {t.text}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── INSTITUTIONAL FOOTER ─── */}
        <div className="px-4 pb-4 pt-2">
          {/* Separator */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px" style={{ background: "#E2E8F0" }} />
            <PawPrint className="h-4 w-4" style={{ color: "#CBD5E1" }} />
            <div className="flex-1 h-px" style={{ background: "#E2E8F0" }} />
          </div>

          {/* Identity block */}
          <div className="flex flex-col items-center text-center gap-3">
            {/* Logo + badge row */}
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #003D7A, #0066CC)" }}
              >
                <PawPrint className="h-5 w-5 text-white" />
              </div>
              <div className="text-left">
                <p
                  className="text-[15px] font-extrabold leading-none"
                  style={{ color: "#0F172A", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                >
                  Pet Seguro
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <BadgeCheck className="h-3 w-3" style={{ color: "#0066CC" }} />
                  <span className="text-[11px] font-bold" style={{ color: "#0066CC" }}>
                    SSP/TO Oficial
                  </span>
                </div>
              </div>
            </div>

            {/* Tagline */}
            <p
              className="text-[13px] leading-relaxed max-w-[260px]"
              style={{ color: "#64748B" }}
            >
              Proteção animal e participação cidadã. Juntos pelo bem-estar dos animais do Tocantins.
            </p>

            {/* CTA link */}
            <button
              onClick={() => navigate("about")}
              className="flex items-center gap-1 transition-opacity active:opacity-50"
              style={{ color: "#0066CC" }}
            >
              <span className="text-[13px] font-semibold">Saiba mais</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>

            {/* Gov caption */}
            <p className="text-[11px] mt-1" style={{ color: "#94A3B8" }}>
              © 2026 Governo do Estado do Tocantins
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAP DATA ────────────────────────────────────────────────────────────────

type MarkerType = "complaint" | "lost" | "found" | "clinic" | "hospital" | "ngo" | "shelter" | "feeding" | "vaccination" | "castration" | "event";

interface MapMarker {
  id: string;
  type: MarkerType;
  title: string;
  address: string;
  distance: string;
  date?: string;
  status?: string;
  x: string;
  y: string;
  urgent?: boolean;
  emoji: string;
  bg: string;
}

const LAYER_CONFIG: Record<MarkerType, { label: string; color: string; icon: React.ReactNode; group: string }> = {
  complaint:   { label: "Denúncias",        color: "#DC2626", icon: <AlertTriangle className="h-3.5 w-3.5" />, group: "Ocorrências" },
  lost:        { label: "Desaparecidos",     color: "#F97316", icon: <Search className="h-3.5 w-3.5" />,        group: "Ocorrências" },
  found:       { label: "Encontrados",       color: "#00A651", icon: <Check className="h-3.5 w-3.5" />,         group: "Ocorrências" },
  clinic:      { label: "Clínicas Vet.",     color: "#0066CC", icon: <Stethoscope className="h-3.5 w-3.5" />,   group: "Apoio" },
  hospital:    { label: "Hospitais Vet.",    color: "#1D4ED8", icon: <Building2 className="h-3.5 w-3.5" />,     group: "Apoio" },
  ngo:         { label: "ONGs",              color: "#7C3AED", icon: <HeartHandshake className="h-3.5 w-3.5" />,group: "Apoio" },
  shelter:     { label: "Abrigos",           color: "#0891B2", icon: <Home className="h-3.5 w-3.5" />,          group: "Apoio" },
  feeding:     { label: "Pontos Alimentação",color: "#D97706", icon: <Heart className="h-3.5 w-3.5" />,         group: "Apoio" },
  vaccination: { label: "Vacinação",         color: "#059669", icon: <Shield className="h-3.5 w-3.5" />,        group: "Campanhas" },
  castration:  { label: "Castração",         color: "#BE185D", icon: <Award className="h-3.5 w-3.5" />,         group: "Campanhas" },
  event:       { label: "Eventos",           color: "#CA8A04", icon: <Megaphone className="h-3.5 w-3.5" />,     group: "Campanhas" },
};

const MAP_MARKERS: MapMarker[] = [
  { id:"d1", type:"complaint",   title:"Maus-tratos — Cão",        address:"Quadra 210 Sul, Palmas",        distance:"0,3 km", date:"há 2h",  status:"Em análise",    x:"28%", y:"32%", urgent:true,  emoji:"⚠️", bg:"#FEE2E2" },
  { id:"d2", type:"complaint",   title:"Abandono em via pública",  address:"Av. JK, Palmas Norte",          distance:"1,1 km", date:"há 5h",  status:"Aberta",        x:"62%", y:"22%", emoji:"⚠️", bg:"#FEE2E2" },
  { id:"d3", type:"complaint",   title:"Comércio ilegal",          address:"Feira da 304 Sul",              distance:"2,2 km", date:"há 1d",  status:"Em análise",    x:"18%", y:"58%", emoji:"⚠️", bg:"#FEE2E2" },
  { id:"l1", type:"lost",        title:"Rex — Labrador amarelo",   address:"Quadra 304 Sul",                distance:"0,8 km", date:"há 1d",  status:"Desaparecido",  x:"44%", y:"62%", urgent:true,  emoji:"🐕", bg:"#FFF7ED" },
  { id:"l2", type:"lost",        title:"Mia — Gata persa",        address:"Plano Diretor Norte",           distance:"1,4 km", date:"há 3d",  status:"Desaparecido",  x:"72%", y:"48%", emoji:"🐈", bg:"#FFF7ED" },
  { id:"f1", type:"found",       title:"Gata laranja s/ coleira",  address:"Jardim Taquari, Palmas",        distance:"0,6 km", date:"há 3h",  status:"Encontrado",    x:"54%", y:"38%", emoji:"🐱", bg:"#F0FDF4" },
  { id:"f2", type:"found",       title:"Cão de médio porte",       address:"Palmas Sul, Q406",              distance:"2,0 km", date:"há 2d",  status:"Encontrado",    x:"35%", y:"75%", emoji:"🐶", bg:"#F0FDF4" },
  { id:"c1", type:"clinic",      title:"Clínica VetAmigos",        address:"Q210 Sul · (63) 3213-0000",     distance:"0,8 km",                status:"Aberta",        x:"58%", y:"20%", emoji:"🏥", bg:"#EFF6FF" },
  { id:"h1", type:"hospital",    title:"Hospital Vet. UNITINS",    address:"NS-15, Bloco Universitário",    distance:"2,1 km",                status:"24h",           x:"80%", y:"30%", emoji:"🏨", bg:"#EFF6FF" },
  { id:"n1", type:"ngo",         title:"ONG Patinhas Unidas",      address:"Palmas Sul",                    distance:"1,3 km",                status:"Ativa",         x:"20%", y:"72%", emoji:"💜", bg:"#F5F3FF" },
  { id:"s1", type:"shelter",     title:"Abrigo Municipal",         address:"Av. LO-27, Palmas",             distance:"3,2 km",                status:"32 animais",    x:"84%", y:"62%", emoji:"🏠", bg:"#F0F9FF" },
  { id:"v1", type:"vaccination", title:"Vacinação Antirrábica",    address:"Praça dos Girassóis",           distance:"0,5 km", date:"22/06",  status:"Ativa",         x:"48%", y:"82%", emoji:"💉", bg:"#F0FDF4" },
  { id:"e1", type:"event",       title:"Feira de Adoção",          address:"Praça Central, Palmas",         distance:"0,9 km", date:"29/06",  status:"Confirmada",    x:"66%", y:"70%", emoji:"🎪", bg:"#FEFCE8" },
];

const TIMELINE_OPTIONS = [
  { id: "today",  label: "Hoje" },
  { id: "7d",     label: "7 dias" },
  { id: "30d",    label: "30 dias" },
  { id: "90d",    label: "90 dias" },
  { id: "all",    label: "Todo período" },
];

const INTEL_STATS = [
  { label: "Ocorrências",    value: "47",  color: "#0066CC", icon: <BarChart2 className="h-4 w-4" /> },
  { label: "Denúncias",     value: "18",  color: "#DC2626", icon: <AlertTriangle className="h-4 w-4" /> },
  { label: "Desaparecidos", value: "12",  color: "#F97316", icon: <Search className="h-4 w-4" /> },
  { label: "Encontrados",   value: "9",   color: "#00A651", icon: <Check className="h-4 w-4" /> },
  { label: "Campanhas",     value: "5",   color: "#7C3AED", icon: <Megaphone className="h-4 w-4" /> },
  { label: "Pontos apoio",  value: "23",  color: "#0891B2", icon: <Building2 className="h-4 w-4" /> },
];

// ─── MAP SCREEN ──────────────────────────────────────────────────────────────

function MapScreen({ navigate }: NavProps) {
  const allLayers = Object.keys(LAYER_CONFIG) as MarkerType[];

  const [activeLayers, setActiveLayers]   = useState<MarkerType[]>(allLayers);
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  const [showLayerSheet, setShowLayerSheet] = useState(false);
  const [showHeatmap, setShowHeatmap]     = useState(false);
  const [showIntel, setShowIntel]         = useState(false);
  const [showList, setShowList]           = useState(false);
  const [timeline, setTimeline]           = useState("7d");
  const [searchQuery, setSearchQuery]     = useState("");
  const [mapType, setMapType]             = useState<"street"|"satellite">("street");
  const [isLoading, setIsLoading]         = useState(false);

  const toggleLayer = (type: MarkerType) => {
    setActiveLayers(prev =>
      prev.includes(type) ? prev.filter(l => l !== type) : [...prev, type]
    );
  };

  const visibleMarkers = MAP_MARKERS.filter(m =>
    activeLayers.includes(m.type) &&
    (searchQuery === "" ||
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.address.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1200);
  };

  const cfg = (type: MarkerType) => LAYER_CONFIG[type];

  return (
    <div className="relative flex flex-col bg-black" style={{ height: "100vh" }}>

      {/* ── BASE MAP CANVAS ──────────────────────────────────── */}
      <div className="absolute inset-0 overflow-hidden" onClick={() => { setSelectedMarker(null); setShowLayerSheet(false); }}>

        {/* Terrain base */}
        <div className="absolute inset-0" style={{
          background: mapType === "satellite"
            ? "linear-gradient(160deg,#1a2e1a 0%,#243824 30%,#1e2e1e 60%,#162416 100%)"
            : "linear-gradient(170deg,#E8EEF5 0%,#EDF1F7 40%,#E4EAF3 100%)",
        }} />

        {/* Lago do Palmas (water) */}
        <div className="absolute" style={{
          right: 0, top: 0, width: "22%", height: "55%",
          background: mapType === "satellite" ? "#0D47A1" : "#90CAF9",
          borderBottomLeftRadius: "60% 80%",
          opacity: 0.85,
        }} />

        {/* Parque / Green areas */}
        <div className="absolute rounded-full opacity-70" style={{
          left: "10%", top: "40%", width: "14%", height: "10%",
          background: mapType === "satellite" ? "#2D5A27" : "#C8E6C9",
        }} />
        <div className="absolute rounded-full opacity-60" style={{
          left: "55%", top: "55%", width: "10%", height: "7%",
          background: mapType === "satellite" ? "#2D5A27" : "#C8E6C9",
        }} />

        {/* Street grid — SVG */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          {/* Quadras de Palmas — avenidas principais */}
          {[15,25,35,45,55,65,75,85].map(x => (
            <line key={`v${x}`} x1={`${x}%`} y1="0%" x2={`${x}%`} y2="100%"
              stroke={mapType === "satellite" ? "rgba(255,255,255,0.12)" : "white"}
              strokeWidth={x % 20 === 15 ? 2.5 : 1.2} />
          ))}
          {[12,22,32,42,52,62,72,82,92].map(y => (
            <line key={`h${y}`} x1="0%" y1={`${y}%`} x2="100%" y2={`${y}%`}
              stroke={mapType === "satellite" ? "rgba(255,255,255,0.12)" : "white"}
              strokeWidth={y % 20 === 12 ? 2.5 : 1.2} />
          ))}
          {/* Diagonais — TO-050 e Av. JK */}
          <line x1="0%" y1="5%" x2="100%" y2="40%"
            stroke={mapType === "satellite" ? "rgba(255,200,100,0.3)" : "#FFD54F"}
            strokeWidth="3" strokeDasharray="0" />
          <line x1="5%" y1="0%" x2="40%" y2="100%"
            stroke={mapType === "satellite" ? "rgba(255,200,100,0.25)" : "#FFD54F"}
            strokeWidth="2.5" />
          {/* Labels de quadras — tiny squares */}
          {[20,40,60,80].flatMap(x => [20,40,60,80].map(y => (
            <rect key={`sq${x}${y}`} x={`${x-6}%`} y={`${y-4}%`} width="10%" height="7%"
              fill={mapType === "satellite" ? "rgba(255,255,255,0.04)" : "rgba(200,210,230,0.4)"}
              rx="2" />
          )))}
        </svg>

        {/* Heatmap overlay */}
        {showHeatmap && (
          <div className="absolute inset-0 pointer-events-none" style={{ mixBlendMode: "multiply", opacity: 0.55 }}>
            <div className="absolute inset-0" style={{
              background: [
                "radial-gradient(ellipse 18% 12% at 28% 32%, rgba(220,38,38,0.9) 0%, transparent 100%)",
                "radial-gradient(ellipse 14% 10% at 18% 58%, rgba(220,38,38,0.7) 0%, transparent 100%)",
                "radial-gradient(ellipse 12% 8% at 62% 22%, rgba(249,115,22,0.6) 0%, transparent 100%)",
                "radial-gradient(ellipse 10% 7% at 44% 62%, rgba(249,115,22,0.5) 0%, transparent 100%)",
                "radial-gradient(ellipse 8% 6% at 72% 48%, rgba(250,204,21,0.5) 0%, transparent 100%)",
              ].join(","),
            }} />
          </div>
        )}

        {/* Markers */}
        {visibleMarkers.map(m => {
          const c = cfg(m.type);
          const isSelected = selectedMarker?.id === m.id;
          return (
            <button
              key={m.id}
              onClick={e => { e.stopPropagation(); setSelectedMarker(isSelected ? null : m); setShowList(false); }}
              className="absolute transition-all"
              style={{ left: m.x, top: m.y, transform: "translate(-50%,-100%)", zIndex: isSelected ? 20 : 10 }}
            >
              {/* Pulse for urgent */}
              {m.urgent && !isSelected && (
                <div className="absolute inset-0 rounded-full animate-ping opacity-40" style={{ background: c.color, scale: "1.5" }} />
              )}
              {/* Pin body */}
              <div
                className="flex flex-col items-center transition-all"
                style={{ transform: isSelected ? "scale(1.2)" : "scale(1)" }}
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-base shadow-lg border-2 border-white"
                  style={{ background: c.color }}
                >
                  <span role="img" style={{ fontSize: 15 }}>{m.emoji}</span>
                </div>
                <div className="w-0 h-0" style={{
                  borderLeft: "5px solid transparent",
                  borderRight: "5px solid transparent",
                  borderTop: `7px solid ${c.color}`,
                  marginTop: -1,
                }} />
              </div>
            </button>
          );
        })}

        {/* Current location dot */}
        <div className="absolute" style={{ left: "48%", top: "50%", transform: "translate(-50%,-50%)", zIndex: 15 }}>
          <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-md">
            <div className="w-3 h-3 rounded-full" style={{ background: "#0066CC" }} />
          </div>
          <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ background: "#0066CC" }} />
        </div>
      </div>

      {/* ── SEARCH BAR (floating top) ─────────────────────────── */}
      <div className="absolute top-0 left-0 right-0 z-30 px-3 pt-3 pointer-events-none">
        <div className="bg-white rounded-xl shadow-xl flex items-center gap-2 px-3 h-12 pointer-events-auto"
          style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.18)" }}
        >
          <Search className="h-4 w-4 text-gray-400 shrink-0" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Buscar endereço, animal, clínica, ONG..."
            className="flex-1 text-sm text-gray-800 outline-none bg-transparent placeholder:text-gray-400"
          />
          {searchQuery ? (
            <button onClick={() => setSearchQuery("")} className="shrink-0">
              <X className="h-4 w-4 text-gray-400" />
            </button>
          ) : (
            <button
              onClick={e => { e.stopPropagation(); setShowLayerSheet(true); }}
              className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "#E8F0FB" }}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" style={{ color: "#0066CC" }} />
            </button>
          )}
        </div>

        {/* Timeline strip */}
        <div className="flex gap-1.5 mt-2 pointer-events-auto overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {TIMELINE_OPTIONS.map(t => (
            <button
              key={t.id}
              onClick={() => setTimeline(t.id)}
              className="shrink-0 px-3 h-7 rounded-full text-xs font-semibold transition-all active:scale-95"
              style={{
                background: timeline === t.id ? "#0066CC" : "rgba(255,255,255,0.92)",
                color: timeline === t.id ? "white" : "#374151",
                boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── RIGHT CONTROLS ────────────────────────────────────── */}
      <div className="absolute right-3 z-30 flex flex-col gap-2" style={{ top: 100 }}>
        {[
          { icon: <Navigation className="h-4 w-4" />, action: () => {}, color: "#0066CC", title: "Minha localização" },
          { icon: <Globe className="h-4 w-4" />, action: () => setMapType(t => t === "street" ? "satellite" : "street"), color: mapType === "satellite" ? "#F97316" : "#374151", title: "Tipo de mapa" },
          { icon: <TrendingUp className="h-4 w-4" />, action: () => setShowHeatmap(h => !h), color: showHeatmap ? "#DC2626" : "#374151", title: "Mapa de calor" },
          { icon: <BarChart2 className="h-4 w-4" />, action: () => { setShowIntel(p => !p); setShowList(false); }, color: showIntel ? "#0066CC" : "#374151", title: "Inteligência" },
          { icon: isLoading ? <LoadingSpinner className="h-4 w-4" /> : <RefreshCw className="h-4 w-4" />, action: handleRefresh, color: "#374151", title: "Atualizar" },
        ].map((btn, i) => (
          <button
            key={i}
            onClick={btn.action}
            title={btn.title}
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-all active:scale-90"
            style={{ background: "white", color: btn.color, boxShadow: "0 2px 12px rgba(0,0,0,0.18)" }}
          >
            {btn.icon}
          </button>
        ))}

        {/* Zoom */}
        <div className="flex flex-col mt-1 rounded-xl overflow-hidden shadow-lg" style={{ background: "white" }}>
          <button className="w-10 h-10 flex items-center justify-center text-gray-600 border-b border-gray-100 active:bg-gray-50">
            <Plus className="h-4 w-4" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center text-gray-600 active:bg-gray-50 text-xl font-light leading-none">
            −
          </button>
        </div>
      </div>

      {/* ── FAB new occurrence ─────────────────────────────────── */}
      {!selectedMarker && !showLayerSheet && (
        <button
          onClick={() => navigate("new-complaint")}
          className="absolute z-30 transition-all active:scale-90"
          style={{
            bottom: showIntel ? 280 : showList ? 230 : 88,
            right: 16,
            width: 52, height: 52,
            borderRadius: "16px",
            background: "linear-gradient(135deg,#DC2626,#991B1B)",
            boxShadow: "0 6px 20px rgba(220,38,38,0.45)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <Plus className="h-6 w-6 text-white" />
        </button>
      )}

      {/* ── LIST TOGGLE PILL ──────────────────────────────────── */}
      {!selectedMarker && !showLayerSheet && (
        <button
          onClick={() => { setShowList(l => !l); setShowIntel(false); }}
          className="absolute z-30 flex items-center gap-2 px-4 h-9 rounded-full shadow-lg transition-all active:scale-95"
          style={{
            bottom: 72, left: "50%", transform: "translateX(-50%)",
            background: "white",
            boxShadow: "0 2px 12px rgba(0,0,0,0.18)",
          }}
        >
          <span className="text-xs font-semibold text-gray-700">
            {visibleMarkers.length} ocorrências
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-gray-500" style={{
            transform: showList ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
          }} />
        </button>
      )}

      {/* ── SELECTED MARKER FLOATING CARD ─────────────────────── */}
      {selectedMarker && (
        <div
          className="absolute z-40 left-3 right-3 rounded-3xl overflow-hidden shadow-2xl"
          style={{ bottom: 80, boxShadow: "0 8px 32px rgba(0,0,0,0.22)" }}
          onClick={e => e.stopPropagation()}
        >
          {/* Colored header strip */}
          <div className="px-4 pt-4 pb-3 flex items-start justify-between gap-3"
            style={{ background: cfg(selectedMarker.type).color }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">
                <span role="img">{selectedMarker.emoji}</span>
              </div>
              <div>
                <p className="font-bold text-white text-sm leading-tight">{selectedMarker.title}</p>
                <p className="text-white/75 text-xs mt-0.5">{cfg(selectedMarker.type).label}</p>
              </div>
            </div>
            <button onClick={() => setSelectedMarker(null)} className="p-1 rounded-full bg-white/20">
              <X className="h-4 w-4 text-white" />
            </button>
          </div>

          {/* White body */}
          <div className="bg-white px-4 py-3">
            <div className="grid grid-cols-3 gap-3 mb-3">
              {[
                { icon: <MapPin className="h-3.5 w-3.5" />, label: "Endereço", val: selectedMarker.address },
                { icon: <Navigation className="h-3.5 w-3.5" />, label: "Distância", val: selectedMarker.distance },
                { icon: <Clock className="h-3.5 w-3.5" />, label: selectedMarker.date ? "Data" : "Status", val: selectedMarker.date ?? selectedMarker.status ?? "—" },
              ].map(info => (
                <div key={info.label} className="rounded-xl p-2" style={{ background: selectedMarker.bg }}>
                  <div className="flex items-center gap-1 mb-1" style={{ color: cfg(selectedMarker.type).color }}>
                    {info.icon}
                    <span className="text-[10px] font-medium">{info.label}</span>
                  </div>
                  <p className="text-[11px] text-gray-700 font-semibold leading-tight">{info.val}</p>
                </div>
              ))}
            </div>

            {selectedMarker.status && (
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ background: cfg(selectedMarker.type).color }} />
                <span className="text-xs text-gray-500">Status:</span>
                <span className="text-xs font-semibold text-gray-800">{selectedMarker.status}</span>
              </div>
            )}

            <div className="flex gap-2">
              <button
                className="flex-1 h-10 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold border-2 transition-all active:scale-95"
                style={{ borderColor: cfg(selectedMarker.type).color, color: cfg(selectedMarker.type).color }}
              >
                <Navigation className="h-3.5 w-3.5" />
                Rota · {selectedMarker.distance}
              </button>
              {selectedMarker.type !== "complaint" && (
                <button
                  onClick={() => {
                    setSelectedMarker(null);
                    navigate(selectedMarker.type === "lost" || selectedMarker.type === "found" ? "animal-details" : "support-points");
                  }}
                  className="flex-1 h-10 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-white transition-all active:scale-95"
                  style={{ background: cfg(selectedMarker.type).color }}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Ver detalhes
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── INTELLIGENCE PANEL ─────────────────────────────────── */}
      {showIntel && !selectedMarker && (
        <div
          className="absolute left-0 right-0 rounded-t-3xl bg-white"
          style={{ zIndex: 35, bottom: 64, boxShadow: "0 -4px 32px rgba(0,0,0,0.18)" }}
          onClick={e => e.stopPropagation()}
        >
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-10 h-1 rounded-full bg-gray-200" />
          </div>
          <div className="px-4 pb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <BarChart2 className="h-4 w-4" style={{ color: "#0066CC" }} />
                <span className="text-sm font-bold text-gray-900">Inteligência Territorial</span>
              </div>
              <div className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ background: "#E8F0FB", color: "#0066CC" }}>
                Atualizado agora
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {INTEL_STATS.map(s => (
                <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: `${s.color}12` }}>
                  <div className="flex justify-center mb-1" style={{ color: s.color }}>{s.icon}</div>
                  <p className="text-lg font-bold leading-none" style={{ color: s.color }}>{s.value}</p>
                  <p className="text-[10px] text-gray-500 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
            {/* Heatmap legend */}
            {showHeatmap && (
              <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "#F9FAFB" }}>
                <span className="text-[11px] text-gray-500 shrink-0">Intensidade:</span>
                <div className="flex-1 h-2 rounded-full" style={{
                  background: "linear-gradient(90deg,#22C55E,#FCD34D,#EF4444)",
                }} />
                <div className="flex gap-1">
                  <span className="text-[10px] text-gray-400">Baixa</span>
                  <span className="text-[10px] text-gray-400">Alta</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── RECENT OCCURRENCES LIST ────────────────────────────── */}
      {showList && !selectedMarker && (
        <div
          className="absolute left-0 right-0 rounded-t-3xl bg-white"
          style={{ zIndex: 35, bottom: 64, maxHeight: "45vh", boxShadow: "0 -4px 32px rgba(0,0,0,0.18)" }}
          onClick={e => e.stopPropagation()}
        >
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-10 h-1 rounded-full bg-gray-200" />
          </div>
          <div className="px-4 pb-2 flex items-center justify-between">
            <span className="text-sm font-bold text-gray-900">Ocorrências próximas</span>
            <span className="text-xs text-gray-400">{visibleMarkers.length} registros</span>
          </div>
          <div className="overflow-y-auto px-4 pb-4" style={{ maxHeight: "calc(45vh - 80px)", scrollbarWidth: "none" }}>
            {visibleMarkers.map(m => {
              const c = cfg(m.type);
              return (
                <button
                  key={m.id}
                  onClick={() => { setSelectedMarker(m); setShowList(false); }}
                  className="w-full flex items-center gap-3 py-3 border-b border-gray-50 text-left active:bg-gray-50 rounded-xl px-1 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-base shrink-0"
                    style={{ background: `${c.color}18` }}
                  >
                    <span role="img">{m.emoji}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{m.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[11px] text-gray-400 truncate">{m.address}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end shrink-0 gap-1">
                    <div className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: `${c.color}18`, color: c.color }}>
                      {c.label}
                    </div>
                    <span className="text-[10px] text-gray-400">{m.distance}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── LAYER FILTER SHEET ────────────────────────────────── */}
      {showLayerSheet && (
        <>
          <div className="absolute inset-0 z-40 bg-black/30" onClick={() => setShowLayerSheet(false)} />
          <div
            className="absolute z-50 left-0 right-0 rounded-t-3xl bg-white shadow-2xl"
            style={{ bottom: 0, boxShadow: "0 -4px 40px rgba(0,0,0,0.2)" }}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-gray-200" />
            </div>

            <div className="px-5 pb-2 flex items-center justify-between">
              <h3 className="text-base font-bold text-gray-900">Camadas do Mapa</h3>
              <div className="flex gap-2">
                <button onClick={() => setActiveLayers(allLayers)} className="text-xs font-semibold" style={{ color: "#0066CC" }}>
                  Todas
                </button>
                <span className="text-gray-300">|</span>
                <button onClick={() => setActiveLayers([])} className="text-xs font-semibold text-gray-400">
                  Nenhuma
                </button>
              </div>
            </div>

            <div className="px-5 pb-6 overflow-y-auto" style={{ maxHeight: "55vh", scrollbarWidth: "none" }}>
              {(["Ocorrências","Apoio","Campanhas"] as const).map(group => {
                const groupLayers = allLayers.filter(l => cfg(l).group === group);
                return (
                  <div key={group} className="mb-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-2">{group}</p>
                    <div className="space-y-0">
                      {groupLayers.map((layerId, i) => {
                        const c = cfg(layerId);
                        const active = activeLayers.includes(layerId);
                        const count = MAP_MARKERS.filter(m => m.type === layerId).length;
                        return (
                          <button
                            key={layerId}
                            onClick={() => toggleLayer(layerId)}
                            className="w-full flex items-center gap-3 py-3 text-left transition-all active:bg-gray-50 rounded-xl px-1"
                            style={{ borderBottom: i < groupLayers.length - 1 ? "1px solid #F3F4F6" : "none" }}
                          >
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all"
                              style={{ background: active ? `${c.color}18` : "#F9FAFB" }}
                            >
                              <span style={{ color: active ? c.color : "#9CA3AF" }}>{c.icon}</span>
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium" style={{ color: active ? "#111827" : "#9CA3AF" }}>{c.label}</p>
                            </div>
                            {count > 0 && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full mr-2"
                                style={{ background: active ? `${c.color}18` : "#F3F4F6", color: active ? c.color : "#9CA3AF" }}
                              >
                                {count}
                              </span>
                            )}
                            <div
                              className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all"
                              style={{ borderColor: active ? c.color : "#D1D5DB", background: active ? c.color : "white" }}
                            >
                              {active && <Check className="h-3 w-3 text-white" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Heatmap toggle */}
            <div className="mx-5 mb-6 p-4 rounded-xl flex items-center gap-3" style={{ background: "#F0F4F8" }}>
              <TrendingUp className="h-5 w-5 text-gray-600" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">Mapa de Calor</p>
                <p className="text-[11px] text-gray-500">Visualize concentração de ocorrências</p>
              </div>
              <Switch checked={showHeatmap} onCheckedChange={setShowHeatmap} />
            </div>
          </div>
        </>
      )}

      {/* ── LOADING OVERLAY ───────────────────────────────────── */}
      {isLoading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.15)" }}>
          <div className="bg-white rounded-xl px-5 py-4 flex items-center gap-3 shadow-xl">
            <LoadingSpinner />
            <span className="text-sm font-medium text-gray-700">Atualizando mapa…</span>
          </div>
        </div>
      )}
    </div>
  );
}

const MOCK_REQUESTS = [
  { id: "2298", type: "Desaparecido", title: "Rex — Labrador amarelo",         location: "Quadra 304 Sul",   date: "18/06/2026", status: "lost",     animal: MOCK_LOST[0]  },
  { id: "2295", type: "Encontrado",   title: "Gata laranja sem coleira",       location: "Jardim Taquari",   date: "17/06/2026", status: "found",    animal: MOCK_FOUND[0] },
  { id: "2188", type: "Desaparecido", title: "Mia — Gata persa branca",        location: "Plano Diretor N.", date: "14/06/2026", status: "lost",     animal: MOCK_LOST[1]  },
  { id: "2180", type: "Encontrado",   title: "Cachorro caramelo, sem coleira", location: "Palmas Sul Q406",  date: "12/06/2026", status: "resolved", animal: MOCK_FOUND[1] },
];

// Timelines por tipo
const TYPE_TIMELINES: Record<string, string[]> = {
  "Denúncia":     ["Recebida", "Em Análise", "Em Atendimento", "Fiscalização", "Finalizada"],
  "Desaparecido": ["Registrado", "Em Busca", "Localizado"],
  "Encontrado":   ["Registrado", "Em Análise", "Resolvido"],
};

// Status → posição na timeline (1-based)
const STATUS_STEP: Record<string, Record<string, number>> = {
  open:      { Denúncia: 1, Desaparecido: 1, Encontrado: 1 },
  analysis:  { Denúncia: 2, Desaparecido: 2, Encontrado: 2 },
  attending: { Denúncia: 3, Desaparecido: 2, Encontrado: 2 },
  resolved:  { Denúncia: 5, Desaparecido: 3, Encontrado: 3 },
  closed:    { Denúncia: 5, Desaparecido: 3, Encontrado: 3 },
  lost:      { Denúncia: 1, Desaparecido: 2, Encontrado: 1 },
  found:     { Denúncia: 1, Desaparecido: 3, Encontrado: 2 },
};

// Configuração visual por tipo
const REQUEST_TYPE_CONFIG: Record<string, { icon: React.ReactNode; color: string; bg: string; iconBg: string }> = {
  "Denúncia":     { icon: <AlertTriangle className="h-4 w-4 text-white" />, color: "#DC2626", bg: "#FEF2F2", iconBg: "#DC2626" },
  "Desaparecido": { icon: <Search        className="h-4 w-4 text-white" />, color: "#F97316", bg: "#FFF7ED", iconBg: "#F97316" },
  "Encontrado":   { icon: <Check         className="h-4 w-4 text-white" />, color: "#00A651", bg: "#DCFCE7", iconBg: "#00A651" },
};

const REQUEST_STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; description: string }> = {
  open:      { label: "Recebida",       color: "#2563EB", bg: "#EFF6FF", description: "O registro foi recebido e está disponível para consulta." },
  analysis:  { label: "Em análise",     color: "#B45309", bg: "#FFFBEB", description: "As informações enviadas estão sendo verificadas pela equipe responsável." },
  attending: { label: "Em atendimento", color: "#0369A1", bg: "#F0F9FF", description: "Uma equipe foi designada para atender este registro." },
  resolved:  { label: "Resolvido",      color: "#15803D", bg: "#F0FDF4", description: "O registro foi concluído e as providências necessárias foram adotadas." },
  closed:    { label: "Encerrada",      color: "#475569", bg: "#F1F5F9", description: "O registro foi encerrado após a avaliação da equipe." },
  lost:      { label: "Em busca",       color: "#C2410C", bg: "#FFF7ED", description: "O alerta permanece ativo e visível para a comunidade." },
  found:     { label: "Localizado",      color: "#15803D", bg: "#F0FDF4", description: "O animal foi localizado e o reencontro está sendo confirmado." },
};

function RequestCard({
  r, onClick,
}: { r: { id: string; type: string; title: string; location: string; date: string; status: string }; onClick: () => void }) {
  const cfg = REQUEST_TYPE_CONFIG[r.type] ?? { icon: <FileText className="h-4 w-4 text-white" />, color: PS.gray500, bg: PS.gray100, iconBg: PS.gray400 };
  const status = REQUEST_STATUS_CONFIG[r.status] ?? REQUEST_STATUS_CONFIG.open;

  return (
    <button onClick={onClick} className="w-full text-left transition-all active:scale-[0.985]">
      <article className="bg-white rounded-xl overflow-hidden" style={{ border: `1px solid ${cfg.color}24`, boxShadow: "0 5px 16px rgba(15,35,66,0.06)" }}>
        <div className="px-3.5 py-3 flex items-center gap-2.5" style={{ background: cfg.bg, borderBottom: `1px solid ${cfg.color}18` }}>
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: cfg.color, boxShadow: `0 4px 10px ${cfg.color}30` }}>{cfg.icon}</div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.1em]" style={{ color: cfg.color }}>{r.type}</p>
            <p className="text-[9px] font-semibold mt-0.5" style={{ color: "#7E8C9B" }}>Protocolo #{r.id}</p>
          </div>
          <span className="shrink-0 px-2.5 py-1.5 rounded-xl text-[9px] font-extrabold" style={{ background: "#FFFFFF", color: status.color, border: `1px solid ${status.color}24` }}>{status.label}</span>
        </div>

        <div className="px-3.5 pt-3 pb-3.5">
          <h3 className="text-[14px] font-extrabold leading-snug" style={{ color: "#172033", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{r.title}</h3>

          <div className="flex items-center gap-2 mt-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: cfg.bg, color: cfg.color }}><MapPin className="h-3.5 w-3.5" /></div>
            <span className="text-[11px] font-semibold truncate" style={{ color: "#607084" }}>{r.location}</span>
          </div>

          <div className="flex items-center justify-between gap-3 mt-3 pt-2.5" style={{ borderTop: "1px solid #EDF1F5" }}>
            <span className="flex items-center gap-1.5 text-[10px] font-semibold" style={{ color: "#8794A4" }}><Calendar className="h-3 w-3" />{r.date}</span>
            <span className="flex items-center gap-1 text-[10px] font-extrabold" style={{ color: cfg.color }}>Ver perfil <ChevronRight className="h-3.5 w-3.5" /></span>
          </div>
        </div>
      </article>
    </button>
  );
}

function RequestsScreen({ navigate, params }: NavProps) {
  const [typeFilter, setTypeFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const resolvedStatuses = ["resolved", "closed", "found"];

  const typeFilters = [
    { id: "all", label: "Todas", color: PS.blue, icon: <ClipboardList className="h-3.5 w-3.5" /> },
    { id: "Desaparecido", label: "Desaparecidos", color: "#F97316", icon: <Search className="h-3.5 w-3.5" /> },
    { id: "Encontrado", label: "Encontrados", color: "#00A651", icon: <Check className="h-3.5 w-3.5" /> },
    { id: "resolved", label: "Resolvidos", color: "#475569", icon: <CheckCircle className="h-3.5 w-3.5" /> },
  ];

  const filtered = MOCK_REQUESTS.filter(request => {
    const matchesType = typeFilter === "all"
      ? true
      : typeFilter === "resolved"
        ? resolvedStatuses.includes(request.status)
        : request.type === typeFilter;
    const normalizedSearch = searchQuery.toLowerCase();
    const matchesSearch = !searchQuery
      || request.title.toLowerCase().includes(normalizedSearch)
      || request.location.toLowerCase().includes(normalizedSearch)
      || request.id.includes(normalizedSearch);
    return matchesType && matchesSearch;
  });

  const counts: Record<string, number> = {
    all: MOCK_REQUESTS.length,
    Desaparecido: MOCK_REQUESTS.filter(request => request.type === "Desaparecido").length,
    Encontrado: MOCK_REQUESTS.filter(request => request.type === "Encontrado").length,
    resolved: MOCK_REQUESTS.filter(request => resolvedStatuses.includes(request.status)).length,
  };

  return (
    <div className="relative flex flex-col min-h-screen" style={{ background: "#F3F6FA" }}>
      <HomePawTexture />

      <header className="relative z-[1] px-4 pt-12 pb-5 overflow-hidden" style={{ background: "linear-gradient(145deg, #092F61 0%, #064C92 54%, #0066CC 100%)" }}>
        <div className="absolute -top-20 -right-14 w-52 h-52 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.08)" }} />
        <div className="absolute -bottom-16 left-10 w-36 h-36 rounded-full" style={{ background: "rgba(255,255,255,0.04)" }} />

        <div className="relative mb-4">
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em]" style={{ color: "#91C7FF" }}>Animais cadastrados</p>
            <h1 className="text-[24px] font-extrabold text-white leading-tight mt-0.5" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.025em" }}>Registro</h1>
            <p className="text-[11px] mt-1" style={{ color: "rgba(255,255,255,0.64)" }}>Acesse e atualize os perfis de animais registrados</p>
          </div>
        </div>

        <div className="relative h-11 rounded-xl overflow-hidden" style={{ background: "#FFFFFF", boxShadow: "0 7px 20px rgba(4,30,64,0.20)" }}>
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "#7F8EA1" }} />
          <input value={searchQuery} onChange={event => setSearchQuery(event.target.value)} placeholder="Buscar por protocolo, título ou local" className="w-full h-full pl-10 pr-10 text-[12px] outline-none" style={{ color: "#26364A", background: "transparent" }} />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} aria-label="Limpar busca" className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#F0F4F8" }}><X className="h-3.5 w-3.5" style={{ color: "#64748B" }} /></button>
          )}
        </div>
      </header>

      <main className="relative z-[1] flex-1 px-4 pt-4 pb-8">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {typeFilters.map(filter => {
            const selected = typeFilter === filter.id;
            return (
              <button key={filter.id} onClick={() => setTypeFilter(filter.id)} className="shrink-0 h-9 px-3 rounded-xl flex items-center gap-1.5 text-[10px] font-extrabold transition-all active:scale-95" style={{ background: selected ? filter.color : "#FFFFFF", color: selected ? "#FFFFFF" : "#64748B", border: selected ? "1px solid transparent" : "1px solid #DDE5EF", boxShadow: selected ? `0 4px 12px ${filter.color}28` : "none" }}>
                {filter.icon}
                {filter.label}
                <span className="min-w-4 h-4 px-1 rounded-full flex items-center justify-center text-[8px]" style={{ background: selected ? "rgba(255,255,255,0.22)" : "#F0F4F8" }}>{counts[filter.id]}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between mt-5 mb-3">
          <h2 className="text-[16px] font-extrabold" style={{ color: "#172033", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{typeFilter === "all" ? "Todos os registros" : typeFilters.find(filter => filter.id === typeFilter)?.label}</h2>
          <span className="text-[10px] font-bold" style={{ color: "#7B899A" }}>{filtered.length} {filtered.length === 1 ? "resultado" : "resultados"}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl py-14 px-6 text-center" style={{ background: "#FFFFFF", border: "1px solid #E0E7EF" }}>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "#EEF3F8", color: "#8A99AA" }}><FileText className="h-6 w-6" /></div>
            <p className="text-[14px] font-extrabold" style={{ color: "#26364A" }}>Nenhum registro encontrado</p>
            <p className="text-[11px] mt-1.5" style={{ color: "#8190A1" }}>Tente alterar o filtro ou o termo pesquisado.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(request => (
              <RequestCard key={request.id} r={request} onClick={() => navigate("animal-details", { animal: request.animal, fromRegistry: true })} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function ProfileScreen({ navigate }: NavProps) {
  const menuSections = [
    {
      title: "Minha conta",
      items: [
        { icon: <Edit2 className="h-4 w-4" style={{ color: PS.blue }} />, iconBg: PS.blueLt, label: "Editar Perfil", screen: "edit-profile" as Screen },
        { icon: <PawPrint className="h-4 w-4" style={{ color: PS.green }} />, iconBg: PS.greenLt, label: "Meus Animais", screen: "my-pets" as Screen },
      ],
    },
    {
      title: "Configurações",
      items: [
        { icon: <Bell className="h-4 w-4" style={{ color: PS.orange }} />, iconBg: PS.orLt, label: "Notificações", screen: "notifications" as Screen },
        { icon: <Settings className="h-4 w-4" style={{ color: PS.gray500 }} />, iconBg: PS.gray100, label: "Configurações", screen: "settings" as Screen },
      ],
    },
    {
      title: "Suporte",
      items: [
        { icon: <BookOpen className="h-4 w-4" style={{ color: PS.blue }} />, iconBg: PS.blueLt, label: "Conheça o Pet Seguro", screen: "onboarding" as Screen, params: { fromProfile: true } },
        { icon: <HelpCircle className="h-4 w-4" style={{ color: PS.blue }} />, iconBg: PS.blueLt, label: "Central de Ajuda", screen: "help-center" as Screen },
        { icon: <Info className="h-4 w-4" style={{ color: PS.blue }} />, iconBg: PS.blueLt, label: "Sobre o Aplicativo", screen: "about" as Screen },
      ],
    },
  ];

  return (
    <div className="relative flex flex-col min-h-screen" style={{ background: PS.gray50 }}>
      <HomePawTexture />

      {/* Premium gradient header */}
      <div
        className="relative px-5 pt-12 pb-6 overflow-hidden"
        style={{ background: "linear-gradient(150deg, #002952 0%, #003D7A 50%, #0066CC 100%)", zIndex: 1 }}
      >
        <div className="absolute w-56 h-56 rounded-full opacity-[0.05]" style={{ background: "white", top: "-40px", right: "-40px" }} />

        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="relative">
            <div
              className="w-[72px] h-[72px] rounded-[22px] flex items-center justify-center text-[26px] font-extrabold text-white border-2"
              style={{
                background: "rgba(255,255,255,0.2)",
                borderColor: "rgba(255,255,255,0.35)",
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              }}
            >
              IS
            </div>
            <button
              onClick={() => navigate("edit-profile")}
              className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: PS.green, border: "2px solid #003D7A" }}
            >
              <Camera className="h-3 w-3 text-white" />
            </button>
          </div>

          <div className="flex-1">
            <h2
              className="text-[20px] font-extrabold text-white leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.01em" }}
            >
              Isaac Souza
            </h2>
            <p className="text-blue-200 text-[13px]">isaac.souza@email.com</p>
            <div className="flex items-center gap-1 mt-1">
              <MapPin className="h-3 w-3 text-blue-300" />
              <span className="text-blue-300 text-[12px]">Palmas, TO</span>
            </div>
          </div>
        </div>

      </div>

      {/* Menu */}
      <div className="relative z-[1] px-4 pb-24 pt-4 space-y-5">
        {menuSections.map(section => (
          <div key={section.title}>
            <p
              className="text-[11px] font-bold uppercase tracking-[0.08em] mb-2 px-2"
              style={{ color: PS.gray400 }}
            >
              {section.title}
            </p>
            <div className="bg-white rounded-xl overflow-hidden" style={{ border: `1px solid ${PS.gray200}`, boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
              {section.items.map((item, i) => (
                <React.Fragment key={item.label}>
                  <ListItem
                    icon={item.icon}
                    iconBg={item.iconBg}
                    title={item.label}
                    onClick={() => navigate(item.screen, "params" in item ? item.params : undefined)}
                  />
                  {i < section.items.length - 1 && <Row />}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}

        {/* Logout */}
        <div className="bg-white rounded-xl overflow-hidden" style={{ border: `1px solid ${PS.gray200}`, boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}>
          <ListItem
            icon={<LogOut className="h-4 w-4" style={{ color: PS.red }} />}
            iconBg={PS.redLt}
            title="Sair da conta"
            danger
            right={<span />}
            onClick={() => navigate("login")}
          />
        </div>
      </div>
    </div>
  );
}

// ─── FEATURE SCREENS ─────────────────────────────────────────────────────────

// ─── SUPPORT MODULE — DATA ───────────────────────────────────────────────────

interface Estab {
  id: string; name: string; catId: string; catLabel: string; catColor: string; catEmoji: string;
  hood: string; address: string; phone: string; distance: string; rating: number; reviews: number;
  isOpen: boolean; is24h: boolean; isFree: boolean; isGov: boolean; wildlife: boolean; homeVisit: boolean;
  fav: boolean; emoji: string; bgColor: string; photo?: string;
  hours?: string; whatsapp?: string; website?: string; instagram?: string;
  services?: string[]; specialties?: string[];
  lat?: string; lng?: string;
}

const SUPPORT_CATS = [
  { id: "all",       label: "Todos",          emoji: "🗺",  color: "#00897B" },
  { id: "clinic",    label: "Clínicas",        emoji: "🏥",  color: "#0891B2" },
  { id: "hospital",  label: "Hospitais",       emoji: "🏨",  color: "#DC2626" },
  { id: "ngo",       label: "ONGs",            emoji: "💚",  color: "#7C3AED" },
  { id: "shelter",   label: "Abrigos",         emoji: "🏠",  color: "#D97706" },
  { id: "castration",label: "Castração",       emoji: "✂️",  color: "#059669" },
  { id: "feeding",   label: "Alimentação",     emoji: "🍚",  color: "#F97316" },
  { id: "emergency", label: "Emergência",      emoji: "🚨",  color: "#991B1B" },
];

const ESTABS: Estab[] = [
  {
    id: "e1", name: "Clínica VetAmigos", catId: "clinic", catLabel: "Clínica Veterinária",
    catColor: "#0891B2", catEmoji: "🏥", hood: "Plano Diretor Sul", address: "Quadra 210 Sul, Conjunto 1, Palmas/TO",
    phone: "(63) 3213-0000", distance: "0,8 km", rating: 4.8, reviews: 312, isOpen: true, is24h: false,
    isFree: false, isGov: false, wildlife: false, homeVisit: true, fav: true, emoji: "🩺", bgColor: "#E0F7FA", photo: vetAmigosImg,
    hours: "Seg–Sex 8h–20h · Sáb 8h–14h · Dom fechado", whatsapp: "(63) 9 8800-0000",
    services: ["Consultas","Vacinas","Cirurgias","Exames","Internação","Banho & Tosa"],
    specialties: ["Cães e Gatos","Animais Exóticos"],
  },
  {
    id: "e2", name: "Hospital Veterinário UNITINS", catId: "hospital", catLabel: "Hospital Veterinário",
    catColor: "#DC2626", catEmoji: "🏨", hood: "Aureny III", address: "Av. NS-15, Bloco Universitário, Palmas/TO",
    phone: "(63) 3219-8800", distance: "2,1 km", rating: 4.6, reviews: 187, isOpen: true, is24h: true,
    isFree: false, isGov: true, wildlife: true, homeVisit: false, fav: false, emoji: "🏥", bgColor: "#FEE2E2",
    hours: "24 horas", whatsapp: "(63) 9 9900-8800",
    services: ["Emergência 24h","Cirurgias","UTI Animal","Diagnóstico por imagem","Oncologia"],
    specialties: ["Fauna silvestre","Grandes animais","Cães e Gatos"],
  },
  {
    id: "e3", name: "ONG Patinhas Unidas", catId: "ngo", catLabel: "ONG",
    catColor: "#7C3AED", catEmoji: "💚", hood: "Palmas Sul", address: "Rua 03, Quadra 1504 Sul, Palmas/TO",
    phone: "(63) 9 8000-0000", distance: "1,5 km", rating: 4.9, reviews: 521, isOpen: true, is24h: false,
    isFree: true, isGov: false, wildlife: false, homeVisit: false, fav: true, emoji: "🐾", bgColor: "#F5F3FF",
    hours: "Seg–Sáb 9h–18h", instagram: "@patinhasunidas.to",
    services: ["Adoção","Castração gratuita","Resgate","Tratamento","Lar temporário"],
    specialties: ["Cães e Gatos","Animais de rua"],
  },
  {
    id: "e4", name: "Abrigo Municipal de Palmas", catId: "shelter", catLabel: "Abrigo",
    catColor: "#D97706", catEmoji: "🏠", hood: "Taquaralto", address: "Av. LO-27, Setor Taquaralto, Palmas/TO",
    phone: "(63) 3218-0000", distance: "3,2 km", rating: 4.2, reviews: 94, isOpen: true, is24h: false,
    isFree: true, isGov: true, wildlife: false, homeVisit: false, fav: false, emoji: "🏡", bgColor: "#FEF3C7",
    hours: "Seg–Sex 8h–17h · Sáb 8h–12h",
    services: ["Abrigo temporário","Adoção","Castração","Microchipagem"],
    specialties: ["Cães","Gatos"],
  },
  {
    id: "e5", name: "Centro de Castração SSP/TO", catId: "castration", catLabel: "Castração",
    catColor: "#059669", catEmoji: "✂️", hood: "Plano Diretor Norte", address: "Av. JK, Quadra 101 Norte, Palmas/TO",
    phone: "(63) 3218-1100", distance: "1,1 km", rating: 4.7, reviews: 203, isOpen: true, is24h: false,
    isFree: true, isGov: true, wildlife: false, homeVisit: false, fav: false, emoji: "💉", bgColor: "#D1FAE5",
    hours: "Ter e Qui 8h–16h (com agendamento)",
    services: ["Castração gratuita","Microchipagem","Vacinação"],
    specialties: ["Cães e Gatos","Famílias de baixa renda"],
  },
  {
    id: "e6", name: "ONG Animal Feliz", catId: "ngo", catLabel: "ONG",
    catColor: "#DB2777", catEmoji: "❤️", hood: "Palmas Norte", address: "Rua 06, Quadra 105 Norte, Palmas/TO",
    phone: "(63) 9 9100-2233", distance: "2,4 km", rating: 4.5, reviews: 178, isOpen: false, is24h: false,
    isFree: true, isGov: false, wildlife: false, homeVisit: true, fav: false, emoji: "❤️", bgColor: "#FCE7F3",
    hours: "Seg–Sex 10h–17h · Sáb 9h–14h",
    services: ["Adoção responsável","Lar temporário","Castração parceira"],
    specialties: ["Cães","Gatos","Aves"],
  },
  {
    id: "e7", name: "ClínicaPet Tocantins", catId: "clinic", catLabel: "Clínica Veterinária",
    catColor: "#0891B2", catEmoji: "🏥", hood: "Plano Diretor Norte", address: "Rua 27, Quadra 203 Norte, Palmas/TO",
    phone: "(63) 3215-1122", distance: "3,4 km", rating: 4.3, reviews: 142, isOpen: false, is24h: false,
    isFree: false, isGov: false, wildlife: false, homeVisit: false, fav: false, emoji: "🩺", bgColor: "#E0F7FA",
    hours: "Seg–Sex 8h–18h · Sáb 8h–13h",
    services: ["Consultas","Vacinas","Exames","Banho & Tosa","Hospedagem"],
    specialties: ["Cães e Gatos"],
  },
  {
    id: "e8", name: "Ponto de Alimentação Palmas Sul", catId: "feeding", catLabel: "Alimentação",
    catColor: "#F97316", catEmoji: "🍚", hood: "Palmas Sul", address: "Praça da Cidadania, Palmas Sul",
    phone: "(63) 9 7700-0000", distance: "0,5 km", rating: 4.6, reviews: 56, isOpen: true, is24h: false,
    isFree: true, isGov: false, wildlife: false, homeVisit: false, fav: false, emoji: "🥣", bgColor: "#FFF7ED",
    hours: "Diário 7h e 17h",
    services: ["Ração gratuita","Água potável","Primeiros socorros básicos"],
    specialties: ["Animais de rua"],
  },
];

function StarRating({ value, size = 12 }: { value: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(s => (
        <svg key={s} width={size} height={size} viewBox="0 0 24 24" fill={s <= Math.round(value) ? "#FBBF24" : "#E5E7EB"} style={{ display: "block" }}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function EstabCard({ estab, isFav, onFav, onDetails }: {
  estab: Estab;
  isFav: boolean;
  onFav: () => void;
  onDetails: () => void;
}) {
  return (
    <article
      onClick={onDetails}
      role="button"
      tabIndex={0}
      onKeyDown={event => event.key === "Enter" && onDetails()}
      className="relative bg-white rounded-xl p-2.5 flex gap-3 h-[156px] text-left transition-all active:scale-[0.985] cursor-pointer"
      style={{ border: "1px solid #DCE7E4", boxShadow: "0 5px 18px rgba(9,70,61,0.07)" }}
    >
      <div className="relative w-[124px] h-full rounded-xl overflow-hidden shrink-0" style={{ background: estab.bgColor }}>
        {estab.photo ? (
          <ImageWithFallback src={estab.photo} alt={`Fachada de ${estab.name}`} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-5xl">{estab.emoji}</div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-20" style={{ background: "linear-gradient(to top, rgba(7,30,25,0.90), transparent)" }} />
        <p className="absolute left-2.5 right-2.5 bottom-2.5 text-[10px] font-extrabold text-white truncate whitespace-nowrap">
          {estab.catLabel}
        </p>
      </div>

      <div className="flex-1 min-w-0 py-0.5 pr-7 flex flex-col">
        <div>
          <h3 className="text-[14px] font-extrabold leading-snug line-clamp-2 min-h-[36px]" style={{ color: "#17302B", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
            {estab.name}
          </h3>
        </div>

        <div className="mt-2 h-[43px]">
          <div className="flex items-start gap-1.5 min-w-0">
            <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" style={{ color: estab.catColor }} />
            <div className="min-w-0">
              <p className="text-[10px] font-bold truncate" style={{ color: "#526961" }}>{estab.hood}</p>
              <p className="text-[9px] leading-snug line-clamp-2 min-h-[22px] mt-0.5" style={{ color: "#8A9994" }}>{estab.address}</p>
            </div>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2" style={{ borderTop: "1px solid #EDF2F0" }}>
          <span className="flex items-center gap-1 text-[10px] font-extrabold" style={{ color: "#4B5E57" }}>
            <Star className="h-3.5 w-3.5" fill="#FBBF24" style={{ color: "#FBBF24" }} />{estab.rating.toFixed(1)}
            <span className="text-[8px] font-semibold" style={{ color: "#9AA7A2" }}>({estab.reviews})</span>
          </span>
          <span className="text-[9px] font-extrabold" style={{ color: estab.isOpen ? "#00A651" : "#DC2626" }}>
            {estab.isOpen ? (estab.is24h ? "Aberto 24h" : "Aberto") : "Fechado"}
          </span>
        </div>
      </div>

      <button
        onClick={event => { event.stopPropagation(); onFav(); }}
        aria-label={isFav ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        aria-pressed={isFav}
        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-xl flex items-center justify-center transition-all active:scale-90"
        style={{ background: isFav ? "#FEF2F2" : "#F2F5F4" }}
      >
        <Heart className="h-4 w-4" fill={isFav ? "#DC2626" : "none"} stroke={isFav ? "#DC2626" : "#95A29D"} />
      </button>
    </article>
  );
}

const SUPPORT_FILTER_OPTS = [
  { id: "h24",        icon: "🌙", label: "Aberto 24 horas" },
  { id: "free",       icon: "🆓", label: "Gratuito" },
  { id: "emergency",  icon: "🚨", label: "Atende emergências" },
  { id: "home",       icon: "🏠", label: "Atendimento domiciliar" },
  { id: "gov",        icon: "🏛",  label: "Serviço público" },
  { id: "private",    icon: "🏢", label: "Clínica privada" },
  { id: "castration", icon: "✂️", label: "Castração" },
  { id: "shelter",    icon: "🏠", label: "Abrigo" },
];

function SupportPointsScreen({ navigate, goBack, params }: NavProps) {
  const initialCategory = (params?.cat as string) ?? "all";
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCreateHint, setShowCreateHint] = useState(true);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set(ESTABS.filter(establishment => establishment.fav).map(establishment => establishment.id)));
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowCreateHint(false), 7000);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(current => {
      const next = new Set(current);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleFilter = (id: string) => {
    setActiveFilters(current => current.includes(id) ? current.filter(filter => filter !== id) : [...current, id]);
  };

  const filtered = ESTABS.filter(establishment => {
    if (category !== "all" && establishment.catId !== category) return false;
    if (favoritesOnly && !favorites.has(establishment.id)) return false;
    const normalizedQuery = query.trim().toLowerCase();
    if (normalizedQuery && !establishment.name.toLowerCase().includes(normalizedQuery) && !establishment.hood.toLowerCase().includes(normalizedQuery) && !establishment.catLabel.toLowerCase().includes(normalizedQuery)) return false;
    if (activeFilters.includes("h24") && !establishment.is24h) return false;
    if (activeFilters.includes("free") && !establishment.isFree) return false;
    if (activeFilters.includes("emergency") && !establishment.is24h && establishment.catId !== "emergency") return false;
    if (activeFilters.includes("home") && !establishment.homeVisit) return false;
    if (activeFilters.includes("gov") && !establishment.isGov) return false;
    if (activeFilters.includes("private") && establishment.isGov) return false;
    if (activeFilters.includes("castration") && establishment.catId !== "castration") return false;
    if (activeFilters.includes("shelter") && establishment.catId !== "shelter") return false;
    return true;
  });

  const clearFilters = () => {
    setQuery("");
    setActiveFilters([]);
    setCategory("all");
    setFavoritesOnly(false);
  };

  const filterCount = activeFilters.length + (category !== "all" ? 1 : 0) + (favoritesOnly ? 1 : 0);

  return (
    <div className="relative flex flex-col min-h-screen" style={{ background: "#F3F7F6" }}>
      <HomePawTexture />

      <header className="relative z-[1] px-4 pt-12 pb-5 overflow-hidden" style={{ background: "linear-gradient(145deg, #004D45 0%, #006D63 52%, #00897B 100%)" }}>
        <div className="absolute -top-20 -right-14 w-52 h-52 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.09)" }} />
        <div className="absolute -bottom-16 left-12 w-36 h-36 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }} />

        <div className="relative flex items-center gap-3 mb-4">
          <button onClick={goBack} aria-label="Voltar" className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em]" style={{ color: "#94E7DC" }}>Serviços próximos</p>
            <h1 className="text-[21px] font-extrabold text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.02em" }}>Rede de Apoio</h1>
          </div>
        </div>

        <div className="flex gap-2.5">
          <div className="relative h-11 rounded-xl overflow-hidden flex-1" style={{ background: "#FFFFFF", boxShadow: "0 7px 20px rgba(0,53,48,0.20)" }}>
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "#718B84" }} />
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Buscar clínica, ONG ou bairro" className="w-full h-full pl-10 pr-10 text-[12px] outline-none" style={{ color: "#203A34", background: "transparent" }} />
            {query && <button onClick={() => setQuery("")} aria-label="Limpar busca" className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#EEF4F2" }}><X className="h-3.5 w-3.5" style={{ color: "#678079" }} /></button>}
          </div>
          <button
            onClick={() => setShowFilters(true)}
            aria-label="Abrir filtros"
            className="relative h-11 w-11 rounded-xl flex items-center justify-center text-white shrink-0 transition-all active:scale-95"
            style={{ background: filterCount > 0 ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.14)" }}
          >
            <SlidersHorizontal className="h-[18px] w-[18px]" />
            {filterCount > 0 && <span className="absolute -right-1 -top-1 min-w-4 h-4 px-1 rounded-full flex items-center justify-center text-[8px] font-extrabold text-white" style={{ background: "#F97316", boxShadow: "0 0 0 2px #00766B" }}>{filterCount}</span>}
          </button>
          <button
            onClick={() => {
              setShowCreateHint(false);
              navigate("add-network");
            }}
            aria-label="Adicionar ponto de apoio"
            className="h-11 w-11 rounded-xl flex items-center justify-center text-white shrink-0 transition-all active:scale-95"
            style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.14)" }}
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </header>

      {showCreateHint && (
        <div className="pointer-events-none absolute right-4 top-[158px] z-[300]">
          <button
            onClick={() => setShowCreateHint(false)}
            className="pointer-events-auto rounded-xl bg-white px-3.5 py-2.5 text-left shadow-[0_10px_30px_rgba(0,40,35,0.32)] transition-all active:scale-[0.98]"
            aria-label="Fechar dica de cadastro de ponto de apoio"
          >
            <span className="absolute -top-1.5 right-3.5 h-3 w-3 rotate-45 bg-white" />
            <span className="relative block text-[10px] font-extrabold text-[#00776B]">Cadastre um ponto de apoio</span>
            <span className="relative mt-0.5 block text-[9px] text-[#718096]">Toque no botão + para começar</span>
          </button>
        </div>
      )}

      <main className="relative z-[1] flex-1 px-4 pt-4 pb-9">
        {(activeFilters.length > 0 || category !== "all" || favoritesOnly) && (
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none mb-4">
            {category !== "all" && (
              <button onClick={() => setCategory("all")} className="shrink-0 h-8 px-2.5 rounded-xl flex items-center gap-1.5 text-[9px] font-extrabold" style={{ background: "#E4F4EF", color: "#00776B", border: "1px solid #C8E5DD" }}>
                {SUPPORT_CATS.find(item => item.id === category)?.label}<X className="h-3 w-3" />
              </button>
            )}
            {favoritesOnly && (
              <button onClick={() => setFavoritesOnly(false)} className="shrink-0 h-8 px-2.5 rounded-xl flex items-center gap-1.5 text-[9px] font-extrabold" style={{ background: "#FEF2F2", color: "#DC2626", border: "1px solid #FECACA" }}>
                Favoritos<X className="h-3 w-3" />
              </button>
            )}
            {activeFilters.map(filterId => {
              const option = SUPPORT_FILTER_OPTS.find(item => item.id === filterId);
              return option ? <button key={filterId} onClick={() => toggleFilter(filterId)} className="shrink-0 h-8 px-2.5 rounded-xl flex items-center gap-1.5 text-[9px] font-extrabold" style={{ background: "#E4F4EF", color: "#00776B", border: "1px solid #C8E5DD" }}>{option.label}<X className="h-3 w-3" /></button> : null;
            })}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 className="text-[18px] font-extrabold" style={{ color: "#1B302A", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{favoritesOnly ? "Locais favoritos" : category === "all" ? "Locais disponíveis" : SUPPORT_CATS.find(item => item.id === category)?.label}</h2>
          <span className="shrink-0 px-2.5 py-1 rounded-full text-[10px] font-extrabold" style={{ background: "#E4F4EF", color: "#00776B" }}>
            {filtered.length} {filtered.length === 1 ? "local" : "locais"}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl py-14 px-6 text-center" style={{ border: "1px solid #DCE7E4" }}>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "#EAF4F1", color: "#7B928B" }}><Search className="h-6 w-6" /></div>
            <p className="text-[14px] font-extrabold" style={{ color: "#203A34" }}>Nenhum local encontrado</p>
            <p className="text-[10px] mt-1.5" style={{ color: "#8A9994" }}>Tente alterar a categoria, a busca ou os filtros.</p>
            <button onClick={clearFilters} className="h-10 px-4 rounded-xl mt-4 text-[10px] font-extrabold text-white" style={{ background: "#00897B" }}>Limpar filtros</button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map(establishment => (
              <EstabCard key={establishment.id} estab={establishment} isFav={favorites.has(establishment.id)} onFav={() => toggleFavorite(establishment.id)} onDetails={() => navigate("support-details", { estab: establishment })} />
            ))}

          </div>
        )}
      </main>

      {showFilters && (
        <div className="fixed inset-0 z-30 flex items-center justify-center p-4" style={{ background: "rgba(8,30,27,0.54)", backdropFilter: "blur(3px)" }} onClick={() => setShowFilters(false)}>
          <div className="w-full max-w-[358px] bg-white rounded-xl p-5 max-h-[82vh] overflow-y-auto [&::-webkit-scrollbar]:hidden" style={{ boxShadow: "0 24px 60px rgba(4,35,30,0.28)", scrollbarWidth: "none" }} onClick={event => event.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-extrabold" style={{ color: "#203A34" }}>Filtros</h3>
              <div className="flex items-center gap-2">
                {filterCount > 0 && <button onClick={() => { setActiveFilters([]); setCategory("all"); setFavoritesOnly(false); }} className="text-[10px] font-extrabold" style={{ color: "#00897B" }}>Limpar</button>}
                <button onClick={() => setShowFilters(false)} aria-label="Fechar filtros" className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#F0F4F2", color: "#61756E" }}>
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] mb-2" style={{ color: "#8A9994" }}>Tipo de atendimento</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {SUPPORT_CATS.map(item => {
                const selected = category === item.id;
                return (
                  <button key={item.id} onClick={() => setCategory(item.id)} className="h-12 rounded-xl px-3 flex items-center gap-2 text-[10px] font-extrabold text-left transition-all active:scale-[0.98]" style={{ background: selected ? `${item.color}18` : "#F8FAF9", color: selected ? item.color : "#667A73", border: `1.5px solid ${selected ? `${item.color}66` : "#E6EBE9"}`, boxShadow: selected ? `0 3px 10px ${item.color}14` : "none" }}>
                    <span className="text-base">{item.emoji}</span><span className="truncate flex-1">{item.label}</span>
                    {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                  </button>
                );
              })}
              <button onClick={() => setFavoritesOnly(value => !value)} className="h-12 rounded-xl px-3 flex items-center gap-2 text-[10px] font-extrabold text-left transition-all active:scale-[0.98]" style={{ background: favoritesOnly ? "#FEF2F2" : "#F8FAF9", color: favoritesOnly ? "#DC2626" : "#667A73", border: `1.5px solid ${favoritesOnly ? "#FCA5A5" : "#E6EBE9"}`, boxShadow: favoritesOnly ? "0 3px 10px rgba(220,38,38,0.08)" : "none" }}>
                <Heart className="h-4 w-4" fill={favoritesOnly ? "#FEE2E2" : "none"} /><span className="flex-1">Favoritos</span>
                {favoritesOnly && <Check className="h-3.5 w-3.5" />}
              </button>
            </div>

            <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] mb-1" style={{ color: "#8A9994" }}>Características</p>
            <div className="space-y-1">
              {SUPPORT_FILTER_OPTS.map(option => (
                <div key={option.id} className="flex items-center justify-between py-3 px-2 rounded-xl" style={{ background: activeFilters.includes(option.id) ? "#F0F9F6" : "transparent" }}>
                  <div className="flex items-center gap-3"><span className="text-lg w-7 text-center">{option.icon}</span><span className="text-[12px] font-semibold" style={{ color: "#435851" }}>{option.label}</span></div>
                  <Switch checked={activeFilters.includes(option.id)} onCheckedChange={() => toggleFilter(option.id)} />
                </div>
              ))}
            </div>
            <button onClick={() => setShowFilters(false)} className="w-full h-12 rounded-xl mt-5 text-[12px] font-extrabold text-white" style={{ background: "#00897B", boxShadow: "0 6px 18px rgba(0,137,123,0.25)" }}>Ver {filtered.length} resultados</button>
          </div>
        </div>
      )}
    </div>
  );
}


function RegisterAnimalScreen({ navigate, goBack }: NavProps) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <BackBar title="Cadastrar Animal" onBack={goBack} />

      <div className="px-5 py-4 pb-8 space-y-5">
        <div className="flex flex-col items-center gap-3">
          <button className="w-24 h-24 rounded-full border-2 border-dashed border-primary bg-primary/5 flex flex-col items-center justify-center gap-1">
            <Camera className="h-6 w-6 text-primary" />
            <span className="text-xs text-primary font-medium">Foto</span>
          </button>
        </div>

        <Input label="Nome" placeholder="Nome do animal" leftIcon={<PawPrint className="h-4 w-4" />} />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <p className="text-sm font-medium text-foreground mb-2">Espécie</p>
            <div className="flex gap-2">
              <Chip selected>Cão</Chip>
              <Chip>Gato</Chip>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground mb-2">Sexo</p>
            <div className="flex gap-2">
              <Chip selected>Macho</Chip>
              <Chip>Fêmea</Chip>
            </div>
          </div>
        </div>

        <Input label="Raça" placeholder="Ex: Golden Retriever, SRD" />
        <Input label="Cor" placeholder="Ex: Dourado, preto e branco" />
        <Input label="Idade aproximada" placeholder="Ex: 2 anos" />
        <Input label="Número do microchip" placeholder="000.000.000.000.000" />

        <div className="p-4 bg-card border border-border rounded-xl space-y-3">
          <p className="text-sm font-semibold text-foreground">Vacinas em dia?</p>
          <div className="grid grid-cols-2 gap-2">
            {["Antirrábica", "Polivalente", "Giárdia", "Gripe"].map(v => (
              <div key={v} className="flex items-center gap-2">
                <Checkbox id={v} />
                <label htmlFor={v} className="text-sm text-muted-foreground">{v}</label>
              </div>
            ))}
          </div>
        </div>

        <Button className="w-full" size="lg">
          Cadastrar Animal
        </Button>
      </div>
    </div>
  );
}

// ── SupportDetailsScreen ────────────────────────────────────────────────────

function SupportDetailsScreen({ navigate, goBack, params }: NavProps) {
  const establishment: Estab = params?.estab ?? ESTABS[0];
  const [isFavorite, setIsFavorite] = useState(establishment.fav);

  const handleShareEstablishment = () => {
    if (navigator.share) {
      navigator.share({
        title: establishment.name,
        text: `${establishment.name} — ${establishment.address}`,
      }).catch(() => undefined);
    }
  };

  const reviews = [
    { author: "Ana M.", rating: 5, text: "Excelente atendimento! Equipe muito atenciosa e cuidadosa com meu pet.", date: "15/06/2026", initials: "AM" },
    { author: "Carlos R.", rating: 4, text: "Bom atendimento e profissionais muito cuidadosos.", date: "10/06/2026", initials: "CR" },
  ];

  const features = [
    establishment.isFree ? { label: "Atendimento gratuito", color: "#008447", bg: "#EAF8F0" } : null,
    establishment.isGov ? { label: "Serviço público", color: "#475569", bg: "#F1F5F9" } : null,
    establishment.is24h ? { label: "Atendimento 24 horas", color: "#0369A1", bg: "#F0F9FF" } : null,
    establishment.wildlife ? { label: "Fauna silvestre", color: "#7C3AED", bg: "#F5F3FF" } : null,
  ].filter(Boolean) as Array<{ label: string; color: string; bg: string }>;

  const contactRows = [
    { label: "Telefone", value: establishment.phone, icon: <Phone className="h-4 w-4" /> },
    establishment.whatsapp ? { label: "WhatsApp", value: establishment.whatsapp, icon: <MessageSquare className="h-4 w-4" /> } : null,
    establishment.website ? { label: "Site", value: establishment.website, icon: <Globe className="h-4 w-4" /> } : null,
    establishment.instagram ? { label: "Instagram", value: establishment.instagram, icon: <User className="h-4 w-4" /> } : null,
  ].filter(Boolean) as Array<{ label: string; value: string; icon: React.ReactNode }>;

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F3F7F6" }}>
      <header className="relative z-10 px-4 pt-12 pb-4 overflow-hidden" style={{ background: "linear-gradient(145deg, #004D45 0%, #006D63 52%, #00897B 100%)" }}>
        <div className="absolute -top-16 -right-12 w-40 h-40 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.09)" }} />
        <div className="relative grid grid-cols-[88px_1fr_88px] items-center gap-2">
          <button onClick={goBack} aria-label="Voltar" className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}><ArrowLeft className="h-5 w-5" /></button>
          <h1 className="text-[16px] font-extrabold text-white text-center truncate" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Detalhes do local</h1>
          <div className="flex items-center justify-end gap-2">
            <button onClick={handleShareEstablishment} aria-label="Compartilhar estabelecimento" className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <Share2 className="h-[17px] w-[17px]" />
            </button>
            <button onClick={() => setIsFavorite(value => !value)} aria-label={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"} aria-pressed={isFavorite} className="w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-90" style={{ background: isFavorite ? "#FFFFFF" : "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <Heart className="h-[17px] w-[17px]" fill={isFavorite ? "#DC2626" : "none"} stroke={isFavorite ? "#DC2626" : "#FFFFFF"} />
            </button>
          </div>
        </div>
      </header>

      <section className="relative h-[246px] shrink-0 overflow-hidden" style={{ background: establishment.bgColor }}>
        {establishment.photo ? (
          <ImageWithFallback src={establishment.photo} alt={`Fachada de ${establishment.name}`} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-8xl">{establishment.emoji}</div>
        )}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 38%, rgba(5,35,29,0.86) 100%)" }} />
        <div className="absolute left-4 right-4 bottom-5 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-white/70">{establishment.catLabel}</p>
            <h2 className="text-[23px] font-extrabold text-white leading-tight mt-1 line-clamp-2" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.025em" }}>{establishment.name}</h2>
          </div>
          <span className="shrink-0 px-3 py-2 rounded-xl text-[9px] font-extrabold text-white" style={{ background: establishment.isOpen ? "#00A651" : "#DC2626", boxShadow: `0 5px 16px ${establishment.isOpen ? "rgba(0,166,81,0.35)" : "rgba(220,38,38,0.35)"}` }}>
            {establishment.isOpen ? (establishment.is24h ? "ABERTO 24H" : "ABERTO") : "FECHADO"}
          </span>
        </div>
      </section>

      <main className="flex-1 px-4 pt-4 pb-10 space-y-5">
        {features.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {features.map(feature => <span key={feature.label} className="px-2.5 py-1.5 rounded-xl text-[9px] font-extrabold" style={{ background: feature.bg, color: feature.color }}>{feature.label}</span>)}
          </div>
        )}

        {/* Informações */}
        <section>
          <h2 className="text-[17px] font-extrabold mb-3" style={{ color: "#1B302A", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Informações do local</h2>
          <div className="bg-white rounded-xl overflow-hidden" style={{ border: "1px solid #DCE7E4", boxShadow: "0 3px 12px rgba(9,70,61,0.04)" }}>
            <button
              onClick={() => navigate("support-map", { establishmentId: establishment.id })}
              className="w-full p-4 flex items-start gap-3 text-left transition-all active:bg-gray-50"
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#EAF5F2", color: "#00897B" }}><MapPin className="h-4 w-4" /></div>
              <div className="flex-1 min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-wide" style={{ color: "#98A59F" }}>Endereço</p>
                <p className="text-[12px] font-extrabold leading-relaxed mt-1" style={{ color: "#344941" }}>{establishment.address}</p>
                <p className="text-[10px] mt-0.5" style={{ color: "#83928D" }}>{establishment.hood} · Palmas, TO</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 mt-2" style={{ color: "#9AA7A2" }} />
            </button>
            <div className="h-px mx-4" style={{ background: "#EDF2F0" }} />
            <div className="p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: establishment.isOpen ? "#EAF8F0" : "#FEF2F2", color: establishment.isOpen ? "#00A651" : "#DC2626" }}><Clock className="h-4 w-4" /></div>
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-wide" style={{ color: "#98A59F" }}>Funcionamento</p>
                <p className="text-[11px] font-semibold leading-relaxed mt-1" style={{ color: "#526961" }}>{establishment.hours}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Serviços */}
        {establishment.services && establishment.services.length > 0 && (
          <section>
            <h2 className="text-[17px] font-extrabold mb-3" style={{ color: "#1B302A", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Serviços oferecidos</h2>
            <div className="grid grid-cols-2 gap-2">
              {establishment.services.map(service => (
                <div key={service} className="min-h-10 rounded-xl px-3 py-2 flex items-center gap-2" style={{ background: "#FFFFFF", border: "1px solid #DCE7E4" }}>
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: establishment.catColor }} />
                  <span className="text-[10px] font-bold leading-snug" style={{ color: "#4B6058" }}>{service}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {establishment.specialties && establishment.specialties.length > 0 && (
          <section>
            <h2 className="text-[14px] font-extrabold mb-2.5" style={{ color: "#2C423A" }}>Especialidades</h2>
            <div className="flex flex-wrap gap-2">
              {establishment.specialties.map(specialty => <span key={specialty} className="rounded-xl px-3.5 py-2 text-[10px] font-extrabold" style={{ background: establishment.bgColor, color: establishment.catColor }}>{specialty}</span>)}
            </div>
          </section>
        )}

        {/* Contato informativo */}
        {contactRows.length > 0 && (
          <section>
            <h2 className="text-[17px] font-extrabold mb-3" style={{ color: "#1B302A", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Contato</h2>
            <div className="bg-white rounded-xl overflow-hidden" style={{ border: "1px solid #DCE7E4" }}>
              {contactRows.map((row, index) => (
                <React.Fragment key={row.label}>
                  <div className="px-4 py-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#EAF5F2", color: "#00897B" }}>{row.icon}</div>
                    <div className="min-w-0"><p className="text-[9px] font-bold uppercase tracking-wide" style={{ color: "#9AA7A2" }}>{row.label}</p><p className="text-[11px] font-extrabold truncate mt-0.5" style={{ color: "#40564E" }}>{row.value}</p></div>
                  </div>
                  {index < contactRows.length - 1 && <div className="h-px mx-4" style={{ background: "#EDF2F0" }} />}
                </React.Fragment>
              ))}
            </div>
          </section>
        )}

        {/* Avaliações */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[17px] font-extrabold" style={{ color: "#1B302A", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Avaliações</h2>
            <span className="text-[10px] font-bold" style={{ color: "#8A9994" }}>{establishment.reviews} opiniões</span>
          </div>
          <div className="space-y-2.5">
            {reviews.map(review => (
              <div key={review.author} className="bg-white rounded-xl p-3.5" style={{ border: "1px solid #DCE7E4", boxShadow: "0 3px 12px rgba(9,70,61,0.04)" }}>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center text-[10px] font-extrabold text-white shrink-0" style={{ background: establishment.catColor }}>{review.initials}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2"><p className="text-[11px] font-extrabold" style={{ color: "#344941" }}>{review.author}</p><span className="text-[8px]" style={{ color: "#A0ACA7" }}>{review.date}</span></div>
                    <StarRating value={review.rating} size={10} />
                  </div>
                </div>
                <p className="text-[10px] leading-relaxed mt-2.5" style={{ color: "#687A73" }}>{review.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

// ── SupportMapScreen ─────────────────────────────────────────────────────────

function SupportMapScreen({ navigate, goBack }: NavProps) {
  const [selectedPt, setSelectedPt] = useState<Estab | null>(null);
  const [cat, setCat] = useState("all");

  const visible = ESTABS.filter(e => cat === "all" || e.catId === cat);

  return (
    <div className="flex flex-col h-screen" style={{ background: "#D8EEF8" }}>
      <div className="absolute top-0 left-0 right-0 z-20 pt-12 px-4 pb-3 space-y-2.5" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.95) 75%, transparent)" }}>
        <div className="flex items-center gap-2">
          <button onClick={goBack} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md active:scale-90">
            <ArrowLeft className="h-5 w-5 text-gray-700" />
          </button>
          <div className="flex-1 flex items-center gap-2.5 px-4 h-11 bg-white rounded-xl shadow-md" style={{ border: "1px solid #E5E7EB" }}>
            <Search className="h-4 w-4 text-gray-400 shrink-0" />
            <span className="text-sm text-gray-400">Buscar no mapa...</span>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {SUPPORT_CATS.slice(0, 7).map(sc => (
            <button key={sc.id} onClick={() => setCat(sc.id)} className="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold shadow-sm active:scale-95" style={cat===sc.id ? { background: sc.color, color: "white" } : { background: "white", color: "#374151", border: "1px solid #E5E7EB" }}>
              {sc.emoji} {sc.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: "#D8EEF8", backgroundImage: "repeating-linear-gradient(0deg, #c4e0ec 0, #c4e0ec 1px, transparent 1px, transparent 44px), repeating-linear-gradient(90deg, #c4e0ec 0, #c4e0ec 1px, transparent 1px, transparent 44px)" }}>
          <div className="absolute top-1/3 left-0 right-0 h-2 bg-white/70 rounded shadow-sm" />
          <div className="absolute top-2/3 left-0 right-0 h-1 bg-white/50 rounded" />
          <div className="absolute top-0 bottom-0 left-1/3 w-2 bg-white/70 rounded shadow-sm" />
          <div className="absolute top-0 bottom-0 left-2/3 w-1 bg-white/50 rounded" />

          {visible.map(e => (
            <button key={e.id} onClick={() => setSelectedPt(e)} className="absolute transition-all active:scale-110" style={{ left: e.mx, top: e.my, transform: "translate(-50%, -100%)" }}>
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full border-[3px] border-white flex items-center justify-center text-lg shadow-xl" style={{ background: e.catColor, boxShadow: `0 4px 12px ${e.catColor}66` }}>
                  {e.catEmoji}
                </div>
                <div className="w-2 h-2 rotate-45 -mt-1" style={{ background: e.catColor }} />
              </div>
            </button>
          ))}

          <div className="absolute top-36 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full shadow-md text-xs font-semibold bg-white text-gray-700 flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-gray-500" />{visible.length} pontos de apoio
          </div>
        </div>

        <div className="absolute right-4 bottom-28 flex flex-col gap-2">
          <button className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center"><Plus className="h-5 w-5 text-gray-700" /></button>
          <button className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center"><span className="text-lg font-bold text-gray-700 leading-none">−</span></button>
        </div>
        <button className="absolute right-4 bottom-16 w-11 h-11 rounded-xl shadow-lg flex items-center justify-center" style={{ background: "#0066CC" }}>
          <Navigation className="h-5 w-5 text-white" />
        </button>

        {selectedPt && (
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-5" style={{ boxShadow: "0 -8px 30px rgba(0,0,0,0.12)" }}>
            <div className="w-10 h-1 rounded-full mx-auto mb-4" style={{ background: "#E5E7EB" }} />
            <div className="flex items-center gap-3 mb-3">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shrink-0" style={{ background: selectedPt.bgColor }}>{selectedPt.emoji}</div>
              <div className="flex-1">
                <p className="font-bold text-gray-900 text-base leading-tight">{selectedPt.name}</p>
                <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold text-white mt-1" style={{ background: selectedPt.catColor }}>{selectedPt.catEmoji} {selectedPt.catLabel}</span>
                <div className="flex items-center gap-2 mt-1.5">
                  <StarRating value={selectedPt.rating} size={11} />
                  <span className="text-xs text-gray-400">{selectedPt.distance}</span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full" style={selectedPt.isOpen ? { background: "#DCFCE7", color: "#166834" } : { background: "#FEE2E2", color: "#991B1B" }}>{selectedPt.isOpen ? "Aberto" : "Fechado"}</span>
                </div>
              </div>
              <button onClick={() => setSelectedPt(null)}><X className="h-5 w-5 text-gray-400" /></button>
            </div>
            <p className="text-xs text-gray-500 mb-4 flex items-center gap-1"><MapPin className="h-3 w-3 shrink-0" />{selectedPt.address}</p>
            <div className="flex gap-2">
              <button onClick={() => navigate("support-details", { estab: selectedPt })} className="flex-1 h-11 rounded-xl text-sm font-bold text-white" style={{ background: "#0066CC" }}>Ver detalhes</button>
              <button className="flex-1 h-11 rounded-xl text-sm font-bold flex items-center justify-center gap-2" style={{ background: "#FFF7ED", color: "#C2410C" }}>
                <Navigation className="h-4 w-4" />Como chegar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── SupportFavoritesScreen ───────────────────────────────────────────────────

function SupportFavoritesScreen({ navigate, goBack }: NavProps) {
  const [tab, setTab] = useState("favs");
  const favEstabs = ESTABS.filter(e => e.fav);
  const historyEstabs = ESTABS.slice(0, 5);

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F0F4F8" }}>
      <BackBar title="Favoritos e Recentes" onBack={goBack} />

      <div className="flex border-b bg-white" style={{ borderColor: "#F0F2F5" }}>
        {[{ id: "favs", label: `⭐ Favoritos (${favEstabs.length})` }, { id: "history", label: `🕐 Recentes (${historyEstabs.length})` }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className="flex-1 py-3 text-sm font-semibold relative" style={{ color: tab === t.id ? "#0066CC" : "#9CA3AF" }}>
            {t.label}
            {tab === t.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full" style={{ background: "#0066CC" }} />}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto pb-8 px-4 pt-4">
        {tab === "favs" && (
          favEstabs.length === 0 ? (
            <div className="flex flex-col items-center py-16 text-center">
              <span className="text-5xl mb-4">⭐</span>
              <h3 className="font-bold text-gray-900 mb-2">Sem favoritos ainda</h3>
              <p className="text-sm text-gray-400 max-w-[240px]">Toque no ❤️ em qualquer estabelecimento para salvar como favorito.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {favEstabs.map(e => (
                <button key={e.id} onClick={() => navigate("support-details", { estab: e })} className="w-full bg-white rounded-xl p-4 text-left active:scale-[0.98] transition-transform" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0" style={{ background: e.bgColor }}>{e.emoji}</div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900 text-sm">{e.name}</p>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ background: e.catColor }}>{e.catEmoji} {e.catLabel}</span>
                      <div className="flex items-center gap-2 mt-1"><StarRating value={e.rating} size={10} /><span className="text-xs text-gray-400">{e.distance}</span></div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-300 shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          )
        )}
        {tab === "history" && (
          <div className="space-y-3">
            {historyEstabs.map((e, i) => (
              <button key={e.id} onClick={() => navigate("support-details", { estab: e })} className="w-full bg-white rounded-xl p-4 text-left active:scale-[0.98] transition-transform" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0" style={{ background: e.bgColor }}>{e.emoji}</div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 text-sm">{e.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Visitado {i===0?"hoje":i===1?"ontem":`há ${i+1} dias`}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-gray-300 shrink-0" />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Stubs: redirect legacy routes to unified module
function VetClinicsScreen({ navigate }: NavProps) {
  useEffect(() => { navigate("support-points", { cat: "clinic" }); }, []);
  return <div className="flex-1 flex items-center justify-center min-h-screen"><LoadingSpinner /></div>;
}
function NGOsScreen({ navigate }: NavProps) {
  useEffect(() => { navigate("support-points", { cat: "ngo" }); }, []);
  return <div className="flex-1 flex items-center justify-center min-h-screen"><LoadingSpinner /></div>;
}
function SheltersScreen({ navigate }: NavProps) {
  useEffect(() => { navigate("support-points", { cat: "shelter" }); }, []);
  return <div className="flex-1 flex items-center justify-center min-h-screen"><LoadingSpinner /></div>;
}

function CampaignsScreen({ navigate, goBack }: NavProps) {
  const [activeFilter, setActiveFilter] = useState("Todas");
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [showCreateHint, setShowCreateHint] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowCreateHint(false), 7000);
    return () => window.clearTimeout(timer);
  }, []);

  const campaigns = [
    {
      id: "vacinacao", category: "Saúde", title: "Vacinação Antirrábica Gratuita",
      description: "Proteção gratuita para cães e gatos em postos móveis de toda a capital.",
      date: "22 de junho", day: "22", month: "JUN", location: "Palmas — todos os bairros", progress: 65,
      color: "#15803D", softColor: "#DCFCE7", status: "Em andamento", icon: <Shield className="h-3.5 w-3.5" />,
      image: campaignVaccinationImg, action: "Consultar postos",
      note: "Leve documento com foto e, se tiver, a carteira de vacinação do animal.",
      link: "https://www.to.gov.br/saude",
    },
    {
      id: "castracao", category: "Saúde", title: "Campanha de Castração",
      description: "Atendimento gratuito para animais de famílias inscritas no CadÚnico.",
      date: "Durante julho", day: "01", month: "JUL", location: "Centro Veterinário Municipal", progress: 30,
      color: "#7C3AED", softColor: "#F3E8FF", status: "Inscrições abertas", icon: <Stethoscope className="h-3.5 w-3.5" />,
      image: campaignCastrationImg, action: "Fazer inscrição",
      note: "As vagas são limitadas e a confirmação será enviada após a análise do cadastro.",
      link: "https://www.to.gov.br/palmas",
    },
    {
      id: "protecao", category: "Proteção", title: "Semana de Combate aos Maus-Tratos",
      description: "Ações educativas e atendimento à comunidade para fortalecer a proteção animal.",
      date: "14 de julho", day: "14", month: "JUL", location: "Praça dos Girassóis, Palmas", progress: 48,
      color: "#DC2626", softColor: "#FEE2E2", status: "Programada", icon: <Shield className="h-3.5 w-3.5" />,
      image: campaignProtectionImg, action: "Ver programação",
      note: "A programação inclui palestras, orientação jurídica e atividades para toda a família.",
      link: "https://www.to.gov.br/ssp",
    },
    {
      id: "identificacao", category: "Cidadania", title: "Identificação Animal Segura",
      description: "Orientação sobre microchip, plaquinhas e cadastro para cães e gatos.",
      date: "20 de julho", day: "20", month: "JUL", location: "Parque Cesamar, Palmas", progress: 20,
      color: "#D97706", softColor: "#FEF3C7", status: "Em breve", icon: <BadgeCheck className="h-3.5 w-3.5" />,
      image: campaignIdentificationImg, action: "Tenho interesse",
      note: "O atendimento será por ordem de chegada, das 8h às 17h.",
      link: "https://www.to.gov.br/ssp",
    },
  ];

  const filters = ["Todas", "Saúde", "Proteção", "Cidadania"];
  const visibleCampaigns = activeFilter === "Todas" ? campaigns : campaigns.filter(campaign => campaign.category === activeFilter);
  const featuredCampaign = visibleCampaigns[0];
  const agendaCampaigns = visibleCampaigns.slice(1);

  return (
    <div className="relative flex flex-col min-h-screen" style={{ background: "#F4F7FB" }}>
      <HomePawTexture />

      <header
        className="relative z-[1] px-4 pt-12 pb-16 overflow-hidden"
        style={{ background: "linear-gradient(145deg, #123476 0%, #2353B3 58%, #2D5CC4 100%)" }}
      >
        <div className="absolute w-52 h-52 rounded-full pointer-events-none" style={{ border: "1px solid rgba(255,255,255,0.09)", top: -86, right: -50 }} />
        <div className="absolute w-32 h-32 rounded-full pointer-events-none" style={{ background: "rgba(255,255,255,0.05)", bottom: -76, left: 46 }} />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={goBack} aria-label="Voltar" className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <ArrowLeft className="h-5 w-5 text-white" />
            </button>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.14em]" style={{ color: "#AFC8FF" }}>Pet Seguro</p>
              <h1 className="text-[21px] font-extrabold text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.025em" }}>Campanhas</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setNotificationsEnabled(value => !value)}
              aria-label={notificationsEnabled ? "Desativar notificações de campanhas" : "Ativar notificações de campanhas"}
              aria-pressed={notificationsEnabled}
              className="relative w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-90"
              style={{ background: notificationsEnabled ? "#FFFFFF" : "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <Bell className="h-[18px] w-[18px]" style={{ color: notificationsEnabled ? "#2353B3" : "#FFFFFF", fill: notificationsEnabled ? "#DCE7FF" : "none" }} />
              {notificationsEnabled && <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full" style={{ background: "#00A651", boxShadow: "0 0 0 2px #FFFFFF" }} />}
            </button>
            <button
              onClick={() => {
                setShowCreateHint(false);
                navigate("create-campaign");
              }}
              aria-label="Criar campanha"
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90"
              style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <Plus className="h-[19px] w-[19px]" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </header>

      {showCreateHint && (
        <div className="pointer-events-none absolute right-4 top-[101px] z-[300]">
          <button
            onClick={() => setShowCreateHint(false)}
            className="pointer-events-auto rounded-xl bg-white px-3.5 py-2.5 text-left shadow-[0_10px_30px_rgba(5,20,52,0.34)] transition-all active:scale-[0.98]"
            aria-label="Fechar dica de criação de campanha"
          >
            <span className="absolute -top-1.5 right-3.5 h-3 w-3 rotate-45 bg-white" />
            <span className="relative block text-[10px] font-extrabold text-[#163B82]">Crie uma campanha aqui</span>
            <span className="relative mt-0.5 block text-[9px] text-[#718096]">Toque no botão + para começar</span>
          </button>
        </div>
      )}

      <main className="relative z-[2] px-4 -mt-10 pb-10">
        <article
          role="button"
          tabIndex={0}
          onClick={() => navigate("campaign-details", { campaign: featuredCampaign })}
          onKeyDown={event => { if (event.key === "Enter" || event.key === " ") navigate("campaign-details", { campaign: featuredCampaign }); }}
          className="bg-white rounded-xl overflow-hidden cursor-pointer transition-transform active:scale-[0.99]"
          style={{ border: "1px solid #DCE5F2", boxShadow: "0 12px 32px rgba(19,52,118,0.16)" }}
        >
          <div className="relative h-40 overflow-hidden" style={{ background: featuredCampaign.softColor }}>
            <ImageWithFallback src={featuredCampaign.image} alt={`Animais da campanha ${featuredCampaign.title}`} className="h-full w-full object-cover" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(7,24,54,0.04) 25%, rgba(7,24,54,0.78) 100%)" }} />
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold text-white/75">{featuredCampaign.category}</span>
                <h2 className="text-[18px] font-extrabold leading-tight text-white" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{featuredCampaign.title}</h2>
              </div>
              <div className="w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 bg-white text-center" style={{ color: featuredCampaign.color, boxShadow: "0 5px 16px rgba(0,0,0,0.2)" }}>
                <span className="text-[17px] font-extrabold leading-none">{featuredCampaign.day}</span>
                <span className="text-[9px] font-extrabold tracking-wider mt-0.5">{featuredCampaign.month}</span>
              </div>
            </div>
          </div>
          <div className="p-4">
            <p className="text-[12px] leading-relaxed" style={{ color: "#526176" }}>{featuredCampaign.description}</p>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex flex-1 items-center gap-1.5 min-w-0">
                <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: featuredCampaign.color }} />
                <span className="text-[11px] font-semibold truncate" style={{ color: "#334155" }}>{featuredCampaign.location}</span>
              </div>
              <span className="shrink-0 rounded-full px-2 py-1 text-[9px] font-extrabold" style={{ background: featuredCampaign.softColor, color: featuredCampaign.color }}>{featuredCampaign.status}</span>
            </div>
            <button onClick={event => { event.stopPropagation(); navigate("campaign-details", { campaign: featuredCampaign }); }} className="w-full h-11 rounded-xl mt-4 text-[12px] font-extrabold text-white flex items-center justify-center gap-2 transition-all active:scale-[0.98]" style={{ background: "#2353B3", boxShadow: "0 5px 14px rgba(35,83,179,0.24)" }}>
              Ver detalhes
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </article>

        <section className="mt-6 mb-5">
          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.12em]" style={{ color: "#2D5CC4" }}>Agenda cidadã</p>
              <h2 className="text-[17px] font-extrabold mt-0.5" style={{ color: "#142033", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Próximas ações</h2>
            </div>
            <span className="text-[10px] font-bold" style={{ color: "#718096" }}>{visibleCampaigns.length} disponíveis</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {filters.map(filter => {
              const selected = activeFilter === filter;
              return (
                <button key={filter} onClick={() => setActiveFilter(filter)} className="shrink-0 h-9 px-4 rounded-xl text-[11px] font-extrabold transition-all active:scale-95" style={selected ? { background: "#163B82", color: "#FFFFFF", boxShadow: "0 4px 12px rgba(22,59,130,0.20)" } : { background: "rgba(255,255,255,0.78)", color: "#64748B", border: "1px solid #DDE5EF" }}>
                  {filter}
                </button>
              );
            })}
          </div>
        </section>

        {agendaCampaigns.length > 0 ? (
          <div className="space-y-3">
            {agendaCampaigns.map(campaign => (
              <article
                key={campaign.id}
                role="button"
                tabIndex={0}
                onClick={() => navigate("campaign-details", { campaign })}
                onKeyDown={event => { if (event.key === "Enter" || event.key === " ") navigate("campaign-details", { campaign }); }}
                className="bg-white rounded-xl overflow-hidden transition-all cursor-pointer active:scale-[0.99]"
                style={{ border: "1px solid #DFE6EF", boxShadow: "0 4px 16px rgba(15,35,66,0.06)" }}
              >
                <div className="flex p-3 gap-3">
                  <div className="relative w-[92px] min-h-[112px] rounded-xl overflow-hidden shrink-0" style={{ background: campaign.softColor }}>
                    <ImageWithFallback src={campaign.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-x-0 bottom-0 pt-8 pb-2 text-center" style={{ background: "linear-gradient(180deg, transparent, rgba(8,22,45,0.88))" }}>
                      <span className="block text-[18px] font-extrabold leading-none text-white">{campaign.day}</span>
                      <span className="block text-[9px] font-extrabold tracking-[0.14em] text-white/80 mt-1">{campaign.month}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 py-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wide" style={{ color: campaign.color }}>{campaign.icon}{campaign.category}</span>
                    </div>
                    <h3 className="text-[14px] font-extrabold leading-snug mt-2" style={{ color: "#162033", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{campaign.title}</h3>
                    <div className="mt-2 space-y-1.5">
                      <div className="flex items-center gap-1.5"><Calendar className="h-3 w-3 shrink-0" style={{ color: "#7B8BA1" }} /><span className="text-[10px] font-semibold" style={{ color: "#59697E" }}>{campaign.date}</span></div>
                      <div className="flex items-center gap-1.5 min-w-0"><MapPin className="h-3 w-3 shrink-0" style={{ color: "#7B8BA1" }} /><span className="text-[10px] font-semibold truncate" style={{ color: "#59697E" }}>{campaign.location}</span></div>
                    </div>
                  </div>
                </div>
                <button onClick={event => { event.stopPropagation(); navigate("campaign-details", { campaign }); }} className="w-full h-10 px-3 flex items-center justify-between text-[11px] font-extrabold transition-colors" style={{ color: campaign.color, borderTop: "1px solid #EDF1F5", background: "#FFFFFF" }}>
                  <span>Ver detalhes</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl px-4 py-5 text-center" style={{ background: "#EAF0FC", border: "1px solid #D4E0F5" }}>
            <PartyPopper className="h-6 w-6 mx-auto mb-2" style={{ color: "#2D5CC4" }} />
            <p className="text-[12px] font-extrabold" style={{ color: "#173A86" }}>Esta é a ação em destaque</p>
            <p className="text-[10px] mt-1" style={{ color: "#5B6F91" }}>Selecione “Todas” para ver a agenda completa.</p>
          </div>
        )}

        <div className="mt-5 rounded-xl px-4 py-3 flex items-center gap-3" style={{ background: "#FFFFFF", border: "1px dashed #C9D5E5" }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#E8EEFB", color: "#2D5CC4" }}><Megaphone className="h-4 w-4" /></div>
          <div>
            <p className="text-[11px] font-extrabold" style={{ color: "#26354A" }}>Uma iniciativa oficial SSP/TO</p>
            <p className="text-[10px] leading-relaxed mt-0.5" style={{ color: "#718096" }}>Informações verificadas e atualizadas pela rede Pet Seguro.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

function UsefulPhonesScreen({ navigate, goBack }: NavProps) {
  const categories = [
    {
      title: "Emergência",
      color: "text-[#DC2626]",
      bg: "bg-red-50",
      iconColor: "text-[#DC2626]",
      phones: [
        { name: "Polícia Militar", number: "190" },
        { name: "SAMU", number: "192" },
        { name: "Bombeiros", number: "193" },
        { name: "Defesa Civil", number: "199" },
      ],
    },
    {
      title: "Proteção Animal",
      color: "text-[#00A651]",
      bg: "bg-green-50",
      iconColor: "text-[#00A651]",
      phones: [
        { name: "Ouvidoria SSP/TO — Animal", number: "0800-647-1512" },
        { name: "IBAMA / Fauna Silvestre", number: "(63) 3218-7900" },
        { name: "Vigilância Sanitária", number: "(63) 3218-0600" },
      ],
    },
    {
      title: "SSP/TO",
      color: "text-primary",
      bg: "bg-primary/5",
      iconColor: "text-primary",
      phones: [
        { name: "Central SSP/TO", number: "(63) 3218-3100" },
        { name: "Ouvidoria Geral", number: "0800-647-1512" },
      ],
    },
    {
      title: "Municipal — Palmas",
      color: "text-[#7C3AED]",
      bg: "bg-purple-50",
      iconColor: "text-[#7C3AED]",
      phones: [
        { name: "Prefeitura de Palmas", number: "156" },
        { name: "Zoonoses Municipal", number: "(63) 3218-0580" },
      ],
    },
  ];

  return (
    <div className="relative flex flex-col min-h-screen" style={{ background: "#F0F4F8" }}>
      <HomePawTexture />

      {/* Cabeçalho compacto */}
      <div
        className="relative px-4 pt-12 pb-5 overflow-hidden"
        style={{ background: "linear-gradient(150deg, #641827 0%, #7F2033 45%, #9C2A3E 100%)", zIndex: 1 }}
      >
        <div
          className="absolute w-44 h-44 rounded-full pointer-events-none"
          style={{ background: "rgba(255,255,255,0.06)", top: "-50px", right: "-30px" }}
        />
        <div
          className="absolute w-24 h-24 rounded-full pointer-events-none"
          style={{ background: "rgba(255,255,255,0.04)", bottom: "-45px", left: "-20px" }}
        />

        <div className="relative flex items-center gap-3">
          <button
            onClick={goBack}
            aria-label="Voltar"
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all active:scale-90"
            style={{ background: "rgba(255,255,255,0.14)" }}
          >
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>

          <div>
            <h1
              className="text-[20px] font-extrabold text-white leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.02em" }}
            >
              Telefones Úteis
            </h1>
            <p className="text-[12px] mt-0.5" style={{ color: "rgba(255,255,255,0.68)" }}>
              Contatos de emergência e proteção animal
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-[1] px-4 pt-4 pb-8 space-y-4">
        <div
          className="rounded-xl px-3.5 py-3 flex items-start gap-3"
          style={{ background: "#FFF7ED", border: "1px solid #FED7AA" }}
        >
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#FFEDD5" }}>
            <Siren className="h-4 w-4" style={{ color: "#C2410C" }} />
          </div>
          <div>
            <p className="text-[12px] font-bold" style={{ color: "#9A3412" }}>Precisa de atendimento imediato?</p>
            <p className="text-[11px] leading-relaxed mt-0.5" style={{ color: "#C2410C" }}>
              Em situações de risco, ligue diretamente para o serviço responsável.
            </p>
          </div>
        </div>

        {categories.map(cat => (
          <section
            key={cat.title}
            className="bg-white rounded-xl overflow-hidden"
            style={{ border: "1px solid #E2E8F0", boxShadow: "0 3px 14px rgba(15,23,42,0.07)" }}
          >
            <div className={`flex items-center gap-2.5 px-3.5 py-3 ${cat.bg}`}>
              <h2 className={`text-[12px] font-extrabold uppercase tracking-wider ${cat.color}`}>
                {cat.title}
              </h2>
              <span className={`ml-auto text-[10px] font-bold ${cat.color}`}>
                {cat.phones.length} contatos
              </span>
            </div>

            <div className="px-2">
              {cat.phones.map((p, i) => (
                <React.Fragment key={p.name}>
                  <div className="flex items-center gap-3 py-3 px-1.5">
                    <div className={`w-9 h-9 rounded-full ${cat.bg} flex items-center justify-center shrink-0`}>
                      <Phone className={`h-4 w-4 ${cat.iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-bold text-foreground truncate">{p.name}</p>
                      <p className={`text-[11px] font-semibold mt-0.5 ${cat.color}`}>{p.number}</p>
                    </div>
                    <a
                      href={`tel:${p.number.replace(/[^\d+]/g, "")}`}
                      aria-label={`Ligar para ${p.name}`}
                      className={`h-9 px-3 rounded-xl ${cat.bg} ${cat.color} flex items-center justify-center gap-1.5 text-[11px] font-bold transition-all active:scale-95`}
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      Ligar
                    </a>
                  </div>
                  {i < cat.phones.length - 1 && <Divider className="my-0" />}
                </React.Fragment>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

// ─── TELA DE DETALHE DE SOLICITAÇÃO ──────────────────────────────────────────

// Descrições e informações extras por tipo de ocorrência
const REQUEST_TYPE_DETAIL: Record<string, {
  gradient: [string, string];
  icon: React.ReactNode;
  summary: string;
  guidance: string;
}> = {
  "Denúncia": {
    gradient: ["#7F1D1D", "#DC2626"],
    icon: <AlertTriangle className="h-5 w-5 text-white" />,
    summary: "Denúncia encaminhada à rede de proteção animal para verificação das informações e adoção das providências cabíveis.",
    guidance: "Se houver risco imediato para pessoas ou animais, entre em contato com o serviço de emergência.",
  },
  "Desaparecido": {
    gradient: ["#9A3412", "#F97316"],
    icon: <Search className="h-5 w-5 text-white" />,
    summary: "Alerta de desaparecimento publicado para ampliar o alcance da busca na região informada.",
    guidance: "Mantenha seus dados de contato atualizados e registre qualquer nova informação sobre o animal.",
  },
  "Encontrado": {
    gradient: ["#14532D", "#00A651"],
    icon: <Check className="h-5 w-5 text-white" />,
    summary: "Registro de animal encontrado disponível para cruzamento com cadastros de animais desaparecidos.",
    guidance: "Antes da entrega, confirme características particulares que somente o tutor responsável conheça.",
  },
};

function RequestDetailScreen({ navigate, goBack, params }: NavProps) {
  const request = params?.r ?? {
    id: "0000", type: "Denúncia", title: "Ocorrência", location: "Palmas, TO",
    date: "01/06/2026", status: "analysis",
  };
  const typeConfig = REQUEST_TYPE_CONFIG[request.type] ?? { color: PS.gray500, bg: PS.gray100, icon: <FileText className="h-4 w-4 text-white" />, iconBg: PS.gray400 };
  const detail = REQUEST_TYPE_DETAIL[request.type] ?? REQUEST_TYPE_DETAIL["Denúncia"];
  const status = REQUEST_STATUS_CONFIG[request.status] ?? REQUEST_STATUS_CONFIG.open;

  const handleShareRequest = () => {
    if (navigator.share) {
      navigator.share({ title: `${request.type} #${request.id}`, text: request.title }).catch(() => undefined);
    }
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F3F6FA" }}>
      <header className="relative px-4 pt-12 pb-6 overflow-hidden" style={{ background: `linear-gradient(145deg, ${detail.gradient[0]} 0%, ${detail.gradient[1]} 100%)` }}>
        <div className="absolute -top-20 -right-14 w-52 h-52 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.09)" }} />
        <div className="absolute -bottom-20 left-12 w-40 h-40 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }} />

        <div className="relative grid grid-cols-[40px_1fr_40px] items-center gap-3 mb-5">
          <button onClick={goBack} aria-label="Voltar" className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-[16px] font-extrabold text-white text-center truncate" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
            Detalhes da solicitação
          </h1>
          <button onClick={handleShareRequest} aria-label="Compartilhar solicitação" className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <Share2 className="h-[17px] w-[17px]" />
          </button>
        </div>

        <div className="relative">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-white/70">{request.type}</span>
            <span className="w-1 h-1 rounded-full bg-white/35" />
            <span className="text-[9px] font-bold text-white/70">Protocolo #{request.id}</span>
          </div>
          <h2 className="text-[20px] font-extrabold text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.02em" }}>{request.title}</h2>
        </div>
      </header>

      <main className="flex-1 px-4 py-4 pb-10 space-y-4">
        {/* Situação atual */}
        <section className="rounded-xl p-4" style={{ background: status.bg, border: `1px solid ${status.color}24`, boxShadow: "0 4px 14px rgba(15,35,66,0.05)" }}>
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.1em]" style={{ color: status.color }}>Situação atual</p>
            <h2 className="text-[15px] font-extrabold mt-0.5" style={{ color: "#26364A" }}>{status.label}</h2>
          </div>
          <p className="text-[11px] leading-relaxed mt-3" style={{ color: "#5D6D7F" }}>{status.description}</p>
        </section>

        {/* Informações essenciais */}
        <section>
          <h2 className="text-[16px] font-extrabold mb-3" style={{ color: "#172033", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Informações do registro</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: "Protocolo", value: `#${request.id}`, icon: <FileText className="h-4 w-4" /> },
              { label: "Data", value: request.date, icon: <Calendar className="h-4 w-4" /> },
              { label: "Tipo", value: request.type, icon: <Shield className="h-4 w-4" /> },
              { label: "Cidade", value: "Palmas, TO", icon: <MapPin className="h-4 w-4" /> },
            ].map(item => (
              <div key={item.label} className="bg-white rounded-xl p-3 flex items-center gap-2.5" style={{ border: "1px solid #DFE6EF" }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: typeConfig.bg, color: typeConfig.color }}>{item.icon}</div>
                <div className="min-w-0">
                  <p className="text-[8px] font-bold uppercase tracking-wide" style={{ color: "#95A2B1" }}>{item.label}</p>
                  <p className="text-[11px] font-extrabold truncate mt-0.5" style={{ color: "#304054" }}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Resumo */}
        <section className="bg-white rounded-xl overflow-hidden" style={{ border: "1px solid #DFE6EF", boxShadow: "0 3px 12px rgba(15,35,66,0.04)" }}>
          <div className="px-4 py-3" style={{ borderBottom: "1px solid #EDF1F5" }}>
            <h2 className="text-[12px] font-extrabold" style={{ color: "#304054" }}>Sobre a solicitação</h2>
          </div>
          <p className="px-4 py-3.5 text-[12px] leading-relaxed" style={{ color: "#617084" }}>{detail.summary}</p>
        </section>

        {/* Localização */}
        <button onClick={() => navigate("map", { requestId: request.id, location: request.location })} className="w-full bg-white rounded-xl p-3.5 flex items-center gap-3 text-left transition-all active:scale-[0.985]" style={{ border: "1px solid #DFE6EF", boxShadow: "0 3px 12px rgba(15,35,66,0.04)" }}>
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: typeConfig.bg, color: typeConfig.color }}><MapPin className="h-5 w-5" /></div>
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-wide" style={{ color: "#96A2B1" }}>Local informado</p>
            <p className="text-[13px] font-extrabold truncate mt-0.5" style={{ color: "#304054" }}>{request.location}</p>
          </div>
          <span className="flex items-center gap-0.5 text-[9px] font-extrabold" style={{ color: typeConfig.color }}>Ver mapa <ChevronRight className="h-3 w-3" /></span>
        </button>

        {/* Orientação */}
        <section className="rounded-xl p-3.5" style={{ background: "#EFF6FF", border: "1px solid #D5E7FA" }}>
          <div>
            <p className="text-[11px] font-extrabold" style={{ color: "#1E4F91" }}>Orientação</p>
            <p className="text-[10px] leading-relaxed mt-1" style={{ color: "#4770A7" }}>{detail.guidance}</p>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button onClick={handleShareRequest} className="h-11 rounded-xl flex items-center justify-center gap-2 text-[11px] font-extrabold" style={{ background: "#E8F0FB", color: "#0066CC" }}><Share2 className="h-4 w-4" /> Compartilhar</button>
          <button className="h-11 rounded-xl flex items-center justify-center gap-2 text-[11px] font-extrabold" style={{ background: "#FFFFFF", color: "#475569", border: "1px solid #DDE5EF" }}><MessageSquare className="h-4 w-4" /> Atendimento</button>
        </div>
      </main>
    </div>
  );
}

function EditProfileScreen({ navigate, goBack }: NavProps) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSaveProfile = () => {
    setSaving(true);
    setSaved(false);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 1000);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB]">
      <header className="relative overflow-hidden bg-gradient-to-br from-[#002952] via-[#003D7A] to-[#0066CC] px-4 pb-16 pt-11">
        <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full border border-white/10" />
        <div className="relative grid grid-cols-[44px_1fr_44px] items-center">
          <button onClick={goBack} aria-label="Voltar" className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white active:scale-90">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="text-center">
            <h1 className="text-[16px] font-extrabold text-white">Editar perfil</h1>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-blue-200">Minha conta</p>
          </div>
        </div>
      </header>

      <main className="-mt-11 flex-1 space-y-4 px-4 pb-10">
        <section className="relative rounded-2xl border border-[#DCE5F0] bg-white p-4 shadow-[0_10px_28px_rgba(0,41,82,0.12)]">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-[76px] w-[76px] border-4 border-white shadow-[0_5px_16px_rgba(15,35,66,0.15)]">
                <AvatarFallback className="bg-[#E8F0FB] text-[22px] font-extrabold text-[#0066CC]">IS</AvatarFallback>
              </Avatar>
              <button aria-label="Alterar foto" className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-xl border-2 border-white bg-[#00A651] text-white shadow-sm active:scale-90">
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-[16px] font-extrabold text-[#172235]">Isaac Souza</h2>
              <p className="mt-0.5 truncate text-[10px] text-[#7B899A]">isaac.souza@email.com</p>
              <button className="mt-2 text-[10px] font-extrabold text-[#0066CC]">Escolher nova foto</button>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E1E8F0] bg-white p-4 shadow-[0_4px_16px_rgba(15,35,66,0.04)]">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8F0FB] text-[#0066CC]"><User className="h-4 w-4" /></div>
            <div>
              <h2 className="text-[13px] font-extrabold text-[#304054]">Dados pessoais</h2>
              <p className="text-[9px] text-[#8A97A9]">Informações de identificação</p>
            </div>
          </div>
          <div className="space-y-4">
            <Input label="Nome completo" defaultValue="Isaac Souza" leftIcon={<User className="h-4 w-4" />} />
            <div>
              <Input label="CPF" defaultValue="000.000.000-00" disabled leftIcon={<Shield className="h-4 w-4" />} />
              <p className="mt-1.5 px-1 text-[9px] text-[#94A3B8]">O CPF não pode ser alterado pelo aplicativo.</p>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E1E8F0] bg-white p-4 shadow-[0_4px_16px_rgba(15,35,66,0.04)]">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8F0FB] text-[#0066CC]"><Mail className="h-4 w-4" /></div>
            <div>
              <h2 className="text-[13px] font-extrabold text-[#304054]">Contato e localização</h2>
              <p className="text-[9px] text-[#8A97A9]">Mantenha seus dados atualizados</p>
            </div>
          </div>
          <div className="space-y-4">
            <Input label="E-mail" defaultValue="isaac.souza@email.com" leftIcon={<Mail className="h-4 w-4" />} />
            <Input label="Telefone" defaultValue="(63) 9 8765-4321" leftIcon={<Phone className="h-4 w-4" />} />
            <Input label="Cidade" defaultValue="Palmas, TO" leftIcon={<MapPin className="h-4 w-4" />} />
          </div>
        </section>

        <section className="rounded-2xl border border-[#E1E8F0] bg-white p-4 shadow-[0_4px_16px_rgba(15,35,66,0.04)]">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#F97316]"><Lock className="h-4 w-4" /></div>
            <div>
              <h2 className="text-[13px] font-extrabold text-[#304054]">Segurança</h2>
              <p className="text-[9px] text-[#8A97A9]">Preencha somente se desejar trocar a senha</p>
            </div>
          </div>
          <div className="space-y-4">
            <Input label="Senha atual" type="password" placeholder="••••••••" leftIcon={<Lock className="h-4 w-4" />} />
            <Input label="Nova senha" type="password" placeholder="Mínimo de 8 caracteres" leftIcon={<Lock className="h-4 w-4" />} />
            <Input label="Confirmar nova senha" type="password" placeholder="Repita a nova senha" leftIcon={<Lock className="h-4 w-4" />} />
          </div>
        </section>

        {saved && (
          <div className="flex items-center gap-2.5 rounded-xl border border-[#BBE5CC] bg-[#F0FDF4] p-3 text-[10px] font-bold text-[#15803D]">
            <CheckCircle2 className="h-4 w-4" />
            Perfil atualizado com sucesso.
          </div>
        )}

        <button onClick={handleSaveProfile} disabled={saving} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#0066CC] text-[13px] font-extrabold text-white shadow-[0_8px_20px_rgba(0,102,204,0.25)] transition-all active:scale-[0.98] disabled:opacity-60">
          {saving ? <><LoadingSpinner className="text-white/80" /> Salvando alterações...</> : <><Check className="h-4 w-4" /> Salvar alterações</>}
        </button>
      </main>
    </div>
  );
}

function ProfileSubpageHeader({ title, subtitle, icon, goBack, action }: { title: string; subtitle: string; icon: React.ReactNode; goBack: () => void; action?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-[#002952] via-[#003D7A] to-[#0066CC] px-4 pb-5 pt-11">
      <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full border border-white/10" />
      <div className="absolute -bottom-20 left-16 h-36 w-36 rounded-full bg-white/5" />
      <div className="relative flex items-center gap-3">
        <button onClick={goBack} aria-label="Voltar" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white active:scale-90">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/12 text-white">{icon}</div>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[17px] font-extrabold tracking-[-0.02em] text-white">{title}</h1>
          <p className="mt-0.5 truncate text-[9px] font-semibold uppercase tracking-[0.1em] text-blue-200">{subtitle}</p>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}

function SettingsScreen({ navigate, goBack }: NavProps) {
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  const [sms, setSms] = useState(false);
  const [location, setLocation] = useState(true);
  const [anonymous, setAnonymous] = useState(false);
  const [cacheCleared, setCacheCleared] = useState(false);

  const sections = [
    {
      title: "Notificações",
      subtitle: "Escolha como deseja receber novidades",
      icon: <Bell className="h-4 w-4" />,
      color: "#0066CC",
      bg: "#E8F0FB",
      items: [
        { label: "Notificações no celular", sub: "Atualizações importantes em tempo real", value: push, onChange: setPush },
        { label: "E-mail", sub: "Resumos e comunicados da plataforma", value: email, onChange: setEmail },
        { label: "SMS", sub: "Somente alertas urgentes", value: sms, onChange: setSms },
      ],
    },
    {
      title: "Privacidade",
      subtitle: "Controle seus dados e permissões",
      icon: <Shield className="h-4 w-4" />,
      color: "#00A651",
      bg: "#DCFCE7",
      items: [
        { label: "Compartilhar localização", sub: "Exibir serviços e alertas próximos", value: location, onChange: setLocation },
        { label: "Denúncias anônimas", sub: "Ocultar meus dados por padrão", value: anonymous, onChange: setAnonymous },
      ],
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB]">
      <ProfileSubpageHeader title="Configurações" subtitle="Preferências do aplicativo" icon={<Settings className="h-5 w-5" />} goBack={goBack} />
      <main className="flex-1 space-y-5 px-4 py-4 pb-10">
        {sections.map(section => (
          <section key={section.title}>
            <div className="mb-2.5 flex items-center gap-2.5 px-1">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: section.bg, color: section.color }}>{section.icon}</div>
              <div>
                <h2 className="text-[12px] font-extrabold text-[#304054]">{section.title}</h2>
                <p className="text-[9px] text-[#8A97A9]">{section.subtitle}</p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#E1E8F0] bg-white shadow-[0_4px_16px_rgba(15,35,66,0.04)]">
              {section.items.map((item, index) => (
                <div key={item.label} className={`flex items-center gap-3 px-4 py-3.5 ${index ? "border-t border-[#EDF1F5]" : ""}`}>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-extrabold text-[#304054]">{item.label}</p>
                    <p className="mt-0.5 text-[9px] leading-relaxed text-[#8A97A9]">{item.sub}</p>
                  </div>
                  <Switch checked={item.value} onCheckedChange={item.onChange} />
                </div>
              ))}
            </div>
          </section>
        ))}

        <section>
          <p className="mb-2.5 px-1 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8A97A9]">Dados e documentos</p>
          <div className="overflow-hidden rounded-2xl border border-[#E1E8F0] bg-white shadow-[0_4px_16px_rgba(15,35,66,0.04)]">
            <button onClick={() => setCacheCleared(true)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-[#F8FAFC]">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]"><Trash2 className="h-4 w-4" /></div>
              <div className="flex-1"><p className="text-[12px] font-extrabold text-[#304054]">Limpar cache</p><p className="mt-0.5 text-[9px] text-[#8A97A9]">{cacheCleared ? "Cache limpo com sucesso" : "Libere dados temporários do aplicativo"}</p></div>
              {cacheCleared ? <CheckCircle2 className="h-4 w-4 text-[#00A651]" /> : <ChevronRight className="h-4 w-4 text-[#B0BBC8]" />}
            </button>
            {[
              { label: "Política de privacidade", icon: <Shield className="h-4 w-4" /> },
              { label: "Termos de uso", icon: <FileText className="h-4 w-4" /> },
            ].map(item => (
              <button key={item.label} className="flex w-full items-center gap-3 border-t border-[#EDF1F5] px-4 py-3.5 text-left active:bg-[#F8FAFC]">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1F5F9] text-[#64748B]">{item.icon}</div>
                <p className="flex-1 text-[12px] font-extrabold text-[#304054]">{item.label}</p>
                <ChevronRight className="h-4 w-4 text-[#B0BBC8]" />
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function NotificationsScreen({ navigate, goBack }: NavProps) {
  const [readIds, setReadIds] = useState<string[]>([]);
  const [filter, setFilter] = useState("all");
  const notifications = [
    { id: "n1", date: "Hoje", kind: "requests", icon: <CheckCircle className="h-[18px] w-[18px]" />, color: "#00A651", bg: "#DCFCE7", title: "Novo avistamento registrado", body: "O alerta do animal desaparecido #2298 recebeu uma atualização.", time: "14:35" },
    { id: "n2", date: "Hoje", kind: "news", icon: <Megaphone className="h-[18px] w-[18px]" />, color: "#0066CC", bg: "#E8F0FB", title: "Vacinação gratuita", body: "A campanha antirrábica acontece em Palmas no dia 22 de junho.", time: "10:00" },
    { id: "n3", date: "Ontem", kind: "alerts", icon: <AlertTriangle className="h-[18px] w-[18px]" />, color: "#F97316", bg: "#FFF7ED", title: "Animal encontrado perto de você", body: "Um cão com características de animal desaparecido foi localizado.", time: "16:22" },
    { id: "n4", date: "Ontem", kind: "news", icon: <Heart className="h-[18px] w-[18px]" />, color: "#EC4899", bg: "#FDF2F8", title: "Novo animal na rede", body: "Luna, uma gata de 8 meses, está aguardando um lar responsável.", time: "09:10" },
    { id: "n5", date: "Esta semana", kind: "requests", icon: <FileText className="h-[18px] w-[18px]" />, color: "#7C3AED", bg: "#F5F3FF", title: "Cadastro aprovado", body: "Seu ponto de apoio foi validado e já aparece na rede.", time: "Seg" },
  ];
  const filters = [
    { id: "all", label: "Todas" },
    { id: "requests", label: "Registros" },
    { id: "alerts", label: "Alertas" },
    { id: "news", label: "Novidades" },
  ];
  const unreadCount = notifications.filter(item => !readIds.includes(item.id)).length;
  const visible = filter === "all" ? notifications : notifications.filter(item => item.kind === filter);
  const dates = [...new Set(visible.map(item => item.date))];

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F6FA]">
      <header className="relative overflow-hidden bg-gradient-to-br from-[#002952] via-[#003D7A] to-[#0066CC] px-4 pb-7 pt-11">
        <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full border border-white/10" />
        <div className="relative flex items-center gap-3">
          <button onClick={goBack} aria-label="Voltar" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white active:scale-90"><ArrowLeft className="h-5 w-5" /></button>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-blue-200">Central de avisos</p>
            <h1 className="mt-0.5 text-[21px] font-extrabold tracking-[-0.025em] text-white">Notificações</h1>
          </div>
          {unreadCount > 0 && <button onClick={() => setReadIds(notifications.map(item => item.id))} className="rounded-xl border border-white/12 bg-white/10 px-3 py-2.5 text-[9px] font-extrabold text-white active:scale-95">Marcar lidas</button>}
        </div>

        <div className="relative mt-5 flex items-center gap-3 rounded-2xl border border-white/12 bg-white/10 p-3.5 backdrop-blur-sm">
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0066CC]">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-[#0055A8] bg-[#F97316] px-1 text-[8px] font-extrabold text-white">{unreadCount}</span>}
          </div>
          <div>
            <p className="text-[12px] font-extrabold text-white">{unreadCount ? `${unreadCount} ${unreadCount === 1 ? "aviso novo" : "avisos novos"}` : "Você está em dia"}</p>
            <p className="mt-0.5 text-[9px] text-blue-100/75">Acompanhe atualizações importantes do Pet Seguro.</p>
          </div>
        </div>
      </header>

      <main className="flex-1 pb-10">
        <div className="sticky top-0 z-10 border-b border-[#E1E8F0] bg-[#F3F6FA]/95 px-4 py-3 backdrop-blur-md">
          <div className="flex gap-2 overflow-x-auto scrollbar-none">
            {filters.map(item => {
              const selected = filter === item.id;
              return <button key={item.id} onClick={() => setFilter(item.id)} className="h-9 shrink-0 rounded-xl px-3.5 text-[10px] font-extrabold transition-all active:scale-95" style={{ background: selected ? "#0066CC" : "#FFFFFF", color: selected ? "#FFFFFF" : "#64748B", border: selected ? "1px solid #0066CC" : "1px solid #DDE5EF", boxShadow: selected ? "0 4px 12px rgba(0,102,204,0.18)" : "none" }}>{item.label}</button>;
            })}
          </div>
        </div>

        <div className="space-y-5 px-4 pt-4">
          {dates.map(date => {
            const dateItems = visible.filter(item => item.date === date);
            return (
              <section key={date}>
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <h2 className="text-[10px] font-extrabold uppercase tracking-[0.11em] text-[#64748B]">{date}</h2>
                  <span className="text-[9px] font-bold text-[#A0AAB6]">{dateItems.length}</span>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#DFE6EF] bg-white shadow-[0_5px_18px_rgba(15,35,66,0.05)]">
                  {dateItems.map((item, index) => {
                    const isRead = readIds.includes(item.id);
                    return (
                      <button key={item.id} onClick={() => setReadIds(ids => ids.includes(item.id) ? ids : [...ids, item.id])} className={`relative flex w-full items-start gap-3 px-3.5 py-4 text-left transition-colors active:bg-[#F8FAFC] ${index ? "border-t border-[#EDF1F5]" : ""}`} style={{ background: isRead ? "#FFFFFF" : `${item.color}06` }}>
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ background: item.bg, color: item.color }}>{item.icon}</div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-[12px] font-extrabold leading-snug text-[#304054]">{item.title}</p>
                            <span className="shrink-0 text-[8px] font-bold text-[#A0AAB6]">{item.time}</span>
                          </div>
                          <p className="mt-1.5 text-[10px] leading-relaxed text-[#718096]">{item.body}</p>
                        </div>
                        {!isRead && <span className="absolute bottom-4 left-[31px] h-2 w-2 rounded-full border-2 border-white" style={{ background: item.color }} />}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {!visible.length && (
            <div className="rounded-2xl border border-[#DFE6EF] bg-white px-6 py-14 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F0FB] text-[#0066CC]"><Bell className="h-6 w-6" /></div>
              <p className="mt-4 text-[13px] font-extrabold text-[#304054]">Nenhuma notificação</p>
              <p className="mt-1 text-[10px] text-[#8A97A9]">Não há avisos nesta categoria.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function HelpCenterScreen({ navigate, goBack }: NavProps) {
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const faqs = [
    { id: "1", q: "Como faço uma denúncia de maus-tratos?", a: "Na tela inicial, toque em Nova Denúncia. Informe o tipo, a localização, adicione evidências e descreva a ocorrência. Os dados são tratados com segurança." },
    { id: "2", q: "Posso fazer uma denúncia anônima?", a: "Sim. Ative a opção de anonimato durante o registro. Seus dados pessoais não serão exibidos publicamente ou compartilhados com o denunciado." },
    { id: "3", q: "Como acesso meus registros?", a: "Abra Registro e selecione o animal desejado. Você poderá consultar o perfil e editar as informações cadastradas." },
    { id: "4", q: "O aplicativo é gratuito?", a: "Sim. O Pet Seguro é um serviço público gratuito oferecido pela Secretaria da Segurança Pública do Tocantins." },
    { id: "5", q: "Como cadastro meu pet?", a: "Acesse Meus Pets, toque no botão de adicionar e preencha os dados. O cadastro facilita a identificação e a localização do animal." },
  ];
  const normalized = search.trim().toLowerCase();
  const filteredFaqs = faqs.filter(item => !normalized || item.q.toLowerCase().includes(normalized) || item.a.toLowerCase().includes(normalized));

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB]">
      <ProfileSubpageHeader title="Central de ajuda" subtitle="Dúvidas e atendimento" icon={<HelpCircle className="h-5 w-5" />} goBack={goBack} />
      <main className="flex-1 space-y-5 px-4 py-4 pb-10">
        <section className="rounded-2xl border border-[#D9E5F2] bg-[#EEF6FF] p-4">
          <h2 className="text-[15px] font-extrabold text-[#173F6B]">Como podemos ajudar?</h2>
          <p className="mt-1 text-[10px] text-[#6684A4]">Busque uma dúvida ou fale com nossa equipe.</p>
          <div className="relative mt-3 h-11 overflow-hidden rounded-xl border border-[#D7E3EF] bg-white">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A9AAD]" />
            <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar uma dúvida" className="h-full w-full bg-transparent pl-10 pr-10 text-[11px] text-[#304054] outline-none" />
            {search && <button onClick={() => setSearch("")} className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg bg-[#F1F5F9]"><X className="h-3 w-3 text-[#64748B]" /></button>}
          </div>
        </section>

        <section>
          <div className="mb-2.5 flex items-center justify-between px-1"><h2 className="text-[12px] font-extrabold text-[#304054]">Perguntas frequentes</h2><span className="text-[9px] font-bold text-[#9AA6B5]">{filteredFaqs.length} respostas</span></div>
          <div className="space-y-2.5">
            {filteredFaqs.map(item => (
              <div key={item.id} className="overflow-hidden rounded-2xl border border-[#E1E8F0] bg-white shadow-[0_3px_12px_rgba(15,35,66,0.035)]">
                <button onClick={() => setOpenItem(openItem === item.id ? null : item.id)} className="flex w-full items-center gap-3 p-4 text-left">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F0FB] text-[11px] font-extrabold text-[#0066CC]">?</div>
                  <span className="flex-1 text-[11px] font-extrabold leading-snug text-[#304054]">{item.q}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-[#8A97A9] transition-transform ${openItem === item.id ? "rotate-180" : ""}`} />
                </button>
                {openItem === item.id && <div className="border-t border-[#EDF1F5] bg-[#FAFBFD] px-4 py-3.5 text-[10px] leading-relaxed text-[#64748B]">{item.a}</div>}
              </div>
            ))}
            {!filteredFaqs.length && <div className="rounded-2xl border border-[#E1E8F0] bg-white px-5 py-10 text-center"><Search className="mx-auto h-6 w-6 text-[#A0ACBA]" /><p className="mt-3 text-[11px] font-extrabold text-[#536174]">Nenhuma resposta encontrada</p></div>}
          </div>
        </section>

      </main>
    </div>
  );
}

function AboutScreen({ navigate, goBack }: NavProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB]">
      <ProfileSubpageHeader title="Sobre o aplicativo" subtitle="Pet Seguro · SSP/TO" icon={<Info className="h-5 w-5" />} goBack={goBack} />
      <main className="flex-1 space-y-4 px-4 py-4 pb-10">
        <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#002952] via-[#003D7A] to-[#0066CC] p-5 text-white shadow-[0_12px_30px_rgba(0,41,82,0.2)]">
          <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full border border-white/10" />
          <div className="relative flex items-center gap-4">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[24px] border border-white/20 bg-white/14 shadow-inner"><PawPrint className="h-10 w-10" /></div>
            <div><p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-blue-200">Proteção animal</p><h1 className="mt-1 text-[24px] font-extrabold tracking-[-0.03em]">Pet Seguro</h1><span className="mt-2 inline-flex rounded-full bg-white/12 px-2.5 py-1 text-[8px] font-bold">Versão 1.0.0 · build 100</span></div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#D9E5F2] bg-white p-4 shadow-[0_4px_16px_rgba(15,35,66,0.04)]">
          <div className="mb-3 flex items-center gap-2.5"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8F0FB] text-[#0066CC]"><HeartHandshake className="h-4 w-4" /></div><h2 className="text-[13px] font-extrabold text-[#304054]">Nossa missão</h2></div>
          <p className="text-[11px] leading-[1.7] text-[#64748B]">O Pet Seguro conecta cidadãos, órgãos públicos e a rede de apoio para proteger animais, facilitar denúncias e ampliar o acesso à informação responsável no Tocantins.</p>
        </section>

        <section className="rounded-2xl border border-[#E1E8F0] bg-white p-4 shadow-[0_4px_16px_rgba(15,35,66,0.04)]">
          <div className="flex items-center gap-3"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FB] text-[#0066CC]"><Shield className="h-5 w-5" /></div><div><p className="text-[12px] font-extrabold text-[#304054]">SSP/TO</p><p className="mt-0.5 text-[9px] leading-relaxed text-[#8A97A9]">Secretaria da Segurança Pública<br />Governo do Estado do Tocantins</p></div><BadgeCheck className="ml-auto h-5 w-5 text-[#00A651]" /></div>
        </section>

        <section>
          <p className="mb-2.5 px-1 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#8A97A9]">Informações e documentos</p>
          <div className="overflow-hidden rounded-2xl border border-[#E1E8F0] bg-white">
            {[
              { label: "Política de privacidade", icon: <Shield className="h-4 w-4" />, color: "#0066CC", bg: "#E8F0FB" },
              { label: "Termos de uso", icon: <FileText className="h-4 w-4" />, color: "#64748B", bg: "#F1F5F9" },
              { label: "ssp.to.gov.br", icon: <Globe className="h-4 w-4" />, color: "#00A651", bg: "#DCFCE7" },
            ].map((item, index) => (
              <button key={item.label} className={`flex w-full items-center gap-3 px-4 py-3.5 text-left active:bg-[#F8FAFC] ${index ? "border-t border-[#EDF1F5]" : ""}`}>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl" style={{ background: item.bg, color: item.color }}>{item.icon}</div><p className="flex-1 text-[11px] font-extrabold text-[#304054]">{item.label}</p><ChevronRight className="h-4 w-4 text-[#B0BBC8]" />
              </button>
            ))}
          </div>
        </section>

        <div className="py-3 text-center"><p className="text-[9px] font-semibold text-[#8A97A9]">© 2026 Governo do Estado do Tocantins</p><p className="mt-1 text-[8px] text-[#A8B2BE]">Todos os direitos reservados</p></div>
      </main>
    </div>
  );
}

// ─── MAIN APP WITH BOTTOM NAV ─────────────────────────────────────────────────

// ─── ANIMAL MATCH SCREEN ─────────────────────────────────────────────────────

const MOCK_MATCH = {
  compatibility: 87,
  distanceBetween: "320 m",
  lost: MOCK_LOST[0],
  found: {
    ...MOCK_FOUND[1],
    breed: "Labrador mix",
    size: "Grande",
    color: "Dourado",
    neighborhood: "Quadra 304 Sul",
    date: "19/06/2026",
  },
};

function AnimalMatchScreen({ navigate, goBack }: NavProps) {
  const { lost, found, compatibility, distanceBetween } = MOCK_MATCH;
  const [confirmed, setConfirmed] = useState<null | "yes" | "no">(null);

  const comparisons = [
    { label: "Espécie", lostVal: lost.species, foundVal: found.species, match: lost.species === found.species },
    { label: "Porte", lostVal: lost.size, foundVal: found.size, match: lost.size === found.size },
    { label: "Cor", lostVal: lost.color, foundVal: found.color, match: false },
    { label: "Bairro", lostVal: lost.neighborhood, foundVal: found.neighborhood, match: false },
  ];

  return (
    <div className="relative flex min-h-screen flex-col bg-[#F4F7FB]">
      <HomePawTexture />
      <header className="relative z-[1] overflow-hidden bg-gradient-to-br from-[#092F61] via-[#164D9A] to-[#5130A9] px-4 pb-16 pt-12">
        <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full border border-white/10" />
        <div className="relative flex items-center gap-3">
          <button onClick={goBack} aria-label="Voltar" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white active:scale-90">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-blue-200">Análise inteligente</p>
            <h1 className="mt-0.5 text-[20px] font-extrabold tracking-[-0.025em] text-white">Possível correspondência</h1>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white">
            <Sparkles className="h-[18px] w-[18px]" />
          </div>
        </div>
      </header>

      <main className="relative z-[2] -mt-10 flex-1 space-y-4 px-4 pb-10">
        <section className="flex items-center gap-4 rounded-2xl border border-[#DCE5F2] bg-white p-4 shadow-[0_12px_30px_rgba(15,35,66,0.14)]">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#F5F3FF] shadow-[inset_0_0_0_6px_#EDE9FE]">
            <div className="text-center">
              <p className="text-[23px] font-extrabold leading-none text-[#6D28D9]">{compatibility}%</p>
              <p className="mt-1 text-[8px] font-extrabold uppercase tracking-wide text-[#8B5CF6]">similar</p>
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-extrabold text-[#26354A]">Alta compatibilidade</p>
            <p className="mt-1 text-[10px] leading-relaxed text-[#718096]">Os registros possuem características físicas e localização próximas.</p>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#EEF3FF] px-2.5 py-1 text-[9px] font-extrabold text-[#2353B3]">
              <MapPin className="h-3 w-3" /> {distanceBetween} entre os registros
            </span>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-3">
          {[
            { animal: lost, label: "Desaparecido", color: "#F97316", icon: <Search className="h-3.5 w-3.5" /> },
            { animal: found, label: "Encontrado", color: "#00A651", icon: <Check className="h-3.5 w-3.5" /> },
          ].map(item => (
            <button key={item.label} onClick={() => navigate("animal-details", { animal: item.animal })} className="overflow-hidden rounded-2xl bg-white text-left shadow-[0_5px_18px_rgba(15,35,66,0.07)] active:scale-[0.98]" style={{ border: `1px solid ${item.color}35` }}>
              <div className="relative h-36 overflow-hidden" style={{ background: item.animal.bg }}>
                {item.animal.photo ? (
                  <ImageWithFallback src={item.animal.photo} alt={`${item.label}: ${item.animal.name ?? item.animal.species}`} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-5xl">{item.animal.emoji}</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-full px-2 py-1 text-[8px] font-extrabold uppercase tracking-wide text-white" style={{ background: item.color }}>
                  {item.icon}{item.label}
                </span>
              </div>
              <div className="p-3">
                <p className="truncate text-[14px] font-extrabold text-[#26354A]">{item.animal.name ?? "Sem identificação"}</p>
                <p className="mt-0.5 truncate text-[9px] font-semibold text-[#718096]">{item.animal.breed}</p>
                <div className="mt-2 flex items-center gap-1 text-[9px] text-[#8A97A9]">
                  <MapPin className="h-3 w-3 shrink-0" style={{ color: item.color }} />
                  <span className="truncate">{item.animal.neighborhood}</span>
                </div>
              </div>
            </button>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#DFE6EF] bg-white shadow-[0_5px_18px_rgba(15,35,66,0.05)]">
          <div className="flex items-center justify-between border-b border-[#EDF1F5] px-4 py-3.5">
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#7C3AED]">Comparativo</p>
              <h2 className="mt-0.5 text-[14px] font-extrabold text-[#26354A]">Características dos registros</h2>
            </div>
            <BadgeCheck className="h-5 w-5 text-[#7C3AED]" />
          </div>
          <div className="grid grid-cols-[72px_1fr_28px_1fr] items-center gap-2 bg-[#F8FAFC] px-4 py-2 text-[8px] font-extrabold uppercase tracking-wide text-[#94A3B8]">
            <span>Campo</span><span className="text-right">Desaparecido</span><span /><span>Encontrado</span>
          </div>
          {comparisons.map((comparison, index) => (
            <div key={comparison.label} className={`grid grid-cols-[72px_1fr_28px_1fr] items-center gap-2 px-4 py-3 ${index ? "border-t border-[#EDF1F5]" : ""}`}>
              <span className="text-[10px] font-bold text-[#8A97A9]">{comparison.label}</span>
              <span className="truncate text-right text-[10px] font-extrabold text-[#3D4A5D]">{comparison.lostVal}</span>
              <span className={`flex h-6 w-6 items-center justify-center rounded-full ${comparison.match ? "bg-[#DCFCE7] text-[#00A651]" : "bg-[#FEF3C7] text-[#D97706]"}`}>
                {comparison.match ? <Check className="h-3.5 w-3.5" /> : <span className="text-[10px] font-extrabold">≈</span>}
              </span>
              <span className="truncate text-[10px] font-extrabold text-[#3D4A5D]">{comparison.foundVal}</span>
            </div>
          ))}
        </section>

        <section className="flex items-start gap-3 rounded-2xl border border-[#DDD6FE] bg-[#F5F3FF] p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#7C3AED] shadow-sm"><Sparkles className="h-4 w-4" /></div>
          <div>
            <p className="text-[11px] font-extrabold text-[#5B21B6]">Análise automática</p>
            <p className="mt-1 text-[10px] leading-relaxed text-[#6D5A94]">A semelhança é uma estimativa. Compare as fotos e confirme características que somente o tutor reconheceria.</p>
          </div>
        </section>

        {confirmed === null ? (
          <section className="rounded-2xl border border-[#DFE6EF] bg-white p-4 shadow-[0_5px_18px_rgba(15,35,66,0.05)]">
            <h2 className="text-center text-[15px] font-extrabold text-[#26354A]">É o mesmo animal?</h2>
            <p className="mt-1 text-center text-[10px] text-[#8A97A9]">Sua confirmação ajuda a aproximar o animal do tutor.</p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button onClick={() => setConfirmed("no")} className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#DDE5EF] bg-white text-[11px] font-extrabold text-[#64748B] active:scale-[0.97]">
                <X className="h-4 w-4" /> Não corresponde
              </button>
              <button onClick={() => setConfirmed("yes")} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#00A651] text-[11px] font-extrabold text-white shadow-[0_6px_16px_rgba(0,166,81,0.25)] active:scale-[0.97]">
                <Check className="h-4 w-4" /> Confirmar
              </button>
            </div>
          </section>
        ) : confirmed === "yes" ? (
          <section className="rounded-2xl border border-[#BBF7D0] bg-[#F0FDF4] p-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00A651] text-white"><CheckCircle className="h-6 w-6" /></div>
            <p className="mt-3 text-[15px] font-extrabold text-[#166534]">Correspondência confirmada</p>
            <p className="mt-1 text-[10px] leading-relaxed text-[#57906A]">Os responsáveis serão notificados para validar o reencontro com segurança.</p>
            <button onClick={goBack} className="mt-4 h-11 w-full rounded-xl bg-[#00A651] text-[11px] font-extrabold text-white">Concluir</button>
          </section>
        ) : (
          <section className="rounded-2xl border border-[#DFE6EF] bg-white p-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1F5F9] text-[#64748B]"><X className="h-6 w-6" /></div>
            <p className="mt-3 text-[14px] font-extrabold text-[#304054]">Correspondência descartada</p>
            <p className="mt-1 text-[10px] text-[#8A97A9]">O sistema continuará procurando outras possibilidades.</p>
            <button onClick={goBack} className="mt-4 h-11 w-full rounded-xl bg-[#0066CC] text-[11px] font-extrabold text-white">Voltar à lista</button>
          </section>
        )}
      </main>
    </div>
  );
}

// ─── REPORT SIGHTING ─────────────────────────────────────────────────────────

function ReportSightingScreen({ navigate, goBack, params }: NavProps) {
  const animal: AnimalRecord = params?.animal ?? MOCK_LOST[0];
  const isLost = animal.type === "lost";
  const accentColor = isLost ? "#F97316" : "#00A651";
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); }, 1500);
  };

  if (done) {
    return (
      <div className="flex flex-col min-h-screen bg-background items-center justify-center px-8 text-center gap-6">
        <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "#F0FDF4" }}>
          <CheckCircle className="h-10 w-10 text-green-500" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Avistamento registrado!</h2>
          <p className="text-sm text-gray-500 mt-2">O tutor e a equipe da SSP/TO foram notificados. Muito obrigado pela colaboração!</p>
        </div>
        <Button className="w-full" size="lg" onClick={goBack}>Voltar aos detalhes</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="px-5 pt-12 pb-5" style={{ background: accentColor === "#F97316" ? "linear-gradient(135deg, #C2410C, #F97316)" : "linear-gradient(135deg, #006431, #00A651)" }}>
        <div className="flex items-center gap-3">
          <button onClick={goBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <div>
            <h1 className="text-white font-bold text-lg">Informar Avistamento</h1>
            <p className="text-white/70 text-xs">
              {animal.name ? `Vi ${animal.name}!` : "Registre onde você viu este animal"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 pb-8 space-y-5" style={{ scrollbarWidth: "none" }}>
        {/* Animal mini card */}
        <div className="flex items-center gap-3 p-3 bg-white rounded-xl" style={{ border: "1px solid #F0F2F5" }}>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0" style={{ background: animal.bg }}>
            {animal.emoji}
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-900">{animal.name ?? "Animal sem nome"}</p>
            <p className="text-xs text-gray-500">{animal.species} · {animal.breed}</p>
          </div>
          <div className="ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: isLost ? "#FFF7ED" : "#F0FDF4", color: accentColor }}>
            {isLost ? "PERDIDO" : "ENCONTRADO"}
          </div>
        </div>

        {/* Location */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Onde você viu este animal?</p>
          <div className="h-40 rounded-xl relative overflow-hidden mb-3 border-2 border-dashed" style={{ borderColor: accentColor, background: "#E8F4F8" }}>
            <div className="absolute inset-0" style={{
              backgroundImage: "repeating-linear-gradient(0deg,#d0e8f0 0,#d0e8f0 1px,transparent 1px,transparent 25px),repeating-linear-gradient(90deg,#d0e8f0 0,#d0e8f0 1px,transparent 1px,transparent 25px)",
            }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-10 h-10 rounded-full mx-auto mb-1 flex items-center justify-center" style={{ background: accentColor }}>
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <p className="text-xs font-medium" style={{ color: accentColor }}>Toque para marcar o local</p>
              </div>
            </div>
          </div>
          <Input label="Endereço / Bairro" placeholder="Ex: Jardim Aureny III, Palmas/TO" leftIcon={<MapPin className="h-4 w-4" />} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Input label="Data do avistamento" placeholder="DD/MM/AAAA" leftIcon={<Calendar className="h-4 w-4" />} />
          <Input label="Horário" placeholder="HH:MM" leftIcon={<Clock className="h-4 w-4" />} />
        </div>

        {/* Photo */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Foto (opcional, mas recomendada)</p>
          <button className="w-full h-32 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2" style={{ borderColor: accentColor, background: isLost ? "#FFF7ED" : "#F0FDF4" }}>
            <Camera className="h-6 w-6" style={{ color: accentColor }} />
            <p className="text-xs font-medium" style={{ color: accentColor }}>Adicionar foto do avistamento</p>
          </button>
        </div>

        <Textarea label="Observações" placeholder="Descreva a situação do animal, comportamento, se estava com alguém, etc." rows={3} />

        <div className="p-3 rounded-xl flex items-center gap-2" style={{ background: "#F0F4F8" }}>
          <Shield className="h-4 w-4 text-gray-400 shrink-0" />
          <p className="text-xs text-gray-500">Seu avistamento será verificado e notificará automaticamente o tutor cadastrado.</p>
        </div>

        <Button
          className="w-full"
          size="lg"
          loading={loading}
          style={{ background: accentColor }}
          onClick={handleSubmit}
        >
          <Eye className="h-5 w-5" />
          Registrar Avistamento
        </Button>
      </div>
    </div>
  );
}

// ─── MEUS PETS MODULE ────────────────────────────────────────────────────────

interface Pet {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: string;
  sex: string;
  color: string;
  weight: string;
  birthday: string;
  emoji: string;
  bg: string;
  photo?: string;       // imagem real do pet (importada como módulo ES)
  vaccinated: boolean;
  castrated: boolean;
  microchip: string;
  vet: string;
  notes: string;
  missing?: boolean;
}

const MY_PETS_INITIAL: Pet[] = [
  {
    id: "p1", name: "Romeu", species: "Gato", breed: "SRD",
    age: "2 anos", sex: "Macho", color: "Preto", weight: "4 kg",
    birthday: "14/03/2023", emoji: "🐈‍⬛",
    bg: "linear-gradient(145deg,#1E293B,#334155)",
    photo: petImg13,
    vaccinated: true, castrated: true, microchip: "",
    vet: "",
    notes: "Gato calmo e independente. Adora sol e sonecas longas.",
    missing: true,
  },
  {
    id: "p2", name: "Bob", species: "Cão", breed: "Pinscher",
    age: "8 meses", sex: "Macho", color: "Preto e fogo", weight: "3 kg",
    birthday: "10/10/2025", emoji: "🐕",
    bg: "linear-gradient(145deg,#292524,#44403C)",
    photo: petImg14,
    vaccinated: true, castrated: false, microchip: "",
    vet: "",
    notes: "Muito esperto e curioso. Adora brincar e fazer novas amizades.",
  },
];

function PetCard({ pet, onPress }: { pet: Pet; onPress: () => void }) {
  const cardAccent = pet.missing ? "#F97316" : "#008447";
  const careItems = [
    { label: "Vacina", value: pet.vaccinated ? "Em dia" : "Pendente", active: pet.vaccinated, icon: <Shield className="h-3.5 w-3.5" /> },
    { label: "Castração", value: pet.castrated ? "Realizada" : "Não realizada", active: pet.castrated, icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
    { label: "Microchip", value: pet.microchip ? "Cadastrado" : "Não cadastrado", active: !!pet.microchip, icon: <BadgeCheck className="h-3.5 w-3.5" /> },
  ];

  return (
    <button onClick={onPress} className="w-full text-left transition-all active:scale-[0.97]">
      <article
        className="relative aspect-square overflow-hidden rounded-2xl bg-white"
        style={{
          border: `2px solid ${pet.missing ? "#F97316" : "#D9E4DF"}`,
          boxShadow: pet.missing ? "0 7px 20px rgba(249,115,22,0.18)" : "0 7px 20px rgba(15,50,38,0.11)",
          background: pet.bg,
        }}
      >
        {pet.photo ? (
          <ImageWithFallback src={pet.photo} alt={`Foto de ${pet.name}`} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-6xl">{pet.emoji}</div>
        )}
        <div className={`absolute inset-0 ${pet.missing ? "bg-gradient-to-t from-[#431407]/95 via-[#7C2D12]/5 to-black/10" : "bg-gradient-to-t from-[#061B13]/95 via-[#061B13]/5 to-black/10"}`} />

        {pet.missing && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-[#F97316] px-2 py-1 text-[8px] font-extrabold uppercase tracking-wide text-white shadow-sm">
            Desaparecido
          </span>
        )}
        <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-black/20 text-white backdrop-blur-md">
          <ChevronRight className="h-4 w-4" />
        </span>

        <div className="absolute inset-x-0 bottom-0 p-3">
          <h3 className="truncate text-[19px] font-extrabold leading-none text-white" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.025em" }}>{pet.name}</h3>
          <p className="mt-1 truncate text-[9px] font-semibold text-white/70">{pet.breed} · {pet.age}</p>
          <div className="mt-2 flex items-center gap-1.5">
          {careItems.map(item => (
            <span
              key={item.label}
              title={`${item.label}: ${item.value}`}
              aria-label={`${item.label}: ${item.value}`}
              className="flex h-6 w-6 items-center justify-center rounded-lg border backdrop-blur-md"
              style={{
                background: item.active ? `${cardAccent}D1` : "rgba(255,255,255,0.16)",
                borderColor: item.active ? `${cardAccent}66` : "rgba(255,255,255,0.18)",
                color: "#FFFFFF",
              }}
            >
              {item.icon}
            </span>
          ))}
          </div>
        </div>
      </article>
    </button>
  );
}

function MyPetsScreen({ navigate }: NavProps) {
  const [pets] = useState<Pet[]>(MY_PETS_INITIAL);

  return (
    <div className="relative flex flex-col min-h-screen" style={{ background: "#F3F7F5" }}>
      <HomePawTexture />

      <header
        className="relative z-[1] px-4 pt-12 pb-6 overflow-hidden"
        style={{ background: "linear-gradient(145deg, #043D2C 0%, #00613A 54%, #008F4C 100%)" }}
      >
        <div className="absolute -top-20 -right-16 w-56 h-56 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.08)" }} />
        <div className="absolute -bottom-16 left-12 w-36 h-36 rounded-full" style={{ background: "rgba(255,255,255,0.04)" }} />

        <div className="relative">
          <div>
            <h1 className="text-[25px] font-extrabold text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.03em" }}>Meus Pets</h1>
            <p className="text-[11px] mt-1.5" style={{ color: "rgba(255,255,255,0.68)" }}>Identificação, saúde e cuidados em um só lugar</p>
          </div>
        </div>
      </header>

      <main className="relative z-[2] flex-1 px-4 pt-5 pb-24">
        {pets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 rounded-xl flex items-center justify-center mb-5" style={{ background: "#E6F6ED", color: "#008447" }}><PawPrint className="h-9 w-9" /></div>
            <p className="text-[18px] font-extrabold" style={{ color: "#1C3029", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Nenhum pet cadastrado</p>
            <p className="text-[12px] mt-2 mb-6 max-w-[240px] leading-relaxed" style={{ color: "#75857F" }}>Cadastre seu primeiro pet para manter identificação e dados de saúde sempre à mão.</p>
            <button onClick={() => navigate("my-pet-form")} className="h-11 px-6 rounded-xl text-[12px] font-extrabold text-white" style={{ background: "#008447" }}>Cadastrar primeiro pet</button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3 mb-3">
              <h2 className="text-[17px] font-extrabold" style={{ color: "#1A2C26", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Companheiros cadastrados</h2>
              <span className="shrink-0 text-[11px] font-extrabold px-2.5 py-1 rounded-full" style={{ color: "#007A3D", background: "#E3F5EB" }}>
                {pets.length} {pets.length === 1 ? "pet" : "pets"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {pets.map(pet => (
                <PetCard key={pet.id} pet={pet} onPress={() => navigate("my-pet-details", { pet })} />
              ))}
            </div>

            <button
              onClick={() => navigate("my-pet-form")}
              className="w-full h-12 rounded-xl mt-3 flex items-center justify-center gap-2 text-[11px] font-extrabold transition-all active:scale-[0.98]"
              style={{ background: "rgba(255,255,255,0.68)", border: "1px dashed #9FCDB6", color: "#007A3D" }}
            >
              <Plus className="h-4 w-4" /> Adicionar outro pet
            </button>

            <div className="mt-5 rounded-xl p-3.5 flex items-center gap-3" style={{ background: "#FFF8E8", border: "1px solid #F5DFAF" }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#FFEDC2", color: "#B56700" }}><BadgeCheck className="h-4 w-4" /></div>
              <div>
                <p className="text-[11px] font-extrabold" style={{ color: "#754500" }}>Identificação reforça a proteção</p>
                <p className="text-[9px] leading-relaxed mt-0.5" style={{ color: "#9A650F" }}>Adicione o número do microchip para facilitar reencontros.</p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function MyPetDetailsScreen({ navigate, goBack, params }: NavProps) {
  const pet: Pet = params?.pet ?? MY_PETS_INITIAL[0];
  const missingProfile = pet.missing ? MOCK_LOST.find(animal => animal.name === pet.name) : undefined;

  const healthItems = [
    { label: "Vacinas", value: pet.vaccinated, positive: "Em dia", negative: "Pendente", icon: <Shield className="h-5 w-5" /> },
    { label: "Castração", value: pet.castrated, positive: "Realizada", negative: "Não realizada", icon: <CheckCircle2 className="h-5 w-5" /> },
    { label: "Microchip", value: !!pet.microchip, positive: "Cadastrado", negative: "Não cadastrado", icon: <BadgeCheck className="h-5 w-5" /> },
  ];

  const profileItems = [
    { label: "Espécie", value: pet.species, icon: <PawPrint className="h-4 w-4" /> },
    { label: "Sexo", value: pet.sex, icon: <User className="h-4 w-4" /> },
    { label: "Nascimento", value: pet.birthday, icon: <Calendar className="h-4 w-4" /> },
    { label: "Cor", value: pet.color, icon: <Droplets className="h-4 w-4" /> },
    { label: "Peso", value: pet.weight, icon: <Gauge className="h-4 w-4" /> },
    { label: "Raça", value: pet.breed, icon: <Star className="h-4 w-4" /> },
  ];

  const handleSharePet = () => {
    if (navigator.share) {
      navigator.share({ title: `${pet.name} — Meu pet`, text: `Conheça ${pet.name}, meu pet.` }).catch(() => undefined);
    }
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ background: pet.missing ? "#FFF7ED" : "#F3F7F5" }}>
      <header
        className="relative z-10 px-4 pt-12 pb-4 overflow-hidden"
        style={{ background: pet.missing ? "linear-gradient(145deg, #9A3412 0%, #C2410C 55%, #F97316 100%)" : "linear-gradient(145deg, #043D2C 0%, #00613A 55%, #008F4C 100%)" }}
      >
        <div className="absolute -top-16 -right-12 w-40 h-40 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.09)" }} />
        <div className="relative flex items-center gap-3">
          <button onClick={goBack} aria-label="Voltar" className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em]" style={{ color: pet.missing ? "#FED7AA" : "#8BE7B8" }}>{pet.missing ? "Alerta ativo" : "Perfil cadastrado"}</p>
            <h1 className="text-[18px] font-extrabold text-white truncate" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Meu pet</h1>
          </div>
          <button onClick={() => navigate("my-pet-form", { pet })} aria-label="Editar pet" className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <Edit2 className="h-[17px] w-[17px]" />
          </button>
          <button onClick={handleSharePet} aria-label="Compartilhar pet" className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <Share2 className="h-[17px] w-[17px]" />
          </button>
        </div>
      </header>

      <section className="relative h-[250px] shrink-0 overflow-hidden" style={{ background: pet.bg }}>
        {pet.photo ? (
          <ImageWithFallback src={pet.photo} alt={`Foto de ${pet.name}`} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[96px]">{pet.emoji}</div>
        )}
        <div className="absolute inset-0" style={{ background: pet.missing ? "linear-gradient(180deg, transparent 38%, rgba(67,20,7,0.88) 100%)" : "linear-gradient(180deg, transparent 38%, rgba(5,30,21,0.82) 100%)" }} />
        {pet.missing && (
          <span className="absolute left-4 top-4 rounded-full bg-[#F97316] px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-wide text-white shadow-lg">
            Desaparecido
          </span>
        )}
        <div className="absolute left-4 right-4 bottom-5 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-[28px] font-extrabold text-white leading-none truncate" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.03em" }}>{pet.name}</h2>
          </div>
        </div>
      </section>

      <main className="flex-1 px-4 pt-4 pb-28 space-y-5">
        {pet.missing && missingProfile && (
          <button
            onClick={() => navigate("animal-details", { animal: missingProfile, fromRegistry: true })}
            className="flex w-full items-center gap-3 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] p-4 text-left shadow-[0_5px_16px_rgba(249,115,22,0.10)] active:scale-[0.99]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F97316] text-white">
              <Search className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-extrabold text-[#9A3412]">Romeu está desaparecido</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-[#C2410C]">O alerta está ativo para a comunidade. Toque para abrir e atualizar o perfil de busca.</p>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[#F97316]" />
          </button>
        )}

        {/* Resumo */}
        <section className="bg-white rounded-xl px-3 py-3.5 grid grid-cols-3 divide-x" style={{ border: "1px solid #DCE5E2", boxShadow: "0 5px 18px rgba(15,50,38,0.06)", borderColor: "#DCE5E2" }}>
          {[
            { label: "Idade", value: pet.age },
            { label: "Peso", value: pet.weight },
            { label: "Sexo", value: pet.sex },
          ].map(item => (
            <div key={item.label} className="px-2 text-center">
              <p className="text-[9px] font-bold uppercase tracking-wide" style={{ color: "#98A59F" }}>{item.label}</p>
              <p className="text-[13px] font-extrabold mt-1" style={{ color: "#2B4038" }}>{item.value}</p>
            </div>
          ))}
        </section>

        {/* Saúde */}
        <section>
          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-[0.12em]" style={{ color: "#008447" }}>Cuidados</p>
              <h2 className="text-[17px] font-extrabold mt-0.5" style={{ color: "#1A2D26", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Saúde e proteção</h2>
            </div>
            <button onClick={() => navigate("my-pet-form", { pet })} className="text-[10px] font-extrabold" style={{ color: "#008447" }}>Atualizar</button>
          </div>

          <div className="space-y-2">
            {healthItems.map(item => (
              <div key={item.label} className="rounded-xl p-3 flex items-center gap-3" style={{ background: item.value ? "#FFFFFF" : "#FAFBFA", border: `1px solid ${item.value ? "#C9EBD7" : "#EEF1F0"}` }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: item.value ? "#E8F7EF" : "#F5F7F6", color: item.value ? "#008447" : "#B2BCB8" }}>{item.icon}</div>
                <div className="flex-1">
                  <p className="text-[12px] font-extrabold" style={{ color: item.value ? "#2B4038" : "#9CA8A3" }}>{item.label}</p>
                  <p className="text-[10px] font-semibold mt-0.5" style={{ color: item.value ? "#008447" : "#B0BAB6" }}>{item.value ? item.positive : item.negative}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dados */}
        <section>
          <h2 className="text-[17px] font-extrabold mb-3" style={{ color: "#1A2D26", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Dados do pet</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {profileItems.map(item => (
              <div key={item.label} className="bg-white rounded-xl p-3 flex items-center gap-2.5" style={{ border: "1px solid #DFE6E3" }}>
                <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#EAF6EF", color: "#008447" }}>{item.icon}</div>
                <div className="min-w-0">
                  <p className="text-[9px] font-bold uppercase tracking-wide" style={{ color: "#94A19C" }}>{item.label}</p>
                  <p className="text-[11px] font-extrabold truncate mt-0.5" style={{ color: "#30443C" }}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {pet.microchip && (
          <section className="rounded-xl p-4 flex items-center gap-3" style={{ background: "#EAF8F0", border: "1px solid #C8EBD7" }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#D7F1E1", color: "#008447" }}><BadgeCheck className="h-[18px] w-[18px]" /></div>
            <div>
              <p className="text-[10px] font-bold" style={{ color: "#42805F" }}>Número do microchip</p>
              <p className="text-[12px] font-extrabold mt-0.5" style={{ color: "#075F37" }}>{pet.microchip}</p>
            </div>
          </section>
        )}

        {pet.vet && (
          <section className="bg-white rounded-xl p-4" style={{ border: "1px solid #DFE6E3" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#EAF4FC", color: "#0369A1" }}><Stethoscope className="h-5 w-5" /></div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wide" style={{ color: "#94A3AF" }}>Veterinário de confiança</p>
                <p className="text-[12px] font-extrabold mt-0.5" style={{ color: "#30443C" }}>{pet.vet}</p>
              </div>
            </div>
          </section>
        )}

        {pet.notes && (
          <section className="bg-white rounded-xl overflow-hidden" style={{ border: "1px solid #DFE6E3" }}>
            <div className="px-4 py-3 flex items-center gap-2" style={{ borderBottom: "1px solid #EDF1EF" }}>
              <MessageSquare className="h-4 w-4" style={{ color: "#008447" }} />
              <h2 className="text-[12px] font-extrabold" style={{ color: "#30443C" }}>Observações</h2>
            </div>
            <p className="px-4 py-3.5 text-[12px] leading-relaxed" style={{ color: "#61736C" }}>{pet.notes}</p>
          </section>
        )}
      </main>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-30 w-full max-w-[390px] px-4 pt-3 pb-7" style={{ background: "#FFFFFF", borderTop: "1px solid #E1E8E5", boxShadow: "0 -8px 24px rgba(15,50,38,0.08)" }}>
        <button
          onClick={() => missingProfile ? navigate("animal-details", { animal: missingProfile, fromRegistry: true }) : navigate("lost-animal")}
          className="w-full h-12 rounded-xl flex items-center justify-center gap-2 text-[11px] font-extrabold transition-all active:scale-[0.97]"
          style={{ background: "#FFF4E8", color: "#C2410C", border: "1px solid #FED7AA" }}
        >
          <Search className="h-4 w-4" /> {pet.missing ? "Ver perfil de desaparecido" : "Informar perda"}
        </button>
      </div>
    </div>
  );
}

function MyPetFormScreen({ navigate, goBack, params }: NavProps) {
  const editing: Pet | undefined = params?.pet;
  const editingIsOtherSpecies = !!editing && !["Cão", "Gato"].includes(editing.species);
  const [name, setName] = useState(editing?.name ?? "");
  const [species, setSpecies] = useState(editingIsOtherSpecies ? "Outro" : editing?.species ?? "Cão");
  const [otherSpecies, setOtherSpecies] = useState(editingIsOtherSpecies ? editing?.species ?? "" : "");
  const [breed, setBreed] = useState(editing?.breed ?? "");
  const [age, setAge] = useState(editing?.age ?? "");
  const [sex, setSex] = useState(editing?.sex ?? "Macho");
  const [color, setColor] = useState(editing?.color ?? "");
  const [weight, setWeight] = useState(editing?.weight ?? "");
  const [vaccinated, setVaccinated] = useState(editing?.vaccinated ?? false);
  const [castrated, setCastrated] = useState(editing?.castrated ?? false);
  const [microchip, setMicrochip] = useState(editing?.microchip ?? "");
  const [vet, setVet] = useState(editing?.vet ?? "");
  const [notes, setNotes] = useState(editing?.notes ?? "");
  const [photos, setPhotos] = useState<string[]>(editing?.photo ? [editing.photo] : []);
  const [loading, setLoading] = useState(false);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []).slice(0, Math.max(0, 5 - photos.length));
    if (files.length > 0) {
      setPhotos(current => [...current, ...files.map(file => URL.createObjectURL(file))]);
    }
    event.target.value = "";
  };

  const removePhoto = (index: number) => {
    setPhotos(current => {
      const photo = current[index];
      if (photo?.startsWith("blob:")) URL.revokeObjectURL(photo);
      return current.filter((_, photoIndex) => photoIndex !== index);
    });
  };

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate("my-pets"); }, 1200);
  };

  const canSave = !!name.trim() && (species !== "Outro" || !!otherSpecies.trim());

  return (
    <div className="relative flex flex-col min-h-screen" style={{ background: "#F3F7F5" }}>
      <header className="relative px-4 pt-12 pb-6 overflow-hidden" style={{ background: "linear-gradient(145deg, #043D2C 0%, #00613A 55%, #008F4C 100%)" }}>
        <div className="absolute -top-20 -right-16 w-52 h-52 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.08)" }} />
        <div className="relative flex items-center gap-3">
          <button onClick={goBack} aria-label="Voltar" className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em]" style={{ color: "#89E8B7" }}>{editing ? "Atualizar cadastro" : "Novo cadastro"}</p>
            <h1 className="text-[20px] font-extrabold text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{editing ? "Editar pet" : "Adicionar pet"}</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-10 space-y-4">
        {/* Galeria */}
        <section className="bg-white rounded-xl p-4" style={{ border: "1px solid #DCE5E2", boxShadow: "0 4px 16px rgba(15,50,38,0.05)" }}>
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h2 className="text-[14px] font-extrabold" style={{ color: "#1B3028" }}>Fotos do pet</h2>
              <p className="text-[10px] mt-0.5" style={{ color: "#7C8C86" }}>Adicione até 5 fotos de ângulos diferentes</p>
            </div>
            <span className="text-[10px] font-extrabold px-2 py-1 rounded-full" style={{ background: "#E8F6EE", color: "#007A3D" }}>{photos.length}/5</span>
          </div>

          <input ref={photoInputRef} type="file" accept="image/*" multiple className="hidden" onChange={handlePhotoChange} />

          {photos.length === 0 ? (
            <button onClick={() => photoInputRef.current?.click()} className="w-full h-32 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all active:scale-[0.99]" style={{ borderColor: "#AAD7BE", background: "#F3FBF6", color: "#008447" }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "#DDF3E6" }}><Camera className="h-5 w-5" /></div>
              <div className="text-center">
                <p className="text-[11px] font-extrabold">Selecionar fotos</p>
                <p className="text-[9px] mt-0.5" style={{ color: "#6C897B" }}>A primeira será usada como capa</p>
              </div>
            </button>
          ) : (
            <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
              {photos.map((photo, index) => (
                <div key={`${photo}-${index}`} className="relative w-[104px] h-[104px] rounded-xl overflow-hidden shrink-0" style={{ background: "#E8EEEB" }}>
                  <ImageWithFallback src={photo} alt={`Foto ${index + 1} do pet`} className="w-full h-full object-cover" />
                  {index === 0 && <span className="absolute left-1.5 bottom-1.5 px-2 py-1 rounded-lg text-[8px] font-extrabold text-white" style={{ background: "rgba(4,61,44,0.76)", backdropFilter: "blur(5px)" }}>CAPA</span>}
                  <button onClick={() => removePhoto(index)} aria-label={`Remover foto ${index + 1}`} className="absolute top-1.5 right-1.5 w-7 h-7 rounded-lg flex items-center justify-center text-white" style={{ background: "rgba(15,23,42,0.68)" }}><X className="h-3.5 w-3.5" /></button>
                </div>
              ))}
              {photos.length < 5 && (
                <button onClick={() => photoInputRef.current?.click()} className="w-[104px] h-[104px] rounded-xl shrink-0 border-2 border-dashed flex flex-col items-center justify-center gap-1" style={{ borderColor: "#B9DCC8", background: "#F4FAF6", color: "#008447" }}>
                  <Plus className="h-5 w-5" /><span className="text-[9px] font-extrabold">Outra foto</span>
                </button>
              )}
            </div>
          )}
        </section>

        {/* Identificação */}
        <section className="bg-white rounded-xl p-4 space-y-4" style={{ border: "1px solid #DCE5E2", boxShadow: "0 4px 16px rgba(15,50,38,0.05)" }}>
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.12em]" style={{ color: "#008447" }}>Identificação</p>
            <h2 className="text-[15px] font-extrabold mt-0.5" style={{ color: "#1B3028" }}>Informações principais</h2>
          </div>

          <Input label="Nome do pet" placeholder="Ex: Mel, Simba, Thor..." value={name} onChange={event => setName(event.target.value)} leftIcon={<PawPrint className="h-4 w-4" />} />

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Espécie</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "Cão", emoji: "🐕" },
                { id: "Gato", emoji: "🐈" },
                { id: "Outro", emoji: "🐾" },
              ].map(option => {
                const selected = species === option.id;
                return (
                  <button key={option.id} onClick={() => setSpecies(option.id)} className="h-16 rounded-xl flex flex-col items-center justify-center gap-1 transition-all active:scale-95" style={{ background: selected ? "#E8F7EF" : "#F5F7F6", color: selected ? "#007A3D" : "#617069", border: `2px solid ${selected ? "#00A651" : "#E3E8E6"}` }}>
                    <span className="text-xl" role="img">{option.emoji}</span>
                    <span className="text-[10px] font-extrabold">{option.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {species === "Outro" && (
            <Input label="Qual é a espécie?" placeholder="Ex: Ave, coelho, tartaruga..." value={otherSpecies} onChange={event => setOtherSpecies(event.target.value)} />
          )}

          <Input label="Raça" placeholder="Ex: SRD, Labrador, Persa..." value={breed} onChange={event => setBreed(event.target.value)} />

          <div className="grid grid-cols-2 gap-3">
            <Input label="Idade" placeholder="Ex: 2 anos" value={age} onChange={event => setAge(event.target.value)} />
            <Input label="Peso" placeholder="Ex: 8 kg" value={weight} onChange={event => setWeight(event.target.value)} />
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Sexo</p>
            <div className="grid grid-cols-2 gap-2">
              {["Macho", "Fêmea"].map(option => (
                <button key={option} onClick={() => setSex(option)} className="h-11 rounded-xl text-[12px] font-extrabold transition-all active:scale-95" style={{ background: sex === option ? "#007A3D" : "#F1F5F3", color: sex === option ? "#FFFFFF" : "#566860", border: `1px solid ${sex === option ? "#007A3D" : "#E0E7E3"}` }}>{option}</button>
              ))}
            </div>
          </div>

          <Input label="Cor predominante" placeholder="Ex: Preto e branco, dourado..." value={color} onChange={event => setColor(event.target.value)} />
        </section>

        {/* Saúde */}
        <section className="bg-white rounded-xl p-4 space-y-4" style={{ border: "1px solid #DCE5E2", boxShadow: "0 4px 16px rgba(15,50,38,0.05)" }}>
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.12em]" style={{ color: "#008447" }}>Cuidados</p>
            <h2 className="text-[15px] font-extrabold mt-0.5" style={{ color: "#1B3028" }}>Saúde e identificação</h2>
          </div>

          {[
            { label: "Vacinas em dia", sub: "Carteira de vacinação atualizada", value: vaccinated, onChange: setVaccinated, icon: <Shield className="h-4 w-4" /> },
            { label: "Castrado ou esterilizado", sub: "Procedimento já realizado", value: castrated, onChange: setCastrated, icon: <CheckCircle2 className="h-4 w-4" /> },
          ].map(item => (
            <div key={item.label} className="rounded-xl p-3 flex items-center gap-3" style={{ background: item.value ? "#EDF9F2" : "#F6F8F7", border: `1px solid ${item.value ? "#C5EBD5" : "#E4E9E7"}` }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: item.value ? "#D6F2E1" : "#E9EEEC", color: item.value ? "#008447" : "#88968F" }}>{item.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-extrabold" style={{ color: "#273A33" }}>{item.label}</p>
                <p className="text-[9px] mt-0.5" style={{ color: "#7B8A84" }}>{item.sub}</p>
              </div>
              <Switch checked={item.value} onCheckedChange={item.onChange} />
            </div>
          ))}

          <Input label="Número do microchip (opcional)" placeholder="Digite os 15 dígitos" value={microchip} onChange={event => setMicrochip(event.target.value)} />
        </section>

        {/* Informações adicionais */}
        <section className="bg-white rounded-xl p-4 space-y-4" style={{ border: "1px solid #DCE5E2", boxShadow: "0 4px 16px rgba(15,50,38,0.05)" }}>
          <h2 className="text-[15px] font-extrabold" style={{ color: "#1B3028" }}>Informações adicionais</h2>
          <Input label="Veterinário de confiança (opcional)" placeholder="Nome e telefone" value={vet} onChange={event => setVet(event.target.value)} leftIcon={<Stethoscope className="h-4 w-4" />} />
          <Textarea label="Observações (opcional)" placeholder="Alergias, comportamento, medicamentos..." value={notes} onChange={event => setNotes(event.target.value)} rows={3} />
        </section>

        <button onClick={handleSave} disabled={!canSave || loading} className="w-full h-14 rounded-xl font-extrabold text-[14px] text-white transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2" style={{ background: "linear-gradient(135deg, #045237, #00A651)", boxShadow: "0 7px 20px rgba(0,166,81,0.28)" }}>
          {loading ? <><LoadingSpinner className="text-white/80" /><span>Salvando...</span></> : <>{editing ? "Salvar alterações" : "Cadastrar pet"}</>}
        </button>
      </main>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

function MainApp({ navigate, currentTab, setCurrentTab, params }: { navigate: (s: Screen, p?: Record<string, any>) => void; currentTab: string; setCurrentTab: (t: string) => void; params?: Record<string, any> }) {
  const navItems: BottomNavigationItem[] = [
    {
      id: "map",
      label: "Mapa",
      icon: <Map className="h-[22px] w-[22px]" />,
      activeIcon: <Map className="h-[22px] w-[22px]" strokeWidth={2.5} />,
    },
    {
      id: "requests",
      label: "Registro",
      icon: <FileText className="h-[22px] w-[22px]" />,
      activeIcon: <FileText className="h-[22px] w-[22px]" strokeWidth={2.5} />,
      badge: 2,
    },
    {
      id: "home",
      label: "Início",
      icon: <Home className="h-[22px] w-[22px]" />,
      activeIcon: <Home className="h-[22px] w-[22px]" strokeWidth={2.5} />,
    },
    {
      id: "my-pets",
      label: "Pets",
      icon: <PawPrint className="h-[22px] w-[22px]" />,
      activeIcon: <PawPrint className="h-[22px] w-[22px]" strokeWidth={2.5} />,
    },
    {
      id: "profile",
      label: "Perfil",
      icon: <User className="h-[22px] w-[22px]" />,
      activeIcon: <User className="h-[22px] w-[22px]" strokeWidth={2.5} />,
    },
  ];

  return (
    <div
      className="flex flex-col"
      style={{ height: "100%", background: PS.gray50 }}
    >
      {/* ── Scrollable tab content ── */}
      <div
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden"
        style={{ scrollbarWidth: "none" }}
      >
        {currentTab === "home"     && <HomeScreen     navigate={navigate} goBack={() => {}} />}
        {currentTab === "map"      && <MapScreen      navigate={navigate} goBack={() => {}} />}
        {currentTab === "requests" && <RequestsScreen navigate={navigate} goBack={() => {}} params={params} />}
        {currentTab === "my-pets"  && <MyPetsScreen   navigate={navigate} goBack={() => {}} />}
        {currentTab === "profile"  && <ProfileScreen  navigate={navigate} goBack={() => {}} />}
      </div>

      {/* ── Bottom navigation — normal flow, never fixed ── */}
      <BottomNavigation items={navItems} value={currentTab} onChange={setCurrentTab} />
    </div>
  );
}

// ─── ROUTER ──────────────────────────────────────────────────────────────────

type RouterEntry = { screen: Screen; params?: Record<string, any> };

export default function App() {
  const [stack, setStack] = useState<RouterEntry[]>([{ screen: "splash" }]);
  const [currentTab, setCurrentTab] = useState("home");

  const navigate = (screen: Screen, params?: Record<string, any>) => {
    setStack(prev => [...prev, { screen, params }]);
  };

  const goBack = () => {
    setStack(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  const current = stack[stack.length - 1];
  const { screen, params } = current;

  const MAIN_TABS: Screen[] = ["home", "map", "requests", "my-pets", "profile"];

  const navProps: NavProps = { navigate, goBack, params };

  const renderScreen = () => {
    if (MAIN_TABS.includes(screen)) {
      return <MainApp navigate={navigate} currentTab={screen} params={params} setCurrentTab={s => { setStack(prev => [...prev.slice(0, -1), { screen: s as Screen }]); }} />;
    }

    switch (screen) {
      case "splash": return <SplashScreen {...navProps} />;
      case "onboarding": return <OnboardingScreen {...navProps} />;
      case "login": return <LoginScreen {...navProps} />;
      case "register": return <RegisterScreen {...navProps} />;
      case "forgot-password": return <ForgotPasswordScreen {...navProps} />;
      case "permissions": return <PermissionsScreen {...navProps} />;
      case "new-complaint": return <NewComplaintScreen {...navProps} />;
      case "complaint-success": return <ComplaintSuccessScreen {...navProps} />;
      case "lost-animal": return <LostAnimalScreen {...navProps} />;
      case "found-animal": return <FoundAnimalScreen {...navProps} />;
      case "register-animal": return <RegisterAnimalScreen {...navProps} />;
      case "animal-list": return <AnimalListScreen {...navProps} />;
      case "animal-details": return <AnimalDetailsScreen {...navProps} />;
      case "animal-match": return <AnimalMatchScreen {...navProps} />;
      case "report-sighting": return <ReportSightingScreen {...navProps} />;
      case "support-points": return <SupportPointsScreen {...navProps} />;
      case "support-map": return <SupportMapScreen {...navProps} />;
      case "support-details": return <SupportDetailsScreen {...navProps} />;
      case "support-favorites": return <SupportFavoritesScreen {...navProps} />;
      case "vet-clinics": return <VetClinicsScreen {...navProps} />;
      case "ngos": return <NGOsScreen {...navProps} />;
      case "shelters": return <SheltersScreen {...navProps} />;
      case "campaigns": return <CampaignsScreen {...navProps} />;
      case "campaign-details": return <CampaignDetailsScreen {...navProps} />;
      case "create-campaign": return <CreateCampaignScreen {...navProps} />;
      case "useful-phones": return <UsefulPhonesScreen {...navProps} />;
      case "education": return <EducationScreen {...navProps} />;
      case "article": return <ArticleScreen {...navProps} />;
      case "edu-videos": return <EduVideosScreen {...navProps} />;
      case "edu-events": return <EduEventsScreen {...navProps} />;
      case "edu-quiz": return <EduQuizScreen {...navProps} />;
      case "edu-favorites": return <EduFavoritesScreen {...navProps} />;
      case "my-pet-form":    return <MyPetFormScreen    {...navProps} />;
      case "my-pet-details": return <MyPetDetailsScreen {...navProps} />;
      case "request-detail": return <RequestDetailScreen {...navProps} />;
      case "add-network":    return <AddNetworkScreen   {...navProps} />;
      case "edit-profile":   return <EditProfileScreen  {...navProps} />;
      case "settings": return <SettingsScreen {...navProps} />;
      case "notifications": return <NotificationsScreen {...navProps} />;
      case "help-center": return <HelpCenterScreen {...navProps} />;
      case "about": return <AboutScreen {...navProps} />;
      default: return <HomeScreen {...navProps} />;
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        background: "radial-gradient(ellipse at 30% 20%, #001a40 0%, #0a0f1e 40%, #000508 100%)",
      }}
    >
      {/* Device shell — fills viewport on mobile, 390px card on desktop */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          maxWidth: 390,
          height: "100vh",
          background: PS.gray50,
          fontFamily: "'Inter', system-ui, sans-serif",
        }}
      >
        <div
          className="h-full overflow-y-auto overflow-x-hidden"
          style={{ scrollbarWidth: "none" } as React.CSSProperties}
        >
          {renderScreen()}
        </div>
      </div>
    </div>
  );
}
