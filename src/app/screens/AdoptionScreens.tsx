import React, { useState } from "react";
import {
  ArrowLeft, Heart, MapPin, Search, X, SlidersHorizontal, Sparkles,
  Check, ChevronRight, Calendar, PawPrint, Share2, Phone, Building2,
  CheckCircle, Clock,
} from "lucide-react";
import { Divider } from "../components/ui/divider";
import { Screen, NavProps, PS } from "../shared";

// ─── ADOPTION MODULE ────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════

export interface AdoptAnimal {
  id: string; name: string; species: string; breed: string;
  age: string; size: string; weight: string; sex: string;
  city: string; ong: string; distance: string;
  castrated: boolean; vaccinated: boolean; dewormed: boolean;
  microchip: boolean; specialNeeds: boolean; withChildren: boolean;
  withAnimals: boolean; immediate: boolean;
  emoji: string; bg: string; status: "available" | "pending" | "adopted";
  featured: boolean; isNew: boolean;
  story: string; temperament: string[]; energy: number;
}

export const ADOPT_ANIMALS: AdoptAnimal[] = [
  {
    id: "a1", name: "Mel", species: "Cão", breed: "Golden Retriever mix",
    age: "2 anos", size: "Médio", weight: "18 kg", sex: "Fêmea",
    city: "Palmas", ong: "ONG Patinhas Unidas", distance: "1,2 km",
    castrated: true, vaccinated: true, dewormed: true, microchip: true,
    specialNeeds: false, withChildren: true, withAnimals: true, immediate: true,
    emoji: "🐕", bg: "linear-gradient(145deg,#FEF9C3,#FDE68A)",
    status: "available", featured: true, isNew: false,
    story: "Mel foi resgatada de uma situação de abandono quando tinha apenas 6 meses. Depois de muito amor e dedicação, hoje é uma cadela dócil, brincalhona e apaixonada por pessoas. Adora correr no jardim e aprender truques novos.",
    temperament: ["Dócil", "Brincalhona", "Carinhosa", "Sociável", "Obediente"], energy: 4,
  },
  {
    id: "a2", name: "Bob", species: "Cão", breed: "Labrador mix",
    age: "1 ano", size: "Grande", weight: "25 kg", sex: "Macho",
    city: "Palmas", ong: "Abrigo Municipal de Palmas", distance: "2,8 km",
    castrated: true, vaccinated: true, dewormed: true, microchip: false,
    specialNeeds: false, withChildren: true, withAnimals: true, immediate: true,
    emoji: "🐶", bg: "linear-gradient(145deg,#DBEAFE,#BFDBFE)",
    status: "available", featured: true, isNew: true,
    story: "Bob chegou ao abrigo vindo da rua com apenas 3 meses. Cresceu cercado de cuidado e amor. É um cão energético que adora brincadeiras e se dá muito bem com crianças e outros animais.",
    temperament: ["Energético", "Brincalhão", "Amoroso", "Curioso"], energy: 5,
  },
  {
    id: "a3", name: "Mia", species: "Gato", breed: "SRD",
    age: "1 ano", size: "Pequeno", weight: "4 kg", sex: "Fêmea",
    city: "Palmas", ong: "ONG Patinhas Unidas", distance: "1,2 km",
    castrated: true, vaccinated: true, dewormed: true, microchip: true,
    specialNeeds: false, withChildren: true, withAnimals: false, immediate: true,
    emoji: "🐈", bg: "linear-gradient(145deg,#FCE7F3,#FBCFE8)",
    status: "available", featured: false, isNew: true,
    story: "Mia é uma gatinha independente mas muito carinhosa com quem ela confia. Adora um cantinho quentinho e observar tudo ao redor. Prefere ser o único animal da casa.",
    temperament: ["Independente", "Curiosa", "Carinhosa", "Tranquila"], energy: 2,
  },
  {
    id: "a4", name: "Thor", species: "Cão", breed: "Pit Bull mix",
    age: "4 anos", size: "Grande", weight: "30 kg", sex: "Macho",
    city: "Palmas", ong: "ONG Animal Feliz", distance: "3,5 km",
    castrated: true, vaccinated: true, dewormed: true, microchip: true,
    specialNeeds: false, withChildren: false, withAnimals: false, immediate: false,
    emoji: "🦮", bg: "linear-gradient(145deg,#D1FAE5,#A7F3D0)",
    status: "available", featured: true, isNew: false,
    story: "Thor tem uma aparência imponente, mas é um cão gentil e leal. Passou por destreinamento positivo e hoje responde muito bem a comandos. Precisa de um lar adulto, sem crianças pequenas.",
    temperament: ["Leal", "Protetor", "Calmo", "Inteligente"], energy: 3,
  },
  {
    id: "a5", name: "Luna", species: "Gato", breed: "Persa mix",
    age: "8 meses", size: "Pequeno", weight: "3 kg", sex: "Fêmea",
    city: "Palmas", ong: "ONG Animal Feliz", distance: "3,5 km",
    castrated: true, vaccinated: true, dewormed: false, microchip: false,
    specialNeeds: false, withChildren: true, withAnimals: true, immediate: true,
    emoji: "🐱", bg: "linear-gradient(145deg,#EDE9FE,#DDD6FE)",
    status: "available", featured: false, isNew: true,
    story: "Luna chegou filhote e cresceu sendo socializada com outros animais e crianças. É super brincalhona e adora bolas de papel e cordas. Um foguete de energia em formato de gatinha!",
    temperament: ["Brincalhona", "Sociável", "Ativa", "Fofa"], energy: 5,
  },
  {
    id: "a6", name: "Bidu", species: "Cão", breed: "Poodle mix",
    age: "7 anos", size: "Pequeno", weight: "6 kg", sex: "Macho",
    city: "Paraíso do Tocantins", ong: "ONG Patinhas Unidas", distance: "8,4 km",
    castrated: true, vaccinated: true, dewormed: true, microchip: true,
    specialNeeds: false, withChildren: true, withAnimals: true, immediate: true,
    emoji: "🐩", bg: "linear-gradient(145deg,#FFF7ED,#FED7AA)",
    status: "available", featured: false, isNew: false,
    story: "Bidu é um senhor peludo cheio de charme. Idoso e sábio, prefere passeios tranquilos e companhia constante. É o companheiro perfeito para pessoas que buscam tranquilidade.",
    temperament: ["Tranquilo", "Amoroso", "Companheiro", "Leal"], energy: 1,
  },
  {
    id: "a7", name: "Pimenta", species: "Cão", breed: "SRD",
    age: "2 anos", size: "Médio", weight: "14 kg", sex: "Fêmea",
    city: "Palmas", ong: "Abrigo Municipal de Palmas", distance: "2,8 km",
    castrated: true, vaccinated: true, dewormed: true, microchip: false,
    specialNeeds: true, withChildren: true, withAnimals: true, immediate: true,
    emoji: "🐾", bg: "linear-gradient(145deg,#FEF2F2,#FECACA)",
    status: "available", featured: false, isNew: true,
    story: "Pimenta perdeu um olho em um acidente, mas isso não a impediu de ser a mais animada do abrigo. É cheia de energia, ama brincar e demonstra que limitações não definem a alegria de viver.",
    temperament: ["Alegre", "Resiliente", "Brincalhona", "Corajosa"], energy: 4,
  },
];

export const ADOPT_EVENTS = [
  {
    id: "e1", title: "Feira de Adoção — Palmas", city: "Palmas", local: "Praça dos Girassóis",
    date: "29/06/2026", time: "09h às 16h", animals: 42,
    bg: "linear-gradient(135deg,#7C3AED,#5B21B6)", emoji: "🐾",
    description: "A maior feira de adoção de animais do Tocantins! Venha conhecer mais de 40 animais e quem sabe encontrar seu novo melhor amigo.",
  },
  {
    id: "e2", title: "Adote um Amigo — Porto Nacional", city: "Porto Nacional", local: "Praça Central",
    date: "13/07/2026", time: "08h às 14h", animals: 25,
    bg: "linear-gradient(135deg,#EC4899,#BE185D)", emoji: "❤️",
    description: "Evento de adoção com animais de várias ONGs da região sul do Tocantins.",
  },
  {
    id: "e3", title: "Castração + Adoção — Araguaína", city: "Araguaína", local: "Centro de Zoonoses",
    date: "20/07/2026", time: "07h às 12h", animals: 18,
    bg: "linear-gradient(135deg,#059669,#065F46)", emoji: "🏥",
    description: "Serviço de castração gratuito + feira de adoção com animais do abrigo municipal.",
  },
];

export const ADOPT_CATEGORIES = [
  { id: "all", label: "Todos", emoji: "🐾" },
  { id: "dog", label: "Cães", emoji: "🐕" },
  { id: "cat", label: "Gatos", emoji: "🐈" },
  { id: "puppy", label: "Filhotes", emoji: "🐣" },
  { id: "senior", label: "Idosos", emoji: "🏡" },
  { id: "special", label: "Especiais", emoji: "⭐" },
];

export const ADOPT_FILTERS = [
  { group: "Fase de vida", items: ["Filhote (até 1 ano)", "Adulto (1–7 anos)", "Idoso (7+ anos)"] },
  { group: "Porte", items: ["Pequeno porte", "Médio porte", "Grande porte"] },
  { group: "Saúde", items: ["Castrado", "Vacinado", "Vermifugado", "Microchipado"] },
  { group: "Necessidades", items: ["Necessidades especiais", "Convive com crianças", "Convive com animais"] },
  { group: "Disponibilidade", items: ["Disponível imediatamente"] },
];

// ─── SHARED ADOPTION COMPONENTS ────────────────────────────────────────────

export function HealthTag({ label, active }: { label: string; active: boolean }) {
  return (
    <div
      className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold"
      style={{
        background: active ? "#D1FAE5" : "#F3F4F6",
        color: active ? "#065F46" : "#9CA3AF",
      }}
    >
      <span>{active ? "✓" : "✗"}</span>
      {label}
    </div>
  );
}

export function EnergyBar({ level }: { level: number }) {
  const labels = ["", "Muito baixa", "Baixa", "Moderada", "Alta", "Muito alta"];
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-gray-500">Nível de energia</span>
        <span className="text-xs font-semibold text-gray-700">{labels[level]}</span>
      </div>
      <div className="flex gap-1">
        {[1,2,3,4,5].map(i => (
          <div
            key={i}
            className="flex-1 h-2 rounded-full"
            style={{ background: i <= level ? "#7C3AED" : "#E5E7EB" }}
          />
        ))}
      </div>
    </div>
  );
}

export function AdoptAnimalCard({
  animal, onPress, onFavorite, isFavorited,
}: { animal: AdoptAnimal; onPress: () => void; onFavorite: () => void; isFavorited: boolean }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden" style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.10)" }}>
      {/* Photo area */}
      <div className="relative h-44" style={{ background: animal.bg }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-7xl" style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.12))" }}>{animal.emoji}</span>
        </div>
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {animal.isNew && (
            <div className="px-2.5 py-1 rounded-full text-[10px] font-bold text-white" style={{ background: "#7C3AED" }}>Novo</div>
          )}
          {animal.specialNeeds && (
            <div className="px-2.5 py-1 rounded-full text-[10px] font-bold text-white" style={{ background: "#F97316" }}>Especial ⭐</div>
          )}
        </div>
        {/* Favorite button */}
        <button
          onClick={(e) => { e.stopPropagation(); onFavorite(); }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90"
          style={{ background: "rgba(255,255,255,0.90)" }}
        >
          <Heart className="h-5 w-5" style={{ color: isFavorited ? "#EC4899" : "#9CA3AF", fill: isFavorited ? "#EC4899" : "none" }} />
        </button>
        {/* Distance chip */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium" style={{ background: "rgba(0,0,0,0.45)", color: "white", backdropFilter: "blur(4px)" }}>
          <MapPin className="h-3 w-3" />
          {animal.distance}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <div>
            <h3 className="font-bold text-gray-900 text-base leading-tight">{animal.name}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{animal.breed}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold text-gray-700">{animal.age}</p>
            <p className="text-[11px] text-gray-400">{animal.sex} · {animal.size}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 mb-3">
          <Building2 className="h-3 w-3 text-gray-400" />
          <span className="text-[11px] text-gray-500 truncate">{animal.ong}</span>
        </div>

        {/* Health mini badges */}
        <div className="flex gap-1.5 mb-4 flex-wrap">
          {animal.castrated && <div className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ background: "#D1FAE5", color: "#065F46" }}>Castrado</div>}
          {animal.vaccinated && <div className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ background: "#DBEAFE", color: "#1E40AF" }}>Vacinado</div>}
          {animal.withChildren && <div className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ background: "#FEF3C7", color: "#92400E" }}>👶 Crianças OK</div>}
        </div>

        <button
          onClick={onPress}
          className="w-full h-10 rounded-2xl font-bold text-sm text-white transition-all active:scale-95"
          style={{ background: "linear-gradient(135deg,#7C3AED,#5B21B6)" }}
        >
          Ver Perfil
        </button>
      </div>
    </div>
  );
}

// ─── SCREEN 1: ADOPTION HOME ────────────────────────────────────────────────

export function AdoptionScreen({ navigate, goBack }: NavProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>(["a1", "a3"]);
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const toggleFilter = (f: string) => {
    setActiveFilters(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]);
  };

  const categoryFilter = (a: AdoptAnimal) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "dog") return a.species === "Cão";
    if (activeCategory === "cat") return a.species === "Gato";
    if (activeCategory === "puppy") return a.age.includes("meses") || parseInt(a.age) <= 1;
    if (activeCategory === "senior") return parseInt(a.age) >= 7;
    if (activeCategory === "special") return a.specialNeeds;
    return true;
  };

  const searchFilter = (a: AdoptAnimal) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return a.name.toLowerCase().includes(q) || a.breed.toLowerCase().includes(q) || a.species.toLowerCase().includes(q) || a.city.toLowerCase().includes(q);
  };

  const featured = ADOPT_ANIMALS.filter(a => a.featured);
  const newAnimals = ADOPT_ANIMALS.filter(a => a.isNew);
  const allFiltered = ADOPT_ANIMALS.filter(categoryFilter).filter(searchFilter);

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F4F2FF" }}>

      {/* ── TOP BAR ── */}
      <div style={{ background: "linear-gradient(160deg,#4C1D95,#7C3AED)" }} className="px-4 pt-12 pb-6 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full opacity-10" style={{ background: "white" }} />
        <div className="absolute top-16 right-12 w-16 h-16 rounded-full opacity-10" style={{ background: "#EC4899" }} />

        <div className="relative flex items-center justify-between mb-5">
          <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <div className="text-center">
            <h1 className="text-white font-bold text-lg">Adoção Responsável</h1>
            <p className="text-purple-200 text-xs">SSP/TO · Pet Seguro</p>
          </div>
          <button onClick={() => navigate("adoption-favorites")} className="w-10 h-10 rounded-full flex items-center justify-center relative" style={{ background: "rgba(255,255,255,0.15)" }}>
            <Heart className="h-5 w-5 text-white" />
            {favorites.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center" style={{ background: "#EC4899" }}>
                {favorites.length}
              </span>
            )}
          </button>
        </div>

        {/* Quick stats */}
        <div className="relative grid grid-cols-3 gap-2">
          {[
            { label: "Disponíveis", value: "127", icon: "🐾" },
            { label: "Adotados", value: "1.2k", icon: "🏠" },
            { label: "ONGs", value: "23", icon: "🤝" },
          ].map(s => (
            <div key={s.label} className="rounded-2xl p-3 text-center" style={{ background: "rgba(255,255,255,0.12)" }}>
              <div className="text-lg mb-0.5">{s.icon}</div>
              <p className="text-white font-bold text-base leading-none">{s.value}</p>
              <p className="text-purple-200 text-[10px] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── SCROLLABLE BODY ── */}
      <div className="flex-1 overflow-y-auto pb-8" style={{ scrollbarWidth: "none" }}>

        {/* Hero Banner */}
        <div className="px-4 -mt-4 mb-5">
          <div className="relative rounded-3xl overflow-hidden" style={{ background: "linear-gradient(135deg,#EC4899,#7C3AED)", boxShadow: "0 8px 32px rgba(124,58,237,0.35)" }}>
            <div className="p-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold mb-3" style={{ background: "rgba(255,255,255,0.20)", color: "white" }}>
                <Sparkles className="h-3 w-3" /> Campanha Ativa
              </div>
              <h2 className="text-white text-2xl font-bold leading-tight mb-1">Dê um lar a<br />quem precisa 💛</h2>
              <p className="text-pink-100 text-sm mb-4">Mais de 127 animais aguardam por uma família amorosa em Palmas.</p>
              <button
                onClick={() => navigate("adoption-events")}
                className="px-5 py-2.5 rounded-full text-sm font-bold transition-all active:scale-95"
                style={{ background: "white", color: "#7C3AED" }}
              >
                Ver eventos 🎪
              </button>
            </div>
            <div className="absolute right-4 top-4 text-7xl opacity-20 select-none">🐾</div>
            <div className="absolute right-8 bottom-3 text-5xl opacity-15 select-none">❤️</div>
          </div>
        </div>

        {/* Search + Filters row */}
        <div className="px-4 flex gap-2 mb-4">
          <div className="flex-1 flex items-center gap-2 px-4 h-12 rounded-2xl" style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <Search className="h-4 w-4 text-gray-400 shrink-0" />
            <input
              className="flex-1 text-sm bg-transparent outline-none text-gray-800 placeholder-gray-400"
              placeholder="Nome, raça, cidade..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery("")}>
                <X className="h-4 w-4 text-gray-400" />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-12 h-12 rounded-2xl flex items-center justify-center relative transition-all active:scale-90"
            style={{ background: activeFilters.length > 0 ? "#7C3AED" : "white", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
          >
            <SlidersHorizontal className="h-5 w-5" style={{ color: activeFilters.length > 0 ? "white" : "#4B5563" }} />
            {activeFilters.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center" style={{ background: "#EC4899" }}>
                {activeFilters.length}
              </span>
            )}
          </button>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="mx-4 mb-4 bg-white rounded-2xl p-4" style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.10)" }}>
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold text-sm text-gray-900">Filtros</span>
              {activeFilters.length > 0 && (
                <button onClick={() => setActiveFilters([])} className="text-xs font-semibold" style={{ color: "#7C3AED" }}>
                  Limpar tudo
                </button>
              )}
            </div>
            {ADOPT_FILTERS.map(group => (
              <div key={group.group} className="mb-4">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2">{group.group}</p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map(item => (
                    <button
                      key={item}
                      onClick={() => toggleFilter(item)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-95"
                      style={{
                        background: activeFilters.includes(item) ? "#7C3AED" : "#F3F4F6",
                        color: activeFilters.includes(item) ? "white" : "#374151",
                      }}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Categories */}
        <div className="mb-5">
          <div className="flex gap-2 overflow-x-auto px-4 pb-1" style={{ scrollbarWidth: "none" }}>
            {ADOPT_CATEGORIES.map(c => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all active:scale-95"
                style={{
                  background: activeCategory === c.id ? "#7C3AED" : "white",
                  color: activeCategory === c.id ? "white" : "#374151",
                  boxShadow: activeCategory === c.id ? "0 4px 12px rgba(124,58,237,0.35)" : "0 1px 4px rgba(0,0,0,0.06)",
                }}
              >
                <span>{c.emoji}</span>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured animals — large horizontal scroll */}
        {!searchQuery && activeCategory === "all" && (
          <div className="mb-6">
            <div className="px-4 flex items-center justify-between mb-3">
              <h2 className="font-bold text-gray-900 text-base">⭐ Em Destaque</h2>
              <button className="text-xs font-semibold" style={{ color: "#7C3AED" }}>Ver todos</button>
            </div>
            <div className="flex gap-4 overflow-x-auto px-4 pb-2" style={{ scrollbarWidth: "none" }}>
              {featured.map(a => (
                <div key={a.id} className="shrink-0 w-56">
                  <AdoptAnimalCard
                    animal={a}
                    onPress={() => navigate("adoption-animal-profile", { animal: a })}
                    onFavorite={() => toggleFavorite(a.id)}
                    isFavorited={favorites.includes(a.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* New animals — small horizontal scroll (only when no search/filter) */}
        {!searchQuery && activeCategory === "all" && (
          <div className="mb-6">
            <div className="px-4 flex items-center justify-between mb-3">
              <h2 className="font-bold text-gray-900 text-base">🆕 Recém Cadastrados</h2>
              <button className="text-xs font-semibold" style={{ color: "#7C3AED" }}>Ver todos</button>
            </div>
            <div className="flex gap-3 overflow-x-auto px-4 pb-2" style={{ scrollbarWidth: "none" }}>
              {newAnimals.map(a => (
                <button
                  key={a.id}
                  onClick={() => navigate("adoption-animal-profile", { animal: a })}
                  className="shrink-0 w-36 bg-white rounded-2xl overflow-hidden text-left transition-all active:scale-95"
                  style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}
                >
                  <div className="h-28 flex items-center justify-center relative" style={{ background: a.bg }}>
                    <span className="text-5xl">{a.emoji}</span>
                    <div className="absolute top-2 right-2">
                      <button
                        onClick={e => { e.stopPropagation(); toggleFavorite(a.id); }}
                        className="w-7 h-7 rounded-full flex items-center justify-center"
                        style={{ background: "rgba(255,255,255,0.85)" }}
                      >
                        <Heart className="h-3.5 w-3.5" style={{ color: favorites.includes(a.id) ? "#EC4899" : "#9CA3AF", fill: favorites.includes(a.id) ? "#EC4899" : "none" }} />
                      </button>
                    </div>
                  </div>
                  <div className="p-2.5">
                    <p className="font-bold text-gray-900 text-sm">{a.name}</p>
                    <p className="text-[11px] text-gray-400">{a.species} · {a.age}</p>
                    <p className="text-[11px] text-gray-400">{a.size}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* All / filtered animals grid */}
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-900 text-base">
              {searchQuery ? `"${searchQuery}"` : activeCategory === "all" ? "Todos os Animais" : ADOPT_CATEGORIES.find(c => c.id === activeCategory)?.label}
            </h2>
            <span className="text-xs text-gray-400">{allFiltered.length} {allFiltered.length === 1 ? "animal" : "animais"}</span>
          </div>

          {allFiltered.length === 0 ? (
            <div className="py-16 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <p className="font-bold text-gray-700 text-base mb-2">Nenhum animal encontrado</p>
              <p className="text-sm text-gray-400">Tente ajustar os filtros ou a busca</p>
              <button onClick={() => { setSearchQuery(""); setActiveCategory("all"); setActiveFilters([]); }} className="mt-4 px-5 py-2 rounded-full text-sm font-semibold text-white" style={{ background: "#7C3AED" }}>
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {allFiltered.map(a => (
                <AdoptAnimalCard
                  key={a.id}
                  animal={a}
                  onPress={() => navigate("adoption-animal-profile", { animal: a })}
                  onFavorite={() => toggleFavorite(a.id)}
                  isFavorited={favorites.includes(a.id)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Upcoming events */}
        {!searchQuery && (
          <div className="px-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-gray-900 text-base">🎪 Próximos Eventos</h2>
              <button onClick={() => navigate("adoption-events")} className="text-xs font-semibold" style={{ color: "#7C3AED" }}>
                Ver todos
              </button>
            </div>
            <div className="space-y-3">
              {ADOPT_EVENTS.slice(0, 2).map(e => (
                <button
                  key={e.id}
                  onClick={() => navigate("adoption-events")}
                  className="w-full text-left bg-white rounded-2xl overflow-hidden transition-all active:scale-[0.98]"
                  style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}
                >
                  <div className="flex items-center gap-4 p-4">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0" style={{ background: e.bg }}>
                      {e.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 text-sm leading-tight">{e.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{e.date} · {e.time}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        <span className="text-xs text-gray-500 truncate">{e.local}</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <PawPrint className="h-3 w-3" style={{ color: "#7C3AED" }} />
                        <span className="text-xs font-semibold" style={{ color: "#7C3AED" }}>{e.animals} animais participantes</span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-gray-300 shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SCREEN 2: ANIMAL PROFILE ───────────────────────────────────────────────

export function AdoptionAnimalProfileScreen({ navigate, goBack, params }: NavProps) {
  const animal: AdoptAnimal = params?.animal ?? ADOPT_ANIMALS[0];
  const [isFavorited, setIsFavorited] = useState(false);
  const [activeTab, setActiveTab] = useState<"sobre" | "saude" | "local">("sobre");
  const [photoIndex, setPhotoIndex] = useState(0);

  const photoCount = 3;

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F4F2FF" }}>

      {/* Photo hero */}
      <div className="relative h-72 shrink-0" style={{ background: animal.bg }}>
        {/* Main emoji */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[120px] select-none" style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.15))" }}>{animal.emoji}</span>
        </div>

        {/* Gradient overlay bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.4), transparent)" }} />

        {/* Top controls */}
        <div className="absolute top-0 left-0 right-0 pt-12 px-4 flex items-center justify-between">
          <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(6px)" }}>
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(6px)" }}>
              <Share2 className="h-5 w-5 text-white" />
            </button>
            <button onClick={() => setIsFavorited(f => !f)} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(6px)" }}>
              <Heart className="h-5 w-5" style={{ color: isFavorited ? "#EC4899" : "white", fill: isFavorited ? "#EC4899" : "none" }} />
            </button>
          </div>
        </div>

        {/* Photo dots */}
        <div className="absolute bottom-14 left-0 right-0 flex justify-center gap-1.5">
          {Array.from({ length: photoCount }).map((_, i) => (
            <button key={i} onClick={() => setPhotoIndex(i)}>
              <div className="rounded-full transition-all" style={{ width: i === photoIndex ? 20 : 6, height: 6, background: i === photoIndex ? "white" : "rgba(255,255,255,0.5)" }} />
            </button>
          ))}
        </div>

        {/* Status pill */}
        <div className="absolute bottom-4 left-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: animal.status === "available" ? "#00A651" : "#F97316" }}>
            <div className="w-2 h-2 rounded-full bg-white" style={{ animation: "pulse 2s infinite" }} />
            {animal.status === "available" ? "Disponível para adoção" : "Em processo"}
          </div>
        </div>
        {/* Immediate badge */}
        {animal.immediate && (
          <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#FEF3C7", color: "#92400E" }}>
            Imediato ⚡
          </div>
        )}
      </div>

      {/* Content card */}
      <div className="flex-1 overflow-y-auto -mt-4 pb-32" style={{ scrollbarWidth: "none" }}>
        <div className="bg-white rounded-t-[32px] px-5 pt-6 min-h-full">

          {/* Name + basic info */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 leading-tight">{animal.name}</h1>
              <p className="text-gray-400 text-sm mt-0.5">{animal.breed}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-gray-700">{animal.age}</p>
              <p className="text-xs text-gray-400">{animal.sex} · {animal.size} · {animal.weight}</p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1.5 mb-4">
            <MapPin className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-500">{animal.city}, TO · {animal.distance} de você</span>
          </div>

          {/* Quick health chips */}
          <div className="flex gap-2 flex-wrap mb-5">
            <HealthTag label="Castrado" active={animal.castrated} />
            <HealthTag label="Vacinado" active={animal.vaccinated} />
            <HealthTag label="Vermifugado" active={animal.dewormed} />
            <HealthTag label="Microchip" active={animal.microchip} />
          </div>

          {/* Tabs */}
          <div className="flex gap-1 p-1 rounded-2xl mb-5" style={{ background: "#F3F4F6" }}>
            {(["sobre", "saude", "local"] as const).map(t => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: activeTab === t ? "white" : "transparent",
                  color: activeTab === t ? "#7C3AED" : "#6B7280",
                  boxShadow: activeTab === t ? "0 2px 8px rgba(0,0,0,0.08)" : "none",
                }}
              >
                {{ sobre: "Sobre", saude: "Saúde", local: "Localização" }[t]}
              </button>
            ))}
          </div>

          {/* Tab: Sobre */}
          {activeTab === "sobre" && (
            <div className="space-y-5">
              <div>
                <h3 className="font-bold text-gray-900 mb-2">História de {animal.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{animal.story}</p>
              </div>

              <div>
                <h3 className="font-bold text-gray-900 mb-3">Temperamento</h3>
                <div className="flex flex-wrap gap-2">
                  {animal.temperament.map(t => (
                    <div key={t} className="px-3 py-1.5 rounded-full text-sm font-medium" style={{ background: "#EDE9FE", color: "#5B21B6" }}>
                      {t}
                    </div>
                  ))}
                </div>
              </div>

              <EnergyBar level={animal.energy} />

              <div>
                <h3 className="font-bold text-gray-900 mb-3">Convivência</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Crianças", active: animal.withChildren, icon: "👶" },
                    { label: "Outros animais", active: animal.withAnimals, icon: "🐾" },
                  ].map(c => (
                    <div key={c.label} className="flex items-center gap-2 p-3 rounded-2xl" style={{ background: c.active ? "#D1FAE5" : "#F3F4F6" }}>
                      <span>{c.icon}</span>
                      <div>
                        <p className="text-xs font-semibold" style={{ color: c.active ? "#065F46" : "#9CA3AF" }}>
                          {c.active ? "Convive bem" : "Não recomendado"}
                        </p>
                        <p className="text-[11px]" style={{ color: c.active ? "#059669" : "#D1D5DB" }}>{c.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab: Saúde */}
          {activeTab === "saude" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Castração", value: animal.castrated ? "Sim" : "Não", icon: "✂️", ok: animal.castrated },
                  { label: "Vacinação", value: animal.vaccinated ? "Em dia" : "Pendente", icon: "💉", ok: animal.vaccinated },
                  { label: "Vermifugação", value: animal.dewormed ? "Recente" : "Pendente", icon: "💊", ok: animal.dewormed },
                  { label: "Microchip", value: animal.microchip ? "Implantado" : "Não possui", icon: "📡", ok: animal.microchip },
                ].map(item => (
                  <div key={item.label} className="p-4 rounded-2xl" style={{ background: item.ok ? "#F0FDF4" : "#FFF7ED", border: `1px solid ${item.ok ? "#BBF7D0" : "#FED7AA"}` }}>
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <p className="text-xs text-gray-400">{item.label}</p>
                    <p className="font-bold text-sm" style={{ color: item.ok ? "#065F46" : "#92400E" }}>{item.value}</p>
                  </div>
                ))}
              </div>

              {animal.specialNeeds && (
                <div className="p-4 rounded-2xl" style={{ background: "#FFF7ED", border: "1px solid #FED7AA" }}>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">⭐</span>
                    <div>
                      <p className="font-bold text-sm" style={{ color: "#92400E" }}>Necessidades especiais</p>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                        {animal.name} possui necessidades especiais que requerem atenção e cuidado dedicado. A ONG fornece orientações completas ao adotante.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4 rounded-2xl" style={{ background: "#F0F9FF", border: "1px solid #BAE6FD" }}>
                <p className="font-bold text-sm text-blue-800 mb-1">📋 Laudo veterinário</p>
                <p className="text-xs text-blue-600">Disponível na ONG responsável. Solicite durante o processo de adoção.</p>
              </div>
            </div>
          )}

          {/* Tab: Localização */}
          {activeTab === "local" && (
            <div className="space-y-4">
              <div className="h-36 rounded-2xl flex items-center justify-center" style={{ background: "#E8F4F8" }}>
                <div className="text-center">
                  <MapPin className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-500">{animal.city}, Tocantins</p>
                  <p className="text-xs text-gray-400 mt-1">{animal.distance} de você</p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1px solid #F0F2F5" }}>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0" style={{ background: "#EDE9FE" }}>
                    🏠
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 text-sm">{animal.ong}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{animal.city}, TO</p>
                    <div className="flex gap-2 mt-3">
                      <button className="flex-1 h-8 rounded-xl text-xs font-semibold" style={{ background: "#EDE9FE", color: "#5B21B6" }}>
                        <span className="flex items-center justify-center gap-1"><Phone className="h-3 w-3" />Contato</span>
                      </button>
                      <button
                        onClick={() => navigate("ngos")}
                        className="flex-1 h-8 rounded-xl text-xs font-semibold" style={{ background: "#7C3AED", color: "white" }}
                      >
                        Conhecer ONG
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fixed action buttons */}
      <div className="fixed bottom-0 left-0 right-0 px-4 py-4 bg-white" style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.10)" }}>
        <div className="max-w-[430px] mx-auto flex gap-3">
          <button
            onClick={() => setIsFavorited(f => !f)}
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all active:scale-90"
            style={{ background: isFavorited ? "#FDF2F8" : "#F3F4F6" }}
          >
            <Heart className="h-5 w-5" style={{ color: isFavorited ? "#EC4899" : "#9CA3AF", fill: isFavorited ? "#EC4899" : "none" }} />
          </button>
          <button
            onClick={() => navigate("adoption-process", { animal })}
            className="flex-1 h-12 rounded-2xl font-bold text-white text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
            style={{ background: "linear-gradient(135deg,#7C3AED,#5B21B6)", boxShadow: "0 4px 16px rgba(124,58,237,0.40)" }}
          >
            <Heart className="h-5 w-5" />
            Tenho Interesse em Adotar
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN 3: ADOPTION PROCESS ─────────────────────────────────────────────

export const ADOPT_STEPS = [
  { title: "Confirmar Interesse", desc: "Você manifestou interesse em adotar este animal.", icon: "❤️" },
  { title: "Questionário", desc: "Responda algumas perguntas para conhecermos seu perfil.", icon: "📋" },
  { title: "Enviar Solicitação", desc: "Sua solicitação será enviada à ONG responsável.", icon: "📤" },
  { title: "Análise", desc: "A ONG analisará seu perfil e entrará em contato.", icon: "🔍" },
  { title: "Agendar Visita", desc: "Você visitará o animal antes de confirmar a adoção.", icon: "📅" },
  { title: "Adoção Concluída", desc: "Parabéns! Seu novo amigo vai para casa.", icon: "🏠" },
];

export function AdoptionProcessScreen({ navigate, goBack, params }: NavProps) {
  const animal: AdoptAnimal = params?.animal ?? ADOPT_ANIMALS[0];
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const QUESTIONS = [
    { id: "q1", text: "Você mora em casa ou apartamento?", opts: ["Casa com quintal", "Apartamento grande", "Apartamento pequeno"] },
    { id: "q2", text: "Há crianças pequenas na sua casa?", opts: ["Sim, menores de 5 anos", "Sim, maiores de 5 anos", "Não"] },
    { id: "q3", text: "Já teve animais antes?", opts: ["Sim, tenho experiência", "Sim, mas faz tempo", "Não, é meu primeiro"] },
    { id: "q4", text: "Quantas horas o animal ficará sozinho por dia?", opts: ["Menos de 4 horas", "Entre 4 e 8 horas", "Mais de 8 horas"] },
  ];

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F4F2FF" }}>
      <div style={{ background: "linear-gradient(160deg,#4C1D95,#7C3AED)" }} className="px-4 pt-12 pb-6">
        <div className="flex items-center gap-3 mb-5">
          <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <div>
            <h1 className="text-white font-bold">Processo de Adoção</h1>
            <p className="text-purple-200 text-xs">{animal.name} · {animal.breed}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-2">
          <div className="flex justify-between text-xs text-purple-200 mb-2">
            <span>Etapa {currentStep} de {ADOPT_STEPS.length}</span>
            <span>{Math.round((currentStep / ADOPT_STEPS.length) * 100)}%</span>
          </div>
          <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.20)" }}>
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(currentStep / ADOPT_STEPS.length) * 100}%`, background: "#EC4899" }} />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24 px-4 pt-4" style={{ scrollbarWidth: "none" }}>

        {/* Steps indicator */}
        <div className="flex items-center justify-between mb-6 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {ADOPT_STEPS.map((s, i) => {
            const n = i + 1;
            const done = n < currentStep;
            const active = n === currentStep;
            return (
              <React.Fragment key={i}>
                <button onClick={() => done && setCurrentStep(n)} className="flex flex-col items-center gap-1 shrink-0">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-base font-bold transition-all"
                    style={{
                      background: done ? "#7C3AED" : active ? "white" : "#E5E7EB",
                      color: done ? "white" : active ? "#7C3AED" : "#9CA3AF",
                      boxShadow: active ? "0 4px 12px rgba(124,58,237,0.35)" : "none",
                      border: active ? "3px solid #7C3AED" : "none",
                    }}
                  >
                    {done ? <Check className="h-4 w-4" /> : <span className="text-xs">{s.icon}</span>}
                  </div>
                </button>
                {i < ADOPT_STEPS.length - 1 && (
                  <div className="flex-1 h-0.5 mx-1 rounded-full" style={{ background: done ? "#7C3AED" : "#E5E7EB", minWidth: 8 }} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Step title */}
        <div className="bg-white rounded-2xl p-5 mb-4" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ background: "#EDE9FE" }}>
              {ADOPT_STEPS[currentStep - 1].icon}
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Etapa {currentStep}</p>
              <h2 className="font-bold text-gray-900 text-base">{ADOPT_STEPS[currentStep - 1].title}</h2>
              <p className="text-sm text-gray-500 mt-1">{ADOPT_STEPS[currentStep - 1].desc}</p>
            </div>
          </div>
        </div>

        {/* Step-specific content */}
        {currentStep === 1 && (
          <div className="bg-white rounded-2xl p-5 space-y-4" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
            <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: animal.bg }}>
              <span className="text-4xl">{animal.emoji}</span>
              <div>
                <p className="font-bold text-gray-900">{animal.name}</p>
                <p className="text-sm text-gray-500">{animal.breed} · {animal.age} · {animal.sex}</p>
                <p className="text-xs text-gray-400">{animal.ong}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Ao continuar, você confirma que tem interesse em adotar <strong>{animal.name}</strong> e que está ciente das responsabilidades envolvidas na guarda de um animal.
            </p>
            <div className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "#F0FDF4" }}>
              <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#059669" }} />
              <p className="text-xs text-green-700">Todos os nossos animais são entregues castrados, vacinados e com acompanhamento pós-adoção.</p>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-4">
            {QUESTIONS.map(q => (
              <div key={q.id} className="bg-white rounded-2xl p-5" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
                <p className="font-semibold text-gray-900 text-sm mb-3">{q.text}</p>
                <div className="space-y-2">
                  {q.opts.map(opt => (
                    <button
                      key={opt}
                      onClick={() => setAnswers(a => ({ ...a, [q.id]: opt }))}
                      className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all"
                      style={{
                        background: answers[q.id] === opt ? "#EDE9FE" : "#F9FAFB",
                        color: answers[q.id] === opt ? "#5B21B6" : "#374151",
                        border: `2px solid ${answers[q.id] === opt ? "#7C3AED" : "transparent"}`,
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {currentStep === 3 && (
          <div className="bg-white rounded-2xl p-5 space-y-4" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
            <p className="font-bold text-gray-900">Resumo da solicitação</p>
            {Object.entries(answers).map(([k, v]) => {
              const q = QUESTIONS.find(q => q.id === k);
              return q ? (
                <div key={k} className="py-2 border-b border-gray-50">
                  <p className="text-xs text-gray-400">{q.text}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{v}</p>
                </div>
              ) : null;
            })}
            {Object.keys(answers).length < QUESTIONS.length && (
              <div className="p-3 rounded-xl" style={{ background: "#FFF7ED" }}>
                <p className="text-xs font-medium" style={{ color: "#92400E" }}>⚠️ Responda todas as perguntas do questionário antes de enviar.</p>
              </div>
            )}
          </div>
        )}

        {currentStep >= 4 && (
          <div className="bg-white rounded-2xl p-6 text-center space-y-3" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
            <div className="text-5xl">{ADOPT_STEPS[currentStep - 1].icon}</div>
            <p className="font-bold text-gray-900">{ADOPT_STEPS[currentStep - 1].title}</p>
            <p className="text-sm text-gray-500 leading-relaxed">{ADOPT_STEPS[currentStep - 1].desc}</p>
            {currentStep === 6 && (
              <div className="mt-4 p-4 rounded-2xl" style={{ background: "linear-gradient(135deg,#D1FAE5,#A7F3D0)" }}>
                <p className="text-green-800 font-bold text-lg">🎉 Parabéns!</p>
                <p className="text-green-700 text-sm mt-1">{animal.name} encontrou um lar cheio de amor.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom navigation */}
      <div className="fixed bottom-0 left-0 right-0 px-4 py-4 bg-white" style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.10)" }}>
        <div className="max-w-[430px] mx-auto flex gap-3">
          {currentStep > 1 && (
            <button onClick={() => setCurrentStep(s => s - 1)} className="flex-1 h-12 rounded-2xl font-bold text-sm" style={{ background: "#F3F4F6", color: "#374151" }}>
              Voltar
            </button>
          )}
          <button
            onClick={() => currentStep < ADOPT_STEPS.length ? setCurrentStep(s => s + 1) : navigate("adoption-favorites")}
            className="flex-1 h-12 rounded-2xl font-bold text-white text-sm transition-all active:scale-95"
            style={{ background: "linear-gradient(135deg,#7C3AED,#5B21B6)", boxShadow: "0 4px 12px rgba(124,58,237,0.35)" }}
          >
            {currentStep === ADOPT_STEPS.length ? "Ver Minhas Adoções" : currentStep === 3 ? "Enviar Solicitação" : "Continuar"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN 4: ADOPTION EVENTS ──────────────────────────────────────────────

export function AdoptionEventsScreen({ navigate, goBack }: NavProps) {
  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F4F2FF" }}>
      <div style={{ background: "linear-gradient(160deg,#4C1D95,#7C3AED)" }} className="px-4 pt-12 pb-6">
        <div className="flex items-center gap-3">
          <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <div>
            <h1 className="text-white font-bold text-lg">Eventos de Adoção</h1>
            <p className="text-purple-200 text-xs">Próximas feiras e campanhas</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-5 pb-8 space-y-5" style={{ scrollbarWidth: "none" }}>
        {ADOPT_EVENTS.map(event => (
          <div key={event.id} className="bg-white rounded-3xl overflow-hidden" style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.10)" }}>
            {/* Color header */}
            <div className="p-5 relative overflow-hidden" style={{ background: event.bg }}>
              <div className="absolute right-4 top-4 text-6xl opacity-20 select-none">{event.emoji}</div>
              <div className="relative">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-white mb-3" style={{ background: "rgba(255,255,255,0.20)" }}>
                  <Calendar className="h-3 w-3" /> {event.date} · {event.time}
                </div>
                <h2 className="text-white text-xl font-bold leading-tight">{event.title}</h2>
                <p className="text-white/70 text-sm mt-1">{event.description}</p>
              </div>
            </div>

            {/* Details */}
            <div className="p-5 space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#EDE9FE" }}>
                  <MapPin className="h-4 w-4" style={{ color: "#7C3AED" }} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Local</p>
                  <p className="text-sm font-semibold text-gray-800">{event.local} · {event.city}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#EDE9FE" }}>
                  <PawPrint className="h-4 w-4" style={{ color: "#7C3AED" }} />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Animais participantes</p>
                  <p className="text-sm font-semibold text-gray-800">{event.animals} animais disponíveis</p>
                </div>
              </div>

              <Divider />

              <div className="flex gap-3">
                <button className="flex-1 h-11 rounded-2xl text-sm font-bold border-2 transition-all active:scale-95" style={{ borderColor: "#7C3AED", color: "#7C3AED" }}>
                  <span className="flex items-center justify-center gap-1.5">
                    <Calendar className="h-4 w-4" /> Salvar no calendário
                  </span>
                </button>
                <button className="flex-1 h-11 rounded-2xl text-sm font-bold text-white transition-all active:scale-95" style={{ background: "linear-gradient(135deg,#7C3AED,#5B21B6)" }}>
                  Participar ✓
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SCREEN 5: FAVORITES ────────────────────────────────────────────────────

export function AdoptionFavoritesScreen({ navigate, goBack }: NavProps) {
  const [tab, setTab] = useState<"favs" | "history" | "requests" | "progress">("favs");
  const [favorites] = useState<string[]>(["a1", "a3", "a5"]);

  const favAnimals = ADOPT_ANIMALS.filter(a => favorites.includes(a.id));

  const historyAnimals = ADOPT_ANIMALS.slice(0, 4);

  const REQUESTS = [
    { animal: ADOPT_ANIMALS[1], date: "18/06/2026", status: "Em análise" },
  ];

  const IN_PROGRESS = [
    { animal: ADOPT_ANIMALS[0], date: "15/06/2026", step: 4 },
  ];

  const tabs: { id: typeof tab; label: string; count?: number }[] = [
    { id: "favs", label: "Favoritos", count: favAnimals.length },
    { id: "history", label: "Histórico" },
    { id: "requests", label: "Enviados", count: REQUESTS.length },
    { id: "progress", label: "Andamento", count: IN_PROGRESS.length },
  ];

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F4F2FF" }}>
      <div style={{ background: "linear-gradient(160deg,#4C1D95,#7C3AED)" }} className="px-4 pt-12 pb-5">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={goBack} className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <h1 className="text-white font-bold text-lg">Minha Área</h1>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 p-1 rounded-2xl" style={{ background: "rgba(255,255,255,0.12)" }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="flex-1 py-2 rounded-xl text-xs font-semibold transition-all relative"
              style={{
                background: tab === t.id ? "white" : "transparent",
                color: tab === t.id ? "#7C3AED" : "rgba(255,255,255,0.7)",
              }}
            >
              {t.label}
              {t.count !== undefined && t.count > 0 && (
                <span className="ml-1 text-[10px]">({t.count})</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-8 space-y-3" style={{ scrollbarWidth: "none" }}>

        {/* Favorites */}
        {tab === "favs" && (
          favAnimals.length === 0 ? (
            <div className="py-20 text-center">
              <div className="text-6xl mb-4">🤍</div>
              <p className="font-bold text-gray-700 text-base mb-2">Nenhum favorito ainda</p>
              <p className="text-sm text-gray-400">Toque no ❤️ para salvar animais que você gostou</p>
            </div>
          ) : (
            favAnimals.map(a => (
              <button key={a.id} onClick={() => navigate("adoption-animal-profile", { animal: a })} className="w-full text-left bg-white rounded-2xl overflow-hidden transition-all active:scale-[0.98]" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
                <div className="flex items-center gap-4 p-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0" style={{ background: a.bg }}>
                    {a.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 text-sm">{a.name}</p>
                    <p className="text-xs text-gray-400">{a.breed} · {a.age} · {a.sex}</p>
                    <p className="text-xs text-gray-400">{a.ong}</p>
                    <div className="flex gap-1.5 mt-1.5">
                      {a.castrated && <div className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ background: "#D1FAE5", color: "#065F46" }}>Castrado</div>}
                      {a.vaccinated && <div className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ background: "#DBEAFE", color: "#1E40AF" }}>Vacinado</div>}
                    </div>
                  </div>
                  <Heart className="h-5 w-5 shrink-0" style={{ color: "#EC4899", fill: "#EC4899" }} />
                </div>
              </button>
            ))
          )
        )}

        {/* History */}
        {tab === "history" && (
          historyAnimals.map(a => (
            <button key={a.id} onClick={() => navigate("adoption-animal-profile", { animal: a })} className="w-full text-left bg-white rounded-2xl overflow-hidden transition-all active:scale-[0.98]" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
              <div className="flex items-center gap-4 p-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ background: a.bg }}>
                  {a.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 text-sm">{a.name}</p>
                  <p className="text-xs text-gray-400">{a.breed} · {a.city}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="h-3 w-3 text-gray-400" />
                    <span className="text-[11px] text-gray-400">Visto há {a.id === "a1" ? "2h" : a.id === "a2" ? "1 dia" : a.id === "a3" ? "3 dias" : "5 dias"}</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-300 shrink-0" />
              </div>
            </button>
          ))
        )}

        {/* Requests */}
        {tab === "requests" && (
          REQUESTS.length === 0 ? (
            <div className="py-20 text-center">
              <div className="text-6xl mb-4">📤</div>
              <p className="font-bold text-gray-700 text-base mb-2">Nenhuma solicitação</p>
              <p className="text-sm text-gray-400">Suas solicitações de adoção aparecerão aqui</p>
            </div>
          ) : (
            REQUESTS.map((r, i) => (
              <div key={i} className="bg-white rounded-2xl p-5" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: r.animal.bg }}>
                    {r.animal.emoji}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{r.animal.name}</p>
                    <p className="text-xs text-gray-400">{r.animal.breed} · {r.date}</p>
                  </div>
                  <div className="ml-auto">
                    <div className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#FEF3C7", color: "#92400E" }}>
                      {r.status}
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-xl" style={{ background: "#F9FAFB" }}>
                  <p className="text-xs text-gray-500">A ONG <strong>{r.animal.ong}</strong> está analisando seu perfil. Você receberá uma notificação em breve.</p>
                </div>
              </div>
            ))
          )
        )}

        {/* In progress */}
        {tab === "progress" && (
          IN_PROGRESS.length === 0 ? (
            <div className="py-20 text-center">
              <div className="text-6xl mb-4">🔄</div>
              <p className="font-bold text-gray-700 text-base mb-2">Nenhum processo em andamento</p>
              <p className="text-sm text-gray-400">Suas adoções em andamento aparecerão aqui</p>
            </div>
          ) : (
            IN_PROGRESS.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl p-5" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: p.animal.bg }}>
                    {p.animal.emoji}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{p.animal.name}</p>
                    <p className="text-xs text-gray-400">Iniciado em {p.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Etapa</p>
                    <p className="font-bold" style={{ color: "#7C3AED" }}>{p.step}/{ADOPT_STEPS.length}</p>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>{ADOPT_STEPS[p.step - 1].title}</span>
                    <span>{Math.round((p.step / ADOPT_STEPS.length) * 100)}%</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: "#F3F4F6" }}>
                    <div className="h-full rounded-full" style={{ width: `${(p.step / ADOPT_STEPS.length) * 100}%`, background: "linear-gradient(90deg,#7C3AED,#EC4899)" }} />
                  </div>
                </div>
                <button
                  onClick={() => navigate("adoption-process", { animal: p.animal })}
                  className="w-full h-10 rounded-2xl text-sm font-bold text-white"
                  style={{ background: "linear-gradient(135deg,#7C3AED,#5B21B6)" }}
                >
                  Continuar processo
                </button>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
}

